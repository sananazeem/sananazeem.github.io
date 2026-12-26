%% LQRscript.m — 3.0 kg 1-DOF Ducted TVC Rig (Physics Checks + Bryson LQR)
clear; clc;

% --- Measured mechanical parameters (update after balance, swing & scale tests) ---
m    = 3.00;     % Total swinging mass (kg)
g    = 9.81;     % Gravity (m/s^2)
d_cm = 0.08;     % Vertical pivot-to-CoM distance (m) — try balancing closer to 0.02!
L    = 0.18;     % Pivot-to-ducted-exit moment arm (m)
T    = 3.50;     % Measured constant thrust at test ESC PWM (N) [grams * 0.00981]
J    = 0.075;    % Estimated inertia for 3 kg PVC rig (kg*m^2) — replace via ring-down
b    = 0.008;    % Bearing + aero viscous damping (N*m*s/rad)
s    = +1;       % +1 = CoM below pivot (hanging), -1 = CoM above pivot (inverted)

% --- Hardware / Arduino loop settings ---
Ts         = 0.02;            % Nominal 50 Hz loop period (s)
delta_lim  = deg2rad(20);     % Match Arduino limit (use deg2rad(15) if CAD-limited)
servo_tau  = 0.04;            % Loaded MG90S lag estimate (s)
servo_rate = deg2rad(300);    % Loaded MG90S slew limit (rad/s)

% Initial state matching RunA_3183 sample 22207
theta0_rad = deg2rad(-9.834);
omega0_rad = deg2rad(-1.138);

% --- Physics sanity checks (catches impossible J or weak thrust instantly) ---
J_floor = m * d_cm^2;
assert(J > J_floor, ...
    'Invalid J = %.4f kg*m^2: must exceed m*d_cm^2 = %.4f kg*m^2.', J, J_floor);

grav_stiff   = m * g * d_cm;
tau_max      = T * L * sin(delta_lim);
ratio        = tau_max / grav_stiff;
theta_static = rad2deg(asin(min(1.0, ratio)));
Td_expected  = 2 * pi * sqrt(J / grav_stiff);

fprintf('--- 3.0 kg Rig Sanity Check ---\n');
fprintf('J / (m*d_cm^2) ratio:  %.2fx  (min floor = %.4f kg*m^2)\n', J/J_floor, J_floor);
fprintf('Expected swing Td:     %.2f s  (hanging unpowered)\n', Td_expected);
fprintf('Max thrust torque:     %.3f N*m  vs  m*g*d_cm = %.3f N*m/rad\n', tau_max, grav_stiff);
fprintf('Max static tilt hold:  %.1f deg  (at delta = +/-%.0f deg)\n\n', ...
    theta_static, rad2deg(delta_lim));

% --- Linearized state-space: x = [theta; omega], u = delta (rad) ---
A = [0,              1;
    -s*m*g*d_cm/J,  -b/J];
B = [0;
     T*L/J];
C = eye(2);
D = [0; 0];

sys_c = ss(A, B, C, D);
sys_d = c2d(sys_c, Ts, 'zoh');

% --- Bryson's rule LQR weights (normalized so R = 1) ---
theta_max = deg2rad(10);      % Max acceptable tilt error (rad)
omega_max = deg2rad(40);      % Max acceptable angular rate (rad/s)
u_max     = delta_lim;        % Max usable gimbal deflection (rad)

Q = diag([(u_max/theta_max)^2, (u_max/omega_max)^2]);
R = 1.0;

K_lqr_c = lqr(A, B, Q, R);
K_lqr_d = dlqr(sys_d.A, sys_d.B, Q, R);
K_valid = [0.80, 0.15];       % Previous Arduino gains for comparison
K_active = K_lqr_d;           % Active gain sent to Simulink Gain block

e_ol = eig(A);
e_cl = eig(A - B*K_lqr_c);
zeta = -real(e_cl(1)) / abs(e_cl(1));

fprintf('Q = diag([%.2f, %.2f]), R = %.2f\n', Q(1,1), Q(2,2), R);
fprintf('Open-loop poles:  %s\n', mat2str(round(e_ol, 2).'));
fprintf('Cont. LQR Kc:     [%.3f, %.3f]  | CL poles: %s (zeta = %.2f)\n', ...
    K_lqr_c(1), K_lqr_c(2), mat2str(round(e_cl, 2).'), zeta);
fprintf('Disc. LQR Kd:     [%.3f, %.3f]  (use this on 50 Hz Arduino & Simulink)\n', ...
    K_lqr_d(1), K_lqr_d(2));