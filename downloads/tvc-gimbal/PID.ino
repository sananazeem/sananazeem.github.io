#include <Wire.h>
#include <Servo.h>
#include <math.h>

// ===================== QUICK MODES =======================
// 1 = Auto-arm (~5 s at 1000 us) then soft-ramp thrust automatically
// 0 = Stay armed at 1000 us until you send 'r' (safer while checking for brownouts)
#define AUTO_START_THRUST 1

// 0 = 8-col CSV for log_tvc.py / Excel: ms,sp_deg,ang_deg,omg_filt,I_deg,u_deg,srv_deg,esc_us
// 1 = Arduino Serial Plotter view (Set, Ang, P, I, D, Srv — no millis flattening!)
#define PLOTTER_MODE 0

// 1 = Derivative on filtered gyroY (cleaner, less buzz)
// 0 = Textbook derivative-on-measurement -(ang - prevAng)/dt
#define USE_GYRO_FOR_D 1

// ===================== PINS & HARDWARE ===================
const uint8_t MPU_ADDR  = 0x68;  // GY-87 MPU-6050 I2C address
const uint8_t ESC_PIN   = 6;     // Hobbywing ESC signal (white/yellow)
const uint8_t SERVO_PIN = 11;    // MG90S TVC servo signal (orange/yellow)

// ===================== THROTTLE (us) =====================
const int ESC_ARM_US    = 1000;  // 0% stop / arm
const int ESC_MAX_US    = 1900;  // 90% thrust ceiling
int       escTargetUs   = 1750;  // Lower start thrust for first fixed test (bump via 't1900')

// ===================== SERVO GEOMETRY ====================
const float SERVO_DIRECTION  = -1.0f;  // Reversed: maps 90.0 - u_deg (verified from log)
const float SERVO_CENTER_DEG = 90.0f;  // 90.0 deg = 1500 us neutral
float       servoTrimDeg     = 0.0f;   // Fine horn offset (live via 'm', e.g. 'm-2')
const float SERVO_MIN_DEG    = 70.0f;  // Safe lower gimbal limit
const float SERVO_MAX_DEG    = 110.0f; // Safe upper gimbal limit
const float U_MAX_DEG        = 20.0f;  // Max controller deflection (+/-20 deg)

// ===================== LOOP & FILTERING ==================
const unsigned long LOOP_PERIOD_US = 20000UL; // Locked 50 Hz (Ts = 0.020 s)
const float COMP_ALPHA       = 0.96f;  // Complementary filter gyro weight
const float GYRO_EMA_ALPHA   = 0.30f;  // ~2.9 Hz low-pass at 50 Hz (tames prop buzz)
const float SERVO_SLEW_DEG_S = 150.0f; // Max 3.0 deg per 20 ms tick for smooth motion
const float I_MAX_DEG        = 6.0f;   // Tighter integral clamp (+/-6 deg; recommended 5-8 deg)
const float INT_DEADBAND_DEG = 0.25f;  // Ignore sub-degree jitter in integrator

// ===================== PID GAINS =========================
// e = setpointDeg - filteredTiltDeg
// u = Kp * e + integral(Ki * e * dt) + Kd * d(e)/dt
float Kp = 0.60f;        // Baseline for first PD test (tune live with 'p')
float Ki = 0.0f;         // PD only first; once stable try 'i0.05' to 'i0.10'
float Kd = 0.40f;        // Baseline for first PD test (tune live with 'd')
float setpointDeg = 0.0f; // Tune live with 's' (e.g. s0)

// ===================== STATE =============================
Servo esc;
Servo tvcServo;

int   currentEscUs    = ESC_ARM_US;
bool  motorRunning    = false;
bool  pidActive       = true;

float zeroAccX        = 0.0f;
float zeroAccZ        = 1.0f;
float gyroYOffset     = 0.0f;
float filteredTiltDeg = 0.0f;
float prevTiltDeg     = 0.0f;
bool  hasPrevTilt     = false;
float gyroFiltDegS    = 0.0f;
float derivFiltDegS   = 0.0f;

