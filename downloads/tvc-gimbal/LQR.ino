#include <Wire.h>
#include <Servo.h>

const int MPU_ADDR  = 0x68;
const int ESC_PIN   = 6;   // Hobbywing ESC signal (white/yellow)
const int SERVO_PIN = 11;  // MG90S TVC servo signal (orange/yellow)

// --- BLDC Throttle (1000 us = 0% arm/stop, 1900 us = 90% thrust) ---
const int ESC_ARM_US = 1000;
const int ESC_90_US  = 1900;

// --- Servo Mechanical Center & Limits ---
const int   SERVO_DIRECTION  = 1;     // Change to -1 if gimbal pushes tilt further instead of correcting
const float SERVO_CENTER_DEG = 90.0;  // 90.0 deg = exact 1500 us neutral
const float SERVO_TRIM_DEG   = 0.0;   // Small +/- offset if horn isn't perfectly straight at 90 deg
const float SERVO_MIN_DEG    = 70.0;  // Safe lower gimbal limit
const float SERVO_MAX_DEG    = 110.0; // Safe upper gimbal limit

// --- LQR Gains K = [K1, K2] (softer defaults keep servo off 70/110 stops) ---
// u = -(K1 * angleError + K2 * angularVelocity)
float K1 = 0.80; // Saturates at +/-25 deg error instead of +/-13.8 deg
float K2 = 0.15; // GyroY rate damping gain
float setpointDeg = 0.0;

Servo esc;
Servo tvcServo;

int   currentEscUs    = ESC_ARM_US;
bool  lqrActive       = true;
float zeroAccX        = 0.0;
float zeroAccZ        = 1.0;
float gyroYOffset     = 0.0;
float filteredTiltDeg = 0.0;
unsigned long lastMicros = 0;

int16_t readInt16() {
  uint8_t hi = Wire.read();
  uint8_t lo = Wire.read();
  return (int16_t)((hi << 8) | lo);
}

void writeServoDeg(float deg) {
  deg = constrain(deg, SERVO_MIN_DEG, SERVO_MAX_DEG);
  int us = (int)(600.0 + (deg / 180.0) * 1800.0); // 90.0 deg = 1500 us
  tvcServo.writeMicroseconds(us);
}

void rampESCTo(int targetUs) {
  int step = (targetUs >= currentEscUs) ? 20 : -20;
  while (currentEscUs != targetUs) {
    currentEscUs += step;
    if ((step > 0 && currentEscUs > targetUs) || (step < 0 && currentEscUs < targetUs)) {
      currentEscUs = targetUs;
    }
    esc.writeMicroseconds(currentEscUs);
    delay(20);
  }
}

void calibrateRestingZero() {
  float sumAccX  = 0.0;
  float sumAccZ  = 0.0;
  float sumGyroY = 0.0;
  int validSamples = 0;

  for (int i = 0; i < 50; i++) {
    Wire.beginTransmission(MPU_ADDR);
    Wire.write(0x3B);
    Wire.endTransmission(false);
    Wire.requestFrom(MPU_ADDR, 14, true);

    if (Wire.available() == 14) {
      int16_t rawAcX = readInt16(); // 0x3B-0x3C: AccX
      readInt16();                  // 0x3D-0x3E: Skip AccY
      int16_t rawAcZ = readInt16(); // 0x3F-0x40: AccZ
      readInt16();                  // 0x41-0x42: Skip Temp
      readInt16();                  // 0x43-0x44: Skip GyroX
      int16_t rawGyY = readInt16(); // 0x45-0x46: GyroY (rotation about Y axis)
      readInt16();                  // 0x47-0x48: Skip GyroZ

      sumAccX  += rawAcX / 16384.0;
      sumAccZ  += rawAcZ / 16384.0;
      sumGyroY += rawGyY / 131.0;
      validSamples++;
    }
    delay(10);
  }

  if (validSamples > 0) {
    float avgX = sumAccX / validSamples;
    float avgZ = sumAccZ / validSamples;
    if (sqrt(avgX * avgX + avgZ * avgZ) > 0.1f) {
      zeroAccX    = avgX;
      zeroAccZ    = avgZ;
      gyroYOffset = sumGyroY / validSamples;
    }
  }
  filteredTiltDeg = 0.0;
}

void handleSerialCommands() {
  if (!Serial.available()) return;

  char cmd = Serial.read();
  if (cmd == '\n' || cmd == '\r' || cmd == ' ') return;

  if (cmd == 'x' || cmd == 'X') {
    currentEscUs = ESC_ARM_US;
    esc.writeMicroseconds(ESC_ARM_US); // Instant motor cut
    return;
  }
  if (cmd == 'r' || cmd == 'R') {
    rampESCTo(ESC_90_US);              // Soft-ramp back to 90% thrust
    lastMicros = micros();
    return;
  }
  if (cmd == 'c' || cmd == 'C') {
    lqrActive = false;                 // Lock servo centered at 90 deg
    return;
  }
  if (cmd == 'l' || cmd == 'L') {
    lqrActive = true;                  // Resume LQR servo tracking
    return;
  }
  if (cmd == 'z' || cmd == 'Z') {
    calibrateRestingZero();            // Re-zero current rig posture as 0 deg
    lastMicros = micros();
    return;
  }

  float val = Serial.parseFloat();
  while (Serial.available()) Serial.read();

  switch (cmd) {
    case 'a': case 'A': K1 = max(0.0f, val); break;
    case 'w': case 'W': K2 = max(0.0f, val); break;
    case 's': case 'S': setpointDeg = constrain(val, -25.0f, 25.0f); break;
  }
}

