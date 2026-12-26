%% build_tvc_simulink.m — Auto-builds & runs tvc_1dof_lqr.slx (MATLAB R2024a)
% Requires LQRscript.m (3.0 kg parameters) in the same folder.

if ~exist('K_lqr_d', 'var') || ~exist('J', 'var')
    LQRscript;   % Runs LQRscript.m first (handles clear/clc cleanly)
end

mdl = 'tvc_1dof_lqr';
if bdIsLoaded(mdl)
    close_system(mdl, 0);
end
if isfile([mdl '.slx'])
    delete([mdl '.slx']);
end

new_system(mdl);
open_system(mdl);

% Solver settings (variable-step ode23t, <= Ts/10 max step for crisp 50 Hz ZOH)
set_param(mdl, ...
    'Solver', 'ode23t', ...
    'StopTime', '2.5', ...
    'MaxStep', '0.002', ...
    'ReturnWorkspaceOutputs', 'on');

% ---------------- Controller & Servo Path (left -> right) ----------------
add_block('simulink/Signal Routing/Mux', [mdl '/Mux'], ...
    'Inputs', '2', 'Position', [80 105 90 165]);
add_block('simulink/Discrete/Zero-Order Hold', [mdl '/ZOH_50Hz'], ...
    'SampleTime', 'Ts', 'Position', [130 120 170 150]);
add_block('simulink/Math Operations/Gain', [mdl '/Gain_LQR'], ...
    'Gain', '-K_active', 'Multiplication', 'Matrix(K*u)', ...
    'Position', [215 115 300 155]);
add_block('simulink/Discontinuities/Saturation', [mdl '/Sat_servo'], ...
    'UpperLimit', 'delta_lim', 'LowerLimit', '-delta_lim', ...
    'Position', [345 120 385 150]);
add_block('simulink/Discontinuities/Rate Limiter', [mdl '/RL_servo'], ...
    'RisingSlewLimit', 'servo_rate', 'FallingSlewLimit', '-servo_rate', ...
    'Position', [430 120 470 150]);
add_block('simulink/Continuous/Transfer Fcn', [mdl '/TF_servo'], ...
    'Numerator', '[1]', 'Denominator', '[servo_tau 1]', ...
    'Position', [515 115 610 155]);

% ---------------- Nonlinear Plant: J*th_dd = T*L*sin(d) - s*m*g*d_cm*sin(th) - b*th_d ----------------
add_block('simulink/Math Operations/Trigonometric Function', [mdl '/Sin_delta'], ...
    'Operator', 'sin', 'Position', [655 120 695 150]);
add_block('simulink/Math Operations/Gain', [mdl '/Gain_thrust'], ...
    'Gain', 'T*L', 'Position', [735 115 795 155]);
add_block('simulink/Math Operations/Sum', [mdl '/Sum_tau'], ...
    'Inputs', '+--', 'IconShape', 'rectangular', ...
    'Position', [845 115 875 185]);
add_block('simulink/Math Operations/Gain', [mdl '/Gain_invJ'], ...
    'Gain', '1/J', 'Position', [915 130 975 170]);
add_block('simulink/Continuous/Integrator', [mdl '/Int_omega'], ...
    'InitialCondition', 'omega0_rad', 'Position', [1020 130 1060 170]);
add_block('simulink/Continuous/Integrator', [mdl '/Int_theta'], ...
    'InitialCondition', 'theta0_rad', 'Position', [1105 130 1145 170]);

% Local plant feedback (bottom row, right -> left)
add_block('simulink/Math Operations/Gain', [mdl '/Gain_damp'], ...
    'Gain', 'b', 'Orientation', 'left', 'Position', [940 235 1000 275]);
add_block('simulink/Math Operations/Trigonometric Function', [mdl '/Sin_theta'], ...
    'Operator', 'sin', 'Orientation', 'left', 'Position', [1045 310 1085 340]);
add_block('simulink/Math Operations/Gain', [mdl '/Gain_grav'], ...
    'Gain', 's*m*g*d_cm', 'Orientation', 'left', 'Position', [905 305 1000 345]);

% ---------------- Degree Conversions, Scope & Workspace Logging ----------------
add_block('simulink/Math Operations/Gain', [mdl '/Rad2Deg_theta'], ...
    'Gain', '180/pi', 'Position', [1195 135 1245 165]);
add_block('simulink/Math Operations/Gain', [mdl '/Rad2Deg_omega'], ...
    'Gain', '180/pi', 'Position', [1195 195 1245 225]);
add_block('simulink/Math Operations/Gain', [mdl '/Rad2Deg_delta'], ...
    'Gain', '180/pi', 'Position', [655 30 705 60]);
add_block('simulink/Sources/Constant', [mdl '/Neutral_90'], ...
    'Value', '90', 'Position', [735 5 770 30]);
add_block('simulink/Math Operations/Sum', [mdl '/Sum_servo'], ...
    'Inputs', '++', 'IconShape', 'rectangular', 'Position', [800 20 825 55]);

add_block('simulink/Sinks/To Workspace', [mdl '/ToWS_theta'], ...
    'VariableName', 'sim_theta_deg', 'SaveFormat', 'Timeseries', ...
    'Position', [1295 105 1390 130]);