float pTermDeg        = 0.0f;
float iTermDeg        = 0.0f;
float dTermDeg        = 0.0f;
float lastServoDeg    = SERVO_CENTER_DEG;

unsigned long lastMicros = 0;

// ===================== HELPERS ===========================
int16_t readInt16() {
  uint8_t hi = Wire.read();
  uint8_t lo = Wire.read();
  return (int16_t)((hi << 8) | lo);
}

void writeReg(uint8_t reg, uint8_t val) {
  Wire.beginTransmission(MPU_ADDR);
  Wire.write(reg);
  Wire.write(val);
  Wire.endTransmission(true);
}

void writeServoDeg(float deg) {
  deg = constrain(deg, SERVO_MIN_DEG, SERVO_MAX_DEG);
  int us = (int)(600.0f + (deg / 180.0f) * 1800.0f); // 90 deg -> 1500 us
  tvcServo.writeMicroseconds(us);
}

void resetPIDState() {
  iTermDeg      = 0.0f;
  derivFiltDegS = 0.0f;
  hasPrevTilt   = false;
}

void cutMotorImmediate() {
  currentEscUs = ESC_ARM_US;
  esc.writeMicroseconds(ESC_ARM_US);
  motorRunning = false;
  resetPIDState();
  lastMicros = micros();
  Serial.println(F("# MOTOR CUT (1000 us)"));
}

bool waitWithAbort(unsigned long ms) {
  unsigned long t0 = millis();
  while ((unsigned long)(millis() - t0) < ms) {
    if (Serial.available()) {
      char c = Serial.peek();
      if (c == 'x' || c == 'X') {
        Serial.read();
        cutMotorImmediate();
        return false;
      }
    }
    delay(10);
  }
  return true;
}

void rampESCTo(int targetUs) {
  targetUs = constrain(targetUs, ESC_ARM_US, ESC_MAX_US);
  int step = (targetUs >= currentEscUs) ? 20 : -20;

  while (currentEscUs != targetUs) {
    if (Serial.available()) {
      char peekC = Serial.peek();
      if (peekC == 'x' || peekC == 'X') {
        Serial.read();
        cutMotorImmediate();
        return;
      }
    }
    currentEscUs += step;
    if ((step > 0 && currentEscUs > targetUs) || (step < 0 && currentEscUs < targetUs)) {
      currentEscUs = targetUs;
    }
    esc.writeMicroseconds(currentEscUs);
    delay(20);
  }

  motorRunning = (currentEscUs > ESC_ARM_US + 50);
  iTermDeg     = 0.0f;
  lastMicros   = micros();
  Serial.print(F("# ESC AT "));
  Serial.print(currentEscUs);
  Serial.println(F(" us"));
}

bool initMPU6050() {
  for (int attempt = 0; attempt < 3; attempt++) {
    Wire.beginTransmission(MPU_ADDR);
    Wire.write(0x6B); // PWR_MGMT_1
    Wire.write(0x00); // Wake up
    if (Wire.endTransmission(true) == 0) {
      writeReg(0x1A, 0x04); // CONFIG: DLPF ~20 Hz
      writeReg(0x1B, 0x00); // GYRO_CONFIG: ±250 dps (131 LSB/dps)
      writeReg(0x1C, 0x00); // ACCEL_CONFIG: ±2 g (16384 LSB/g)
      return true;
    }
    delay(100);
  }
  return false;
}

