#include <Wire.h>
#include <Servo.h>

const int MPU_ADDR  = 0x68;
const int ESC_PIN   = 6;   // BLDC ESC signal
const int SERVO_PIN = 11;  // MG90S TVC servo signal

// --- BLDC Throttle (1000 us = 0% arm/stop, 1850 us = 85% thrust) ---
const int ESC_ARM_US = 1000;
const int ESC_85_US  = 1850;

// --- Servo Mechanical Limits ---
const int   SERVO_DIRECTION  = 1;     // Change to -1 if gimbal pushes tilt instead of restoring it
const float SERVO_CENTER_DEG = 90.0;
const float SERVO_MIN_DEG    = 70.0;  // Safe lower gimbal limit
const float SERVO_MAX_DEG    = 110.0; // Safe upper gimbal limit

// --- LQR State-Feedback Gain Vector K = [K1, K2] ---
// u = -(K1 * angleError + K2 * angularVelocity)
// Replace with your MATLAB/Python values or tune live via Serial (a<val>, w<val>)
float K1 = 1.45; // Angle error gain (deg servo / deg tilt)
float K2 = 0.22; // Angular velocity gain (deg servo / (deg/s))
float setpointDeg = 0.0;

Servo esc;
Servo tvcServo;

float zeroTiltDeg     = 0.0;
float gyroXOffset     = 0.0;
float filteredTiltDeg = 0.0;
unsigned long lastMicros = 0;

void writeServoDeg(float deg) {
  deg = constrain(deg, SERVO_MIN_DEG, SERVO_MAX_DEG);
  int us = (int)(600.0 + (deg / 180.0) * 1800.0); // 90.0 deg = exact 1500 us
  tvcServo.writeMicroseconds(us);
}

void calibrateRestingZero() {
  float sumTilt  = 0.0;
  float sumGyroX = 0.0;
  const int samples = 50;

  for (int i = 0; i < samples; i++) {
    Wire.beginTransmission(MPU_ADDR);
    Wire.write(0x3B);
    Wire.endTransmission(false);
    Wire.requestFrom(MPU_ADDR, 14, true);

    if (Wire.available() == 14) {
      Wire.read(); Wire.read(); // Skip AccX
      int16_t rawAcY = (Wire.read() << 8) | Wire.read();
      int16_t rawAcZ = (Wire.read() << 8) | Wire.read();
      Wire.read(); Wire.read(); // Skip Temp
      int16_t rawGyX = (Wire.read() << 8) | Wire.read();
      Wire.read(); Wire.read(); // Skip GyroY
      Wire.read(); Wire.read(); // Skip GyroZ

      float accY = rawAcY / 16384.0;
      float accZ = rawAcZ / 16384.0;
      sumTilt  += atan2(-accY, accZ) * 57.29578;
      sumGyroX += rawGyX / 131.0;
    }
    delay(10);
  }

  zeroTiltDeg = sumTilt / samples;
  gyroXOffset = sumGyroX / samples;
}

void handleSerialCommands() {
  if (!Serial.available()) return;

  char cmd = Serial.read();
  if (cmd == '\n' || cmd == '\r' || cmd == ' ') return;

  if (cmd == 'x' || cmd == 'X') {
    esc.writeMicroseconds(ESC_ARM_US); // Cut BLDC motor; keep LQR servo active
    return;
  }
  if (cmd == 'r' || cmd == 'R') {
    esc.writeMicroseconds(ESC_85_US);  // Resume 85% thrust
    return;
  }

  float val = Serial.parseFloat();
  while (Serial.available()) Serial.read(); // Clear trailing newline

  switch (cmd) {
    case 'a': case 'A':
      K1 = max(0.0f, val); // Update K1 (angle state gain)
      break;
    case 'w': case 'W':
      K2 = max(0.0f, val); // Update K2 (angular velocity omega gain)
      break;
    case 's': case 'S':
      setpointDeg = constrain(val, -25.0f, 25.0f);
      break;
  }
}

void setup() {
  Serial.begin(115200);
  Serial.setTimeout(5);
  Wire.begin();

  // 1. Arm ESC at 1000 us (0%) and center MG90S at 90 deg
  esc.attach(ESC_PIN, 1000, 2000);
  esc.writeMicroseconds(ESC_ARM_US);

  tvcServo.attach(SERVO_PIN, 600, 2400);
  writeServoDeg(SERVO_CENTER_DEG);

  // 2. Wake up MPU-6050 and enable 44 Hz DLPF against motor vibration
  Wire.beginTransmission(MPU_ADDR);
  Wire.write(0x6B);
  Wire.write(0x00);
  if (Wire.endTransmission(true) != 0) {
    esc.writeMicroseconds(ESC_ARM_US);
    while (1);
  }

  Wire.beginTransmission(MPU_ADDR);
  Wire.write(0x1A); // CONFIG register
  Wire.write(0x03); // DLPF_CFG = 3 (~44 Hz low-pass filter)
  Wire.endTransmission(true);

  // 3. Keep rig level during 3.5s ESC arming window to zero initial state
  delay(1000);
  calibrateRestingZero();
  delay(2000);

  // 4. Spin BLDC to 85% throttle (1850 us)
  esc.writeMicroseconds(ESC_85_US);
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
    Wire.read(); Wire.read(); // Skip AccX
    int16_t rawAcY = (Wire.read() << 8) | Wire.read();
    int16_t rawAcZ = (Wire.read() << 8) | Wire.read();
    Wire.read(); Wire.read(); // Skip Temp
    int16_t rawGyX = (Wire.read() << 8) | Wire.read();
    Wire.read(); Wire.read(); // Skip GyroY
    Wire.read(); Wire.read(); // Skip GyroZ

    float accY  = rawAcY / 16384.0;
    float accZ  = rawAcZ / 16384.0;
    float gyroX = (rawGyX / 131.0) - gyroXOffset;

    // State 1: Tilt angle (deg) via complementary filter
    float rawTiltDeg = (atan2(-accY, accZ) * 57.29578) - zeroTiltDeg;
    filteredTiltDeg  = 0.96 * (filteredTiltDeg + gyroX * dt) + 0.04 * rawTiltDeg;

    // State vector x = [x1, x2]^T
    float x1_angleErr = filteredTiltDeg - setpointDeg; // deg
    float x2_omega    = gyroX;                         // deg/s

    // Optimal LQR State-Feedback Control Law: u = -K * x
    float uDeg = -(K1 * x1_angleErr + K2 * x2_omega);

    float servoCmdDeg = SERVO_CENTER_DEG + (SERVO_DIRECTION * uDeg);
    writeServoDeg(servoCmdDeg);

    // Serial Plotter output (115200 baud)
    Serial.print("Setpoint:"); Serial.print(setpointDeg);     Serial.print(",");
    Serial.print("Angle:");    Serial.print(filteredTiltDeg); Serial.print(",");
    Serial.print("Omega:");    Serial.print(x2_omega);        Serial.print(",");
    Serial.print("u_LQR:");    Serial.print(uDeg);            Serial.print(",");
    Serial.print("Servo:");    Serial.println(constrain(servoCmdDeg, SERVO_MIN_DEG, SERVO_MAX_DEG));
  }

  delay(20); // 50 Hz control loop
}