add_block('simulink/Sinks/To Workspace', [mdl '/ToWS_omega'], ...
    'VariableName', 'sim_omega_deg', 'SaveFormat', 'Timeseries', ...
    'Position', [1295 197 1390 222]);
add_block('simulink/Sinks/To Workspace', [mdl '/ToWS_servo'], ...
    'VariableName', 'sim_servo_deg', 'SaveFormat', 'Timeseries', ...
    'Position', [870 25 965 50]);
add_block('simulink/Sinks/Scope', [mdl '/Scope_main'], ...
    'NumInputPorts', '3', 'Position', [1435 125 1475 195]);

% ---------------- Wire Everything ----------------
lines = {
    'Mux/1',           'ZOH_50Hz/1';
    'ZOH_50Hz/1',      'Gain_LQR/1';
    'Gain_LQR/1',      'Sat_servo/1';
    'Sat_servo/1',     'RL_servo/1';
    'RL_servo/1',      'TF_servo/1';
    'TF_servo/1',      'Sin_delta/1';
    'Sin_delta/1',     'Gain_thrust/1';
    'Gain_thrust/1',   'Sum_tau/1';
    'Gain_grav/1',     'Sum_tau/2';
    'Gain_damp/1',     'Sum_tau/3';
    'Sum_tau/1',       'Gain_invJ/1';
    'Gain_invJ/1',     'Int_omega/1';
    'Int_omega/1',     'Int_theta/1';
    'Int_omega/1',     'Gain_damp/1';
    'Int_theta/1',     'Sin_theta/1';
    'Sin_theta/1',     'Gain_grav/1';
    'Int_theta/1',     'Mux/1';
    'Int_omega/1',     'Mux/2';
    'Int_theta/1',     'Rad2Deg_theta/1';
    'Int_omega/1',     'Rad2Deg_omega/1';
    'TF_servo/1',      'Rad2Deg_delta/1';
    'Neutral_90/1',    'Sum_servo/1';
    'Rad2Deg_delta/1', 'Sum_servo/2';
    'Rad2Deg_theta/1', 'ToWS_theta/1';
    'Rad2Deg_omega/1', 'ToWS_omega/1';
    'Sum_servo/1',     'ToWS_servo/1';
    'Rad2Deg_theta/1', 'Scope_main/1';
    'Rad2Deg_omega/1', 'Scope_main/2';
    'Sum_servo/1',     'Scope_main/3';
};
for k = 1:size(lines, 1)
    add_line(mdl, lines{k, 1}, lines{k, 2}, 'autorouting', 'on');
end

save_system(mdl);
fprintf('Saved %s.slx\n', mdl);

% ---------------- Run 3-way Comparison Plot ----------------
K_active = K_lqr_d;
out_lqr  = sim(mdl);

K_active = K_valid;
out_old  = sim(mdl);

K_active = [0, 0];
out_ol   = sim(mdl);

% Leave Workspace set to recommended discrete LQR gain
K_active = K_lqr_d;

figure('Name', '1-DOF TVC Rig — Simulink Comparison (3.0 kg)');
subplot(2, 1, 1);
plot(out_ol.sim_theta_deg.Time,  out_ol.sim_theta_deg.Data,  '--', 'LineWidth', 1.2, 'DisplayName', 'Open-loop [0, 0]'); hold on;
plot(out_old.sim_theta_deg.Time, out_old.sim_theta_deg.Data, 'LineWidth', 1.4, 'DisplayName', sprintf('Bench K_{valid} [%.2f, %.2f]', K_valid(1), K_valid(2)));
plot(out_lqr.sim_theta_deg.Time, out_lqr.sim_theta_deg.Data, 'LineWidth', 1.9, 'DisplayName', sprintf('Disc. LQR K_d [%.3f, %.3f]', K_lqr_d(1), K_lqr_d(2)));

if isfile('TVC_LQR_Analysis.xlsx')
    runA = readtable('TVC_LQR_Analysis.xlsx', 'Sheet', 'RunA_3183', 'Range', 'A10:M60');
    plot(runA.Nominal_Time_s, runA.Angle_deg, 'ko', 'MarkerSize', 4, 'DisplayName', 'Excel RunA\_3183');
end
ylabel('Tilt Angle (deg)'); grid on; legend('Location', 'best');
title(sprintf('m=%.2f kg, d_{cm}=%.2f m, J=%.3f kg\\cdotm^2, T=%.2f N', m, d_cm, J, T));

subplot(2, 1, 2);
plot(out_old.sim_servo_deg.Time, out_old.sim_servo_deg.Data, 'LineWidth', 1.4, 'DisplayName', 'Servo — K_{valid}'); hold on;
plot(out_lqr.sim_servo_deg.Time, out_lqr.sim_servo_deg.Data, 'LineWidth', 1.9, 'DisplayName', 'Servo — K_d');
yline(90 + rad2deg(delta_lim), ':r', 'Upper Limit');
yline(90 - rad2deg(delta_lim), ':r', 'Lower Limit');
xlabel('Time (s)'); ylabel('Servo Angle (deg)'); ylim([65 115]);
grid on; legend('Location', 'best');