void calibrateRestingZero() {
  float sumAccX  = 0.0f;
  float sumAccZ  = 0.0f;
  float sumGyroY = 0.0f;
  float minGyro  =  1e6f;
  float maxGyro  = -1e6f;
  int   valid    = 0;

  for (int i = 0; i < 80; i++) {
    Wire.beginTransmission(MPU_ADDR);
    Wire.write(0x3B);
    Wire.endTransmission(false);
    Wire.requestFrom(MPU_ADDR, (uint8_t)14, (uint8_t)true);

    if (Wire.available() == 14) {
      int16_t rawAcX = readInt16(); // AccX
      readInt16();                  // skip AccY
      int16_t rawAcZ = readInt16(); // AccZ
      readInt16();                  // skip Temp
      readInt16();                  // skip GyroX
      int16_t rawGyY = readInt16(); // GyroY
      readInt16();                  // skip GyroZ

      float gy = rawGyY / 131.0f;
      sumAccX  += rawAcX / 16384.0f;
      sumAccZ  += rawAcZ / 16384.0f;
      sumGyroY += gy;
      if (gy < minGyro) minGyro = gy;
      if (gy > maxGyro) maxGyro = gy;
      valid++;
    }
    delay(10);
  }

  if (valid > 0) {
    float avgX = sumAccX / valid;
    float avgZ = sumAccZ / valid;
    if (sqrtf(avgX * avgX + avgZ * avgZ) > 0.2f) {
      zeroAccX    = avgX;
      zeroAccZ    = avgZ;
      gyroYOffset = sumGyroY / valid;
    }
    if ((maxGyro - minGyro) > 8.0f) {
      Serial.println(F("# WARN: Rig moved during zeroing - hold vertical and send 'z'"));
    } else {
      Serial.println(F("# ZERO OK"));
    }
  } else {
    Serial.println(F("# WARN: IMU read failed during zeroing"));
  }

  filteredTiltDeg = 0.0f;
  prevTiltDeg     = 0.0f;
  gyroFiltDegS    = 0.0f;
  resetPIDState();
  lastMicros = micros();
}

void handleSerialCommands() {
  if (!Serial.available()) return;

  char cmd = Serial.read();
  if (cmd == '\n' || cmd == '\r' || cmd == ' ') return;

  if (cmd == 'x' || cmd == 'X') {
    cutMotorImmediate();
    return;
  }
  if (cmd == 'r' || cmd == 'R') {
    rampESCTo(escTargetUs);
    return;
  }
  if (cmd == 'c' || cmd == 'C') {
    pidActive = false;
    resetPIDState();
    Serial.println(F("# SERVO CENTERED (PID OFF)"));
    return;
  }
  if (cmd == 'l' || cmd == 'L') {
    pidActive = true;
    resetPIDState();
    Serial.println(F("# PID ACTIVE"));
    return;
  }
  if (cmd == 'z' || cmd == 'Z') {
    calibrateRestingZero();
    return;
  }

  float val = Serial.parseFloat();
  while (Serial.available()) Serial.read();

  switch (cmd) {
    case 'p': case 'P':
      if (val >= 0.0f) Kp = val;
      Serial.print(F("# Kp=")); Serial.println(Kp, 3);
      break;
    case 'i': case 'I':
      if (val >= 0.0f) { Ki = val; iTermDeg = 0.0f; }
      Serial.print(F("# Ki=")); Serial.println(Ki, 3);
      break;
    case 'd': case 'D':
      if (val >= 0.0f) Kd = val;
      Serial.print(F("# Kd=")); Serial.println(Kd, 3);
      break;
    case 's': case 'S':
      setpointDeg = constrain(val, -20.0f, 20.0f);
      Serial.print(F("# SP=")); Serial.println(setpointDeg, 2);
      break;
    case 'm': case 'M':
      servoTrimDeg = constrain(val, -8.0f, 8.0f);
      Serial.print(F("# TRIM=")); Serial.println(servoTrimDeg, 2);
      break;
    case 't': case 'T': {
      int req = (int)(val + 0.5f);
      if (req >= ESC_ARM_US && req <= ESC_MAX_US) {
        escTargetUs = req;
        Serial.print(F("# TARGET_ESC=")); Serial.print(escTargetUs);
        if (motorRunning) {
          Serial.println(F(" us (ramping...)"));
          rampESCTo(escTargetUs);
        } else {
          Serial.println(F(" us (send 'r' to start)"));
        }
      } else {
        Serial.println(F("# Ignored: use t1000..t1900"));
      }
      break;
    }
  }
}

// ===================== SETUP =============================
void setup() {
  Serial.begin(115200);
  Serial.setTimeout(5);

  // 1. Arm ESC at 1000 us and center MG90S
  esc.attach(ESC_PIN, 1000, 2000);
  esc.writeMicroseconds(ESC_ARM_US);

  lastServoDeg = SERVO_CENTER_DEG + servoTrimDeg;
  tvcServo.attach(SERVO_PIN, 600, 2400);
  writeServoDeg(lastServoDeg);

  // 2. Wake MPU-6050 at 100 kHz I2C with timeout protection
  Wire.begin();
  Wire.setClock(100000);
#ifdef WIRE_HAS_TIMEOUT
  Wire.setWireTimeout(3000, true);
#endif

  if (!initMPU6050()) {
    while (1) {
      esc.writeMicroseconds(ESC_ARM_US);
      Serial.println(F("# ERR: MPU-6050 not found at 0x68"));
      delay(1000);
    }
  }

  // 3. Zero while holding rig vertical & still (~1.0 s + ~0.95 s)
  Serial.println(F("# Hold rig VERTICAL & STILL (arming + zeroing)..."));
  delay(1000);
  calibrateRestingZero();

  // 4. Arming hold / start mode
#if AUTO_START_THRUST
  Serial.println(F("# AUTO-START in 3s (send 'x' to abort!)"));
  bool go = true;
  for (int s = 3; s >= 1 && go; s--) {
    Serial.print(F("# "));
    Serial.println(s);
    go = waitWithAbort(1000);
  }
  if (go) rampESCTo(escTargetUs);
#else
  Serial.println(F("# Manual mode: send 'r' to start thrust"));
#endif

  Serial.println(F("# Cmds: p/i/d=gains, s=sp, m=trim, t1750=PWM, r=run, x=cut, z=zero, l=PID, c=center"));
#if !PLOTTER_MODE
  Serial.println(F("ms,sp_deg,ang_deg,omg_filt,I_deg,u_deg,srv_deg,esc_us"));
#endif
  lastMicros = micros();
}