void setup() {
  Serial.begin(115200);
  Serial.setTimeout(5);
  Wire.begin();
  Wire.setClock(100000); // 100 kHz I2C for better noise immunity near ESC/motor
#ifdef WIRE_HAS_TIMEOUT
  Wire.setWireTimeout(3000, true); // Prevent I2C noise from freezing loop
#endif

  // 1. Arm ESC at 1000 us (0%) and center MG90S at 90 deg
  esc.attach(ESC_PIN, 1000, 2000);
  esc.writeMicroseconds(ESC_ARM_US);

  tvcServo.attach(SERVO_PIN, 600, 2400);
  writeServoDeg(SERVO_CENTER_DEG + SERVO_TRIM_DEG);

  // 2. Wake MPU-6050 and enable ~20 Hz DLPF to suppress 90% prop vibration
  Wire.beginTransmission(MPU_ADDR);
  Wire.write(0x6B);
  Wire.write(0x00);
  if (Wire.endTransmission(true) != 0) {
    esc.writeMicroseconds(ESC_ARM_US);
    while (1);
  }

  Wire.beginTransmission(MPU_ADDR);
  Wire.write(0x1A); // CONFIG register
  Wire.write(0x04); // DLPF_CFG = 4 (~20 Hz low-pass filter)
  Wire.endTransmission(true);

  // 3. Hold rig upright & still during 3.5s arming window to zero AccX/AccZ/GyroY
  delay(1000);
  calibrateRestingZero(); // ~500 ms
  delay(2000);

  // 4. Soft-ramp BLDC smoothly to 90% thrust (~0.9 s)
  rampESCTo(ESC_90_US);
  lastMicros = micros();
}

void loop() {
  handleSerialCommands();

  unsigned long now = micros();
  float dt = constrain((now - lastMicros) / 1000000.0, 0.001, 0.1);
  lastMicros = now;

  Wire.beginTransmission(MPU_ADDR);
  Wire.write(0x3B);
  Wire.endTransmission(false);
  Wire.requestFrom(MPU_ADDR, 14, true);

  if (Wire.available() == 14) {
    int16_t rawAcX = readInt16(); // 0x3B-0x3C: AccX
    readInt16();                  // 0x3D-0x3E: Skip AccY
    int16_t rawAcZ = readInt16(); // 0x3F-0x40: AccZ
    readInt16();                  // 0x41-0x42: Skip Temp
    readInt16();                  // 0x43-0x44: Skip GyroX
    int16_t rawGyY = readInt16(); // 0x45-0x46: GyroY
    readInt16();                  // 0x47-0x48: Skip GyroZ

    float accX  = rawAcX / 16384.0;
    float accZ  = rawAcZ / 16384.0;
    float gyroY = (rawGyY / 131.0) - gyroYOffset;

    // Wrap-proof signed Y-axis rotation relative to resting gravity vector in X-Z plane
    float cross = accZ * zeroAccX - accX * zeroAccZ;
    float dot   = accX * zeroAccX + accZ * zeroAccZ;
    float rawTiltDeg = atan2(cross, dot) * 57.29578;

    // Complementary filter matched to GyroY (+right-hand rule matches cross/dot sign)
    filteredTiltDeg = 0.96 * (filteredTiltDeg + gyroY * dt) + 0.04 * rawTiltDeg;

    float x1_angleErr = filteredTiltDeg - setpointDeg;
    float x2_omega    = gyroY;
    float uDeg        = lqrActive ? -(K1 * x1_angleErr + K2 * x2_omega) : 0.0;

    float appliedServoDeg = constrain(
      SERVO_CENTER_DEG + SERVO_TRIM_DEG + (SERVO_DIRECTION * uDeg),
      SERVO_MIN_DEG,
      SERVO_MAX_DEG
    );
    writeServoDeg(appliedServoDeg);

    // Serial Plotter output (115200 baud)
    Serial.print("Setpoint:"); Serial.print(setpointDeg);     Serial.print(",");
    Serial.print("Angle:");    Serial.print(filteredTiltDeg); Serial.print(",");
    Serial.print("Omega:");    Serial.print(x2_omega);        Serial.print(",");
    Serial.print("u_LQR:");    Serial.print(uDeg);            Serial.print(",");
    Serial.print("Servo:");    Serial.println(appliedServoDeg);
  }

  delay(20); // ~50 Hz control loop
}