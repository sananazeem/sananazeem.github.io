#include <Wire.h>
#include <Servo.h>
#include <math.h>

// ===================== QUICK MODES =======================
// 1 = Auto-arm (~5 s at 1000 us) then soft-ramp thrust automatically (like your original code)
// 0 = Stay at 1000 us until you send 'r' in Serial Monitor
#define AUTO_START_THRUST 1

// 0 = Clean CSV for Excel/MATLAB:  ms,sp_deg,ang_deg,omg_filt,uI_deg,u_deg,srv_deg,esc_us
// 1 = Arduino IDE 2.x Serial Plotter labeled format (angles/servo only)
#define PLOTTER_MODE 0

// ===================== PINS & HARDWARE ===================
const uint8_t MPU_ADDR  = 0x68;  // GY-87 MPU-6050 I2C address
const uint8_t ESC_PIN   = 6;     // Hobbywing ESC signal (white/yellow)
const uint8_t SERVO_PIN = 11;    // MG90S TVC servo signal (orange/yellow)

// ===================== THROTTLE (us) =====================
const int ESC_ARM_US    = 1000;  // 0% stop / arm
const int ESC_MAX_US    = 1900;  // 90% thrust ceiling
int       escTargetUs   = 1900;  // Default auto-start / 'r' target (change live with 't1750')

// ===================== SERVO GEOMETRY ====================
const float SERVO_DIRECTION  = 1.0f;   // Flip to -1.0f if gimbal pushes tilt further off vertical
const float SERVO_CENTER_DEG = 90.0f;  // 90.0 deg = 1500 us neutral
float       servoTrimDeg     = 0.0f;   // Fine horn offset (live via 'm')
const float SERVO_MIN_DEG    = 70.0f;  // Safe lower mechanical stop
const float SERVO_MAX_DEG    = 110.0f; // Safe upper mechanical stop
const float U_MAX_DEG        = 20.0f;  // Max controller deflection (+/-20 deg)

// ===================== LOOP & SMOOTHING ==================
const unsigned long LOOP_PERIOD_US = 20000UL; // Locked 50 Hz (Ts = 0.020 s)
const float GYRO_EMA_ALPHA   = 0.30f;  // ~2.9 Hz cutoff at 50 Hz (cuts prop buzz)
const float COMP_ALPHA       = 0.96f;  // Complementary filter gyro weight
const float SERVO_SLEW_DEG_S = 150.0f; // Smooth max 3.0 deg per 20 ms tick
const float U_INT_MAX_DEG    = 15.0f;  // Max integral trim to cancel steady left lean
const float INT_DEADBAND_DEG = 0.25f;  // Ignores tiny sub-degree noise in integrator

// ===================== LQI GAINS (2.5 - 3.5 kg) ==========
// u = -(K1 * angleErr + K2 * gyroFilt) + uIntegral
float K1 = 0.50f;         // Tune live with 'a' (e.g. a0.60)
float K2 = 0.35f;         // Tune live with 'w' (e.g. w0.45)
float Ki = 0.45f;         // Tune live with 'i' (e.g. i0.60, i0 disables integral)
float setpointDeg = 0.0f; // Tune live with 's' (e.g. s0)

// ===================== STATE =============================
Servo esc;
Servo tvcServo;

int   currentEscUs    = ESC_ARM_US;
bool  motorRunning    = false;
bool  lqrActive       = true;

float zeroAccX        = 0.0f;
float zeroAccZ        = 1.0f;
float gyroYOffset     = 0.0f;
float filteredTiltDeg = 0.0f;
float gyroFiltDegS    = 0.0f;
float uIntegralDeg    = 0.0f;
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

void cutMotorImmediate() {
  currentEscUs = ESC_ARM_US;
  esc.writeMicroseconds(ESC_ARM_US);
  motorRunning = false;
  uIntegralDeg = 0.0f;
  lastMicros   = micros();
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
  uIntegralDeg = 0.0f;
  lastMicros   = micros();
  Serial.print(F("# ESC AT "));
  Serial.print(currentEscUs);
  Serial.println(F(" us"));
}

bool initMPU6050() {
  for (int attempt = 0; attempt < 3; attempt++) {
    Wire.beginTransmission(MPU_ADDR);
    Wire.write(0x6B); // PWR_MGMT_1
    Wire.write(0x00); // Wake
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
      int16_t rawAcX = readInt16(); // 0x3B-0x3C AccX
      readInt16();                  // skip AccY
      int16_t rawAcZ = readInt16(); // 0x3F-0x40 AccZ
      readInt16();                  // skip Temp
      readInt16();                  // skip GyroX
      int16_t rawGyY = readInt16(); // 0x45-0x46 GyroY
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
  gyroFiltDegS    = 0.0f;
  uIntegralDeg    = 0.0f;
  lastMicros      = micros();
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
    lqrActive    = false;
    uIntegralDeg = 0.0f;
    Serial.println(F("# SERVO CENTERED (LQI OFF)"));
    return;
  }
  if (cmd == 'l' || cmd == 'L') {
    lqrActive    = true;
    uIntegralDeg = 0.0f;
    Serial.println(F("# LQI ACTIVE"));
    return;
  }
  if (cmd == 'z' || cmd == 'Z') {
    calibrateRestingZero();
    return;
  }

  float val = Serial.parseFloat();
  while (Serial.available()) Serial.read();

  switch (cmd) {
    case 'a': case 'A':
      if (val >= 0.0f) K1 = val;
      Serial.print(F("# K1=")); Serial.println(K1, 3);
      break;
    case 'w': case 'W':
      if (val >= 0.0f) K2 = val;
      Serial.print(F("# K2=")); Serial.println(K2, 3);
      break;
    case 'i': case 'I':
      if (val >= 0.0f) { Ki = val; uIntegralDeg = 0.0f; }
      Serial.print(F("# Ki=")); Serial.println(Ki, 3);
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
      int req = (int)val;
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

  // 1. Send clean 1000 us arming signal to ESC FIRST and center servo
  esc.attach(ESC_PIN, 1000, 2000);
  esc.writeMicroseconds(ESC_ARM_US);

  lastServoDeg = SERVO_CENTER_DEG + servoTrimDeg;
  tvcServo.attach(SERVO_PIN, 600, 2400);
  writeServoDeg(lastServoDeg);

  // 2. Wake MPU-6050 (3 retries so a brief I2C glitch won't stall ESC)
  Wire.begin();
  Wire.setClock(100000);
#ifdef WIRE_HAS_TIMEOUT
  Wire.setWireTimeout(3000, true);
#endif

  if (!initMPU6050()) {
    while (1) {
      esc.writeMicroseconds(ESC_ARM_US);
      Serial.println(F("# ERR: MPU-6050 not found at 0x68 (check A4/A5/VCC/GND)"));
      delay(1000);
    }
  }

  // 3. Hold rig vertical & still while ESC finishes arming (~1.0 s + ~0.95 s zeroing)
  Serial.println(F("# Hold rig VERTICAL & STILL (arming + zeroing)..."));
  delay(1000);
  calibrateRestingZero();

  // 4. Extra 3 s at 1000 us (~5 s total arming time) then soft-ramp thrust
#if AUTO_START_THRUST
  Serial.println(F("# AUTO-START in 3s (send 'x' to abort!)"));
  bool go = true;
  for (int s = 3; s >= 1 && go; s--) {
    Serial.print(F("# "));
    Serial.println(s);
    go = waitWithAbort(1000);
  }
  if (go) {
    rampESCTo(escTargetUs);
  }
#else
  Serial.println(F("# Manual mode: send 'r' to start thrust"));
#endif

  Serial.println(F("# Cmds: r=run, x=cut, z=zero, l=LQI, c=center, t1750=PWM, a/w/i/s/m"));
#if !PLOTTER_MODE
  Serial.println(F("ms,sp_deg,ang_deg,omg_filt,uI_deg,u_deg,srv_deg,esc_us"));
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
    int16_t rawAcX = readInt16(); // 0x3B-0x3C AccX
    readInt16();                  // skip AccY
    int16_t rawAcZ = readInt16(); // 0x3F-0x40 AccZ
    readInt16();                  // skip Temp
    readInt16();                  // skip GyroX
    int16_t rawGyY = readInt16(); // 0x45-0x46 GyroY
    readInt16();                  // skip GyroZ

    float accX  = rawAcX / 16384.0f;
    float accZ  = rawAcZ / 16384.0f;
    float gyroY = (rawGyY / 131.0f) - gyroYOffset;

    // Wrap-proof X-Z tilt relative to vertical startup vector
    float cross = accZ * zeroAccX - accX * zeroAccZ;
    float dot   = accX * zeroAccX + accZ * zeroAccZ;
    float rawTiltDeg = atan2f(cross, dot) * 57.29578f;

    // Complementary filter for angle + EMA filter on gyro rate
    filteredTiltDeg = COMP_ALPHA * (filteredTiltDeg + gyroY * dt) + (1.0f - COMP_ALPHA) * rawTiltDeg;
    gyroFiltDegS    = GYRO_EMA_ALPHA * gyroY + (1.0f - GYRO_EMA_ALPHA) * gyroFiltDegS;

    float angleErr = filteredTiltDeg - setpointDeg;
    float uCmdDeg  = 0.0f;

    if (lqrActive) {
      float uPD   = -(K1 * angleErr + K2 * gyroFiltDegS);
      float uTest = uPD + uIntegralDeg;

      // Conditional anti-windup: integrate only when motor is running & not pushing deeper into stop
      bool satHi = (uTest >=  U_MAX_DEG) && (-angleErr > 0.0f);
      bool satLo = (uTest <= -U_MAX_DEG) && (-angleErr < 0.0f);

      if (motorRunning && !satHi && !satLo && fabsf(angleErr) > INT_DEADBAND_DEG) {
        uIntegralDeg = constrain(uIntegralDeg + (-Ki * angleErr) * dt, -U_INT_MAX_DEG, U_INT_MAX_DEG);
      }

      uCmdDeg = constrain(uPD + uIntegralDeg, -U_MAX_DEG, U_MAX_DEG);
    }

    // Apply smooth slew-rate limit to final servo angle
    float desiredServoDeg = constrain(
      SERVO_CENTER_DEG + servoTrimDeg + (SERVO_DIRECTION * uCmdDeg),
      SERVO_MIN_DEG,
      SERVO_MAX_DEG
    );
    float maxStep = SERVO_SLEW_DEG_S * dt;
    lastServoDeg += constrain(desiredServoDeg - lastServoDeg, -maxStep, maxStep);
    writeServoDeg(lastServoDeg);

    // Compact logging (<58 bytes in CSV mode -> zero TX stall at 115200 baud)
#if PLOTTER_MODE
    Serial.print(F("Set:")); Serial.print(setpointDeg, 1);
    Serial.print(F(",Ang:")); Serial.print(filteredTiltDeg, 2);
    Serial.print(F(",Omg:")); Serial.print(gyroFiltDegS, 2);
    Serial.print(F(",uI:"));  Serial.print(uIntegralDeg, 2);
    Serial.print(F(",u:"));   Serial.print(uCmdDeg, 2);
    Serial.print(F(",Srv:")); Serial.println(lastServoDeg, 2);
#else
    Serial.print(millis());             Serial.print(',');
    Serial.print(setpointDeg, 2);       Serial.print(',');
    Serial.print(filteredTiltDeg, 2);   Serial.print(',');
    Serial.print(gyroFiltDegS, 2);      Serial.print(',');
    Serial.print(uIntegralDeg, 2);      Serial.print(',');
    Serial.print(uCmdDeg, 2);           Serial.print(',');
    Serial.print(lastServoDeg, 2);      Serial.print(',');
    Serial.println(currentEscUs);
#endif
  }
}