// ===================== MAIN LOOP (50 Hz) =================
void loop() {
  handleSerialCommands();

  unsigned long now = micros();
  if ((unsigned long)(now - lastMicros) < LOOP_PERIOD_US) return;

  float dt = (now - lastMicros) / 1000000.0f;
  lastMicros = now;
  dt = constrain(dt, 0.005f, 0.1f);

  Wire.beginTransmission(MPU_ADDR);
  Wire.write(0x3B);
  Wire.endTransmission(false);
  Wire.requestFrom(MPU_ADDR, (uint8_t)14, (uint8_t)true);

  if (Wire.available() == 14) {
    int16_t rawAcX = readInt16(); // AccX
    readInt16();                  // skip AccY
    int16_t rawAcZ = readInt16(); // AccZ
    readInt16();                  // skip Temp
    readInt16();                  // skip GyroX
    int16_t rawGyY = readInt16(); // GyroY
    readInt16();                  // skip GyroZ

    float accX  = rawAcX / 16384.0f;
    float accZ  = rawAcZ / 16384.0f;
    float gyroY = (rawGyY / 131.0f) - gyroYOffset;

    // Wrap-proof signed tilt relative to startup vertical vector
    float cross = accZ * zeroAccX - accX * zeroAccZ;
    float dot   = accX * zeroAccX + accZ * zeroAccZ;
    float rawTiltDeg = atan2f(cross, dot) * 57.29578f;

    // Complementary filter angle + EMA-filtered gyro rate
    filteredTiltDeg = COMP_ALPHA * (filteredTiltDeg + gyroY * dt) + (1.0f - COMP_ALPHA) * rawTiltDeg;
    gyroFiltDegS    = GYRO_EMA_ALPHA * gyroY + (1.0f - GYRO_EMA_ALPHA) * gyroFiltDegS;

    // --- PID error (SERVO_DIRECTION = -1.0f applies 90.0 - u_deg) ---
    float errorDeg = setpointDeg - filteredTiltDeg;
    float uCmdDeg  = 0.0f;
    pTermDeg = 0.0f;
    dTermDeg = 0.0f;

    if (pidActive) {
      // Proportional
      pTermDeg = Kp * errorDeg;

      // Derivative on measurement (avoids setpoint kick)
#if USE_GYRO_FOR_D
      float dErrDt = -gyroFiltDegS;
#else
      float rawDErrDt = hasPrevTilt ? -((filteredTiltDeg - prevTiltDeg) / dt) : 0.0f;
      hasPrevTilt = true;
      derivFiltDegS = GYRO_EMA_ALPHA * rawDErrDt + (1.0f - GYRO_EMA_ALPHA) * derivFiltDegS;
      float dErrDt = derivFiltDegS;
#endif
      dTermDeg = Kd * dErrDt;

      // Integral with conditional anti-windup (only while motor runs)
      float uUnsat = pTermDeg + iTermDeg + dTermDeg;
      bool satHi = (uUnsat >=  U_MAX_DEG) && (errorDeg > 0.0f);
      bool satLo = (uUnsat <= -U_MAX_DEG) && (errorDeg < 0.0f);

      if (Ki <= 0.0f) {
        iTermDeg = 0.0f;
      } else if (motorRunning && !satHi && !satLo && fabsf(errorDeg) > INT_DEADBAND_DEG) {
        iTermDeg = constrain(iTermDeg + (Ki * errorDeg) * dt, -I_MAX_DEG, I_MAX_DEG);
      }

      uCmdDeg = constrain(pTermDeg + iTermDeg + dTermDeg, -U_MAX_DEG, U_MAX_DEG);
    }
    prevTiltDeg = filteredTiltDeg;

    // Smooth slew-rate limit before driving MG90S
    float desiredServoDeg = constrain(
      SERVO_CENTER_DEG + servoTrimDeg + (SERVO_DIRECTION * uCmdDeg),
      SERVO_MIN_DEG,
      SERVO_MAX_DEG
    );
    float maxStep = SERVO_SLEW_DEG_S * dt;
    lastServoDeg += constrain(desiredServoDeg - lastServoDeg, -maxStep, maxStep);
    writeServoDeg(lastServoDeg);

#if PLOTTER_MODE
    // Clean Serial Plotter trace (stays <64 B, no millis() scaling problem)
    Serial.print(F("Set:")); Serial.print(setpointDeg, 1);
    Serial.print(F(",Ang:")); Serial.print(filteredTiltDeg, 2);
    Serial.print(F(",P:"));   Serial.print(pTermDeg, 2);
    Serial.print(F(",I:"));   Serial.print(iTermDeg, 2);
    Serial.print(F(",D:"));   Serial.print(dTermDeg, 2);
    Serial.print(F(",Srv:")); Serial.println(lastServoDeg, 2);
#else
    // Compact 8-column CSV compatible with log_tvc.py (<58 B)
    Serial.print(millis());           Serial.print(',');
    Serial.print(setpointDeg, 2);     Serial.print(',');
    Serial.print(filteredTiltDeg, 2); Serial.print(',');
    Serial.print(gyroFiltDegS, 2);    Serial.print(',');
    Serial.print(iTermDeg, 2);        Serial.print(',');
    Serial.print(uCmdDeg, 2);         Serial.print(',');
    Serial.print(lastServoDeg, 2);    Serial.print(',');
    Serial.println(currentEscUs);
#endif
  }
}