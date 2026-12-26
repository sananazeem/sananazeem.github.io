// Auto-generated from verified workspace files & image-manifest.json
window.PORTFOLIO_PROFILE = {
  "name": "Muhammad Sanan Azeem",
  "role": "Mechanical Engineering Student",
  "institution": "National University of Sciences and Technology (NUST), Islamabad",
  "school": "School of Mechanical and Manufacturing Engineering (SMME)",
  "residence": "Sheikhupura District, Punjab, Pakistan",
  "phone": "+923251519191",
  "emailPersonal": "asnanazeem131@gmail.com",
  "emailNust": "mazeem.ug24smme@student.nust.edu.pk",
  "github": "https://github.com/sananazeem",
  "githubHandle": "sananazeem"
};

window.PORTFOLIO_SHOWCASE = [
  {
    "projectId": "team-salam-auv",
    "code": "FIG 01 · SAVD-2026",
    "discipline": "MARINE & ROBOTICS",
    "img": "assets/images/team-salam-auv/actual-model.webp",
    "title": "Team Salam 6-Thruster AUV",
    "sub": "Fabricated waterproof hull, acrylic camera dome, NCNN/OpenCV gate navigation FSM, Gazebo & Simulink 6-DOF control."
  },
  {
    "projectId": "uas-challenge",
    "code": "FIG 02 · ANSYS-2025-R2",
    "discipline": "AEROSPACE & FEA",
    "img": "assets/images/uas-challenge/mtow2d.webp",
    "title": "IMechE UAS Challenge Airframe FEA",
    "sub": "3.0 kg MTOW Cargobatic UAV validated across 7 load cases — 2.09 mm max deflection, FOS = 1.90, 3.8–5.2% vs. hand calc."
  },
  {
    "projectId": "cd-nozzle-matlab",
    "code": "FIG 03 · MATLAB-CFD",
    "discipline": "COMPRESSIBLE FLOW",
    "img": "assets/images/cd-nozzle-matlab/oblique-shock-wave.webp",
    "title": "C-D Nozzle & Oblique Shock Solver",
    "sub": "Newton-Raphson & Lagrange solver (avg 6.3 iters/node) capturing normal shocks, Prandtl-Meyer fans & oblique shocks (< 10⁻⁸ error)."
  },
  {
    "projectId": "d2c-l2a-rig",
    "code": "FIG 04 · ASHRAE-GRANT",
    "discipline": "THERMAL & FLUIDS",
    "img": "assets/images/d2c-l2a-rig/dtc-rig-assembly.webp",
    "title": "D2C-L2A Liquid-Cooling Training Rig",
    "sub": "1.0 kW PG-25 closed-loop laboratory unit with interchangeable 2×500 W TTVs & server cassette — $3,840 ASHRAE grant package."
  }
];

window.PORTFOLIO_TOOLKIT = [
  {
    "title": "CAD & Engineering Drafting",
    "code": "CAT-01",
    "items": [
      "SolidWorks (Parts, Assemblies, Weldments, Motion)",
      "Third-Angle Orthographic A3 Drawings",
      "CATIA (.CATPart) & Fusion 360 Workflows",
      "STEP / IGES Neutral CAD-to-CAE Exchange",
      "draw.io Preliminary P&ID & ISA-5.1 Tagging"
    ]
  },
  {
    "title": "Simulation — FEA, CFD & Thermal",
    "code": "CAT-02",
    "items": [
      "ANSYS 2025 R2 (Static Structural, Mesh Studies)",
      "ANSYS Fluent & SolidWorks Flow Simulation",
      "SimScale Incompressible CFD & XPS Foam FEA",
      "XFLR5 & JavaFoil (Airfoil Polars & Stability)",
      "EES (Brayton Cycles), MathCAD, CalculiX & Gazebo"
    ]
  },
  {
    "title": "Controls, Code & Embedded",
    "code": "CAT-03",
    "items": [
      "MATLAB & Simulink (LQR, ZOH, ode23t, 6-DOF)",
      "Numerical Methods (Newton-Raphson, Lagrange)",
      "Python (OpenCV, NCNN, PyMAVLink, openpyxl DAQ)",
      "Arduino / C++ (MPU-6050, GY-87, ESC, MG90S)",
      "ESP32-S3, Raspberry Pi Pico W & Proteus"
    ]
  },
  {
    "title": "Fabrication & Standards",
    "code": "CAT-04",
    "items": [
      "3D Printing (PETG/PLA) & Foam/Carbon Airframes",
      "IP68 Hulls, O-Ring Seals & Epoxy Waterproofing",
      "Shigley's & Khurmi & Gupta Machine Design",
      "EN 1993-1-8, RCSC & EN 10025-2 Joint Checks",
      "ASHRAE TC 9.9 Thermal Guidelines & LaTeX Reports"
    ]
  }
];

window.PORTFOLIO_PROJECTS = [
  {
    "id": "team-salam-auv",
    "code": "PROJ-01",
    "title": "Team Salam — 6-Thruster Autonomous Underwater Vehicle",
    "subtitle": "SAVD 2026 Competition · Team Lead (CAD, Buoyancy, Hull & Vision Autonomy)",
    "discipline": "Marine & Robotics",
    "year": "2026",
    "role": "Team Lead (CAD, Buoyancy, Hull Design & Vision Pipeline)",
    "institution": "SAVD 2026 · UOL Chapter / NUST SMME",
    "team": "5 Members (M. Sanan Azeem, S. Fakhar Abbas, A. Moiz Bin Shahid, O. Abdullah, U. Munir Choudary)",
    "highlight": "6× 930KV BLDC · NCNN/OpenCV FSM · IP68 Hull",
    "cover": "assets/images/team-salam-auv/actual-model.webp",
    "coverFit": "cover",
    "summary": "End-to-end 6-thruster Autonomous Underwater Vehicle engineered for the 1st National Submersible Autonomous Vehicle Design (SAVD) Competition 2026, combining a waterproof PVC/acrylic-dome hull, SolidWorks assembly, Simulink 6-DOF control, Gazebo BlueROV2 simulation, and an NCNN/OpenCV gate navigation FSM via PyMAVLink.",
    "overview": "As Team Lead of Team Salam for SAVD 2026, this project spanned mechanical hull design, buoyancy/stability sizing, waterproofing architecture, electronics specification, MATLAB/Simulink 6-DOF modeling, and an autonomous computer-vision gate navigation pipeline. The physical prototype houses a forward camera behind a sealed acrylic dome with four vectored 45° thrusters and two vertical thrusters on carbon-fiber arms.",
    "metrics": [
      {
        "value": "< 400 mm",
        "label": "Max Hull Length (L = 0.38 m)"
      },
      {
        "value": "≤ 2.0 m",
        "label": "Rated Depth (≤ 0.2 atm)"
      },
      {
        "value": "6× BLDC",
        "label": "930KV A2212 Vectored Layout"
      },
      {
        "value": "Re ≈ 113,800",
        "label": "Transitional Flow Regime"
      },
      {
        "value": "CD ≤ 0.35",
        "label": "Target Hull Drag Coeff."
      },
      {
        "value": "18k–25k PKR",
        "label": "Electronics Budget Target"
      }
    ],
    "methodology": [
      "Hull & Hydrostatics: Cylindrical torpedo-style ABS/PVC enclosure with dual O-ring end caps, IP68 cable glands with epoxy potting, and dense 3S LiPo battery placed low so CG remains well below the Centre of Buoyancy (< 5° pitch/roll deviation, ΔB/W < 5%).",
      "Propulsion & CAD: SolidWorks multi-part assembly using 4 vectored thrusters at 45° for surge/sway/yaw and 2 vertical thrusters for heave/depth control, with custom 3D-printed shrouds, threaded tie-rod compression, and 4-blade orthographic propeller drawings.",
      "Autonomy & Computer Vision (AUV_Gate_Navigation.py): 739-line Python pipeline running NCNN object detection (512×512 input, 4 threads), reflection filtering, IoU temporal tracking, multi-gate sorting, pinhole-camera distance estimation, and a Finite State Machine (FSM) issuing MAVLink commands via PyMAVLink.",
      "Controls & Simulation: 6-DOF Simulink AUV model (Aerospace Blockset) with PID position/velocity controllers and thruster matrix mixing, alongside ArduSub/BlueROV2 testing in Gazebo Sim with MAVProxy telemetry and ROS2 SLAM roadmap.",
      "Waterproofing & Electronics: Dual-option controller trade study (Raspberry Pi Pico W / ESP32-S3 with OV3660), GY-87 10-DOF IMU (MPU6050, HMC5883L, BMP180), MS5837-30BA depth sensor, 30A ESCs, W5500 Ethernet tethering, conformal PCB coating, and leak sensor cutoff."
    ],
    "equations": [
      {
        "name": "Reynolds Number (L = 0.38 m, v = 0.3 m/s)",
        "formula": "Re = (ρw · v · L) / μ = (1000 × 0.3 × 0.38) / 1.002e-3 ≈ 113,800"
      },
      {
        "name": "Neutral Buoyancy Criterion",
        "formula": "ΔB / W < 5%   (Adjustable ballast trim compartment)"
      },
      {
        "name": "Pinhole Range Estimate (Gate Width 1.5 m)",
        "formula": "d = (fpx · W_gate) / w_bbox   (fpx = 600 px calibrated)"
      }
    ],
    "tables": [
      {
        "title": "SAVD 2026 Hydrodynamic & Waterproofing Specifications",
        "headers": [
          "Subsystem",
          "Target / Method",
          "Engineering Action"
        ],
        "rows": [
          [
            "Neutral Buoyancy",
            "ΔB/W < 5%",
            "Adjustable ballast trim compartment"
          ],
          [
            "Hull Drag",
            "CD ≤ 0.35",
            "Torpedo / cylindrical PVC hull, smooth finish"
          ],
          [
            "Main Electronics Bay",
            "≤ 0.2 atm gauge (2 m)",
            "PVC tube + dual O-ring end caps (IP68)"
          ],
          [
            "Cable Penetrations",
            "Waterproof seal",
            "Subconn-type glands + epoxy potting"
          ],
          [
            "Camera Viewport",
            "Clear optical dome",
            "Acrylic dome + silicone bead + internal mount"
          ],
          [
            "Pitch/Roll Stability",
            "< 5° deviation",
            "Low CG battery bay + symmetric 6-thruster matrix"
          ]
        ]
      },
      {
        "title": "Electronics Procurement Budget Snapshot",
        "headers": [
          "Component",
          "Specification",
          "Est. Cost (PKR)"
        ],
        "rows": [
          [
            "MCU / Vision Node",
            "Raspberry Pi Pico W / ESP32-S3 + OV3660",
            "3,000"
          ],
          [
            "10-DOF IMU",
            "GY-87 (MPU6050 + HMC5883L + BMP180)",
            "1,200"
          ],
          [
            "Propulsion Set (×4 base)",
            "930KV A2212 BLDC + 30A ESCs",
            "9,600"
          ],
          [
            "Tether Networking",
            "W5500 Ethernet Module",
            "900"
          ],
          [
            "Power Pack",
            "3S LiPo 11.1V (3200–4200 mAh)",
            "6,500–9,000"
          ]
        ]
      }
    ],
    "tools": [
      "SolidWorks",
      "Python",
      "OpenCV",
      "NCNN",
      "PyMAVLink",
      "MATLAB / Simulink",
      "Gazebo Sim",
      "ArduSub",
      "Proteus",
      "ANSYS Fluent"
    ],
    "files": [
      "AUV_Gate_Navigation.py",
      "gate_detect.py",
      "CAD Modelling/*.SLDPRT",
      "CFD Analysis/",
      "Circuit Schematics/ (Proteus)",
      "Controls Modelling/AUV_Model.slx",
      "Initial Document Team Salam.pdf",
      "SAVD 26 competition - V7.pdf"
    ],
    "images": [
      {
        "src": "assets/images/team-salam-auv/actual-model.webp",
        "caption": "Fabricated 6-Thruster AUV Prototype & Acrylic Camera Dome",
        "category": "Hardware & Prototypes"
      },
      {
        "src": "assets/images/team-salam-auv/schedule.webp",
        "caption": "Team Salam SAVD 2026 Development Schedule & Gantt",
        "category": "Schematics & P&ID"
      },
      {
        "src": "assets/images/team-salam-auv/capture.webp",
        "caption": "Thruster / Vision Testing Output Snapshot (1)",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/team-salam-auv/capture2.webp",
        "caption": "Thruster / Vision Testing Output Snapshot (2)",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/team-salam-auv/matlab-controls-layout.webp",
        "caption": "MATLAB / Simulink AUV Controls Architecture Layout",
        "category": "Schematics & P&ID"
      },
      {
        "src": "assets/images/team-salam-auv/screenshot-2041.webp",
        "caption": "Simulink Translation & Position PID Controller Subsystem",
        "category": "Schematics & P&ID"
      },
      {
        "src": "assets/images/team-salam-auv/screenshot-2042.webp",
        "caption": "Simulink 6-DOF AUV System Model (6× 930KV BLDC Thrusters)",
        "category": "Schematics & P&ID"
      },
      {
        "src": "assets/images/team-salam-auv/screenshot-2043.webp",
        "caption": "Simulink Plant & Hydrodynamic Environment Model",
        "category": "Schematics & P&ID"
      },
      {
        "src": "assets/images/team-salam-auv/whatsapp-image-2026-08-08-at-11-10-41-pm.webp",
        "caption": "NACA 0012 Hydrofoil Cross-Section Profile",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/team-salam-auv/whatsapp-image-2026-08-08-at-11-10-42-pm-1.webp",
        "caption": "Hydrofoil Pressure Distribution Vectors",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/team-salam-auv/whatsapp-image-2026-08-08-at-11-10-42-pm-2.webp",
        "caption": "Lift Coefficient (Cl) vs. Angle of Attack Polar",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/team-salam-auv/whatsapp-image-2026-08-08-at-11-10-42-pm-3.webp",
        "caption": "Hydrofoil Boundary Layer Envelope Plot",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/team-salam-auv/whatsapp-image-2026-08-08-at-11-10-42-pm-4.webp",
        "caption": "Drag Coefficient (Cd) vs. Angle of Attack Polar",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/team-salam-auv/whatsapp-image-2026-08-08-at-11-10-42-pm.webp",
        "caption": "Hydrofoil 4-Panel Polar, Pressure & Boundary Layer Summary",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/team-salam-auv/whatsapp-image-2026-08-08-at-11-24-32-am.webp",
        "caption": "4-Blade Propeller Orthographic Engineering Drawing",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/team-salam-auv/whatsapp-image-2026-08-08-at-11-25-23-am.webp",
        "caption": "Propeller Blade CAD Drafting Sheet (Detail)",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/team-salam-auv/whatsapp-image-2026-08-08-at-11-29-18-am.webp",
        "caption": "Thruster Shroud / Mechanical Component Drawing",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/team-salam-auv/whatsapp-image-2026-08-08-at-6-57-25-pm.webp",
        "caption": "SolidWorks CAD — Top View of 6-Thruster Vector Layout",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/team-salam-auv/whatsapp-image-2026-08-08-at-6-57-25-pm2.webp",
        "caption": "SolidWorks CAD — Isometric Assembly with Threaded Tie Rods",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/team-salam-auv/whatsapp-image-2026-08-08-at-6-57-25-pm3.webp",
        "caption": "SolidWorks CAD — Front Dome & Camera Mount View",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/team-salam-auv/sim.webp",
        "caption": "Gazebo Sim + ArduSub MAVProxy — BlueROV2 Simulation",
        "category": "CFD & FEA"
      }
    ]
  },
  {
    "id": "uas-challenge",
    "code": "PROJ-02",
    "title": "IMechE UAS Challenge — Team صیّاد Aviation",
    "subtitle": "3.0 kg MTOW Cargobatic UAV · Airframe Sizing, ANSYS FEA & Drop Mechanisms",
    "discipline": "Aerospace & UAV",
    "year": "2026",
    "role": "Design Team Member (Mechanical Engineering)",
    "institution": "NUST Islamabad · IMechE UAS Challenge",
    "team": "9 Members (Aerospace & Mechanical Engineering)",
    "highlight": "FOS = 1.90 @ 2g MTOW · 3.8–5.2% Validation Error",
    "cover": "assets/images/uas-challenge/mtow2d.webp",
    "coverFit": "cover",
    "summary": "Multidisciplinary UAV designed for the IMechE UAS Challenge combining heavy-lift cargo delivery and aerobatic maneuverability ('Cargobatic' philosophy). Includes hybrid NACA 0015→2412 wing design, 7-load-case ANSYS 2025 R2 FEA validated against hand calculations within 3.8–5.2%, and both internal and external servo payload drop mechanisms.",
    "overview": "As the Mechanical Engineering member on the 9-person Team صیّاد Aviation design team, work centered on structural FEA validation at CDR level, multi-material airframe modeling (balsa ribs/skin, carbon-fiber spars, PETG 3D-printed fuselage, XPS foam tail), and CAD engineering of internal and external 9g-servo payload dropping mechanisms.",
    "metrics": [
      {
        "value": "3.0 kg",
        "label": "MTOW (2.75 kg + 0.25 kg Payload)"
      },
      {
        "value": "1.50 m",
        "label": "Wingspan (S = 0.345 m², AR = 6.5)"
      },
      {
        "value": "2.09 mm",
        "label": "Max Wing Deflection (MTOW 2g)"
      },
      {
        "value": "1.90",
        "label": "Min FOS (Target > 1.50)"
      },
      {
        "value": "3.8–5.2%",
        "label": "Hand Calc vs. ANSYS Error"
      },
      {
        "value": "7 Cases",
        "label": "Static Structural Load Cases"
      }
    ],
    "methodology": [
      "Hybrid 'Cargobatic' Wing Sizing: Shoulder-wing monoplane (b = 1.50 m, Cr = 0.28 m, Ct = 0.18 m, λ = 0.66, MAC = 0.235 m) blending NACA 0015 at the root (0° twist) to NACA 2412 at the tip (−2° washout) so root stall precedes tip stall and preserves aileron authority at Re ≈ 300,000.",
      "Empennage Selection: NACA 0012 chosen over thicker NACA 0013 for lower profile drag and crisp maneuver responsiveness on the horizontal (0.50 m span) and vertical (0.26 m height) stabilizers.",
      "ANSYS 2025 R2 Mixed Shell+Solid FEA: Linear static modeling with bonded MPC contacts, quadratic elements, adaptive refinement (coarse/medium/fine convergence < 2% variation between medium 0.52743 N and fine 0.52758 N), fixed wing root support, gravity at CG, and uniform lift pressure.",
      "Analytical Validation: Reaction force R = L − W compared against hand calculations across LTOW and MTOW at load factors n = 1.5 and n = 2.0, yielding 3.8% to 5.2% error and confirming linear elastic design-freeze readiness.",
      "Payload Drop Mechanisms: Engineered both an external servo-hook release (simple, higher drag) and an internal hinged-gate bay (0–90° single DOF with reset hook) to minimize parasitic drag and improve drop accuracy."
    ],
    "equations": [
      {
        "name": "Required Aircraft & Airfoil Lift Coeff.",
        "formula": "CL = 2W / (ρ V² S) = 0.657  →  CL,wing = 0.73  →  Cl = 0.86"
      },
      {
        "name": "Applied Uniform Wing Pressure",
        "formula": "P = L / S = (n · W) / 0.345 m²"
      },
      {
        "name": "Modal Resonance Safety Rule",
        "formula": "f_natural > 1.3 × f_motor_excitation"
      }
    ],
    "tables": [
      {
        "title": "ANSYS FEA vs. Handwritten Equilibrium Validation (W = 2.22 kg Gravity Model)",
        "headers": [
          "Case",
          "Load Factor n",
          "Pressure (Pa)",
          "Theo. R (N)",
          "ANSYS R (N)",
          "% Error"
        ],
        "rows": [
          [
            "LTOW",
            "1.5",
            "117.29",
            "18.68",
            "17.71",
            "5.2%"
          ],
          [
            "LTOW",
            "2.0",
            "156.39",
            "32.17",
            "30.88",
            "4.2%"
          ],
          [
            "MTOW",
            "1.5",
            "127.95",
            "22.36",
            "21.30",
            "4.7%"
          ],
          [
            "MTOW",
            "2.0",
            "170.60",
            "37.08",
            "35.66",
            "3.8%"
          ]
        ]
      },
      {
        "title": "Mesh Convergence Sample (Case L = W)",
        "headers": [
          "Mesh Refinement",
          "Reaction Force (N)",
          "Status"
        ],
        "rows": [
          [
            "Coarse",
            "0.51932",
            "Baseline"
          ],
          [
            "Medium",
            "0.52743",
            "+1.56% vs. Coarse"
          ],
          [
            "Fine",
            "0.52758",
            "+0.028% vs. Medium (Converged)"
          ]
        ]
      }
    ],
    "tools": [
      "ANSYS 2025 R2",
      "SolidWorks",
      "CATIA",
      "Fusion 360",
      "STEP",
      "JavaFoil",
      "Technical Reporting"
    ],
    "files": [
      "FEA.docx",
      "UAS Challenge IMechE Design.docx",
      "UAS Challenge IMechE Preliminary Design.docx",
      "PDR/Payload Dropping Mechanism.docx",
      "9g-servo-motor-1.snapshot.2/*.SLDASM",
      "UAS FEA plots/UAS Plots/ (42 plots)",
      "Team صیّاد Aviation - CDR.pdf",
      "How to- the gap.mp4"
    ],
    "images": [
      {
        "src": "assets/images/uas-challenge/mtow2d.webp",
        "caption": "ANSYS FEA (MTOW, n = 2.0) — Total Deformation",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/external-payload-dropping-mechanism.webp",
        "caption": "CAD — External Servo Payload Dropping Mechanism",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/uas-challenge/internal-payload-dropping-mechanism.webp",
        "caption": "CAD — Internal Hinged-Gate Payload Drop Mechanism",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/uas-challenge/servo-motor-assembley.webp",
        "caption": "9g Servo Motor Actuation Sub-Assembly CAD",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/uas-challenge/servo-motor.webp",
        "caption": "9g Micro Servo Motor CAD Render",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/uas-challenge/g-bd.webp",
        "caption": "Gravity-Only Load Case — Boundary Conditions",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/g-only-2.webp",
        "caption": "Gravity-Only Load Case — Structural Response (2)",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/g-only-3.webp",
        "caption": "Gravity-Only Load Case — Structural Response (3)",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/g-only-4.webp",
        "caption": "Gravity-Only Load Case — Structural Response (4)",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/g-only.webp",
        "caption": "Gravity-Only Load Case — Structural Response (1)",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/ltow1fos.webp",
        "caption": "ANSYS FEA (LTOW, n = 1.5) — Factor of Safety (FOS)",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/ltow1bd.webp",
        "caption": "ANSYS FEA (LTOW, n = 1.5) — Boundary Conditions",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/ltow1d.webp",
        "caption": "ANSYS FEA (LTOW, n = 1.5) — Total Deformation",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/ltow1es.webp",
        "caption": "ANSYS FEA (LTOW, n = 1.5) — Equivalent Elastic Strain",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/ltow1rf.webp",
        "caption": "ANSYS FEA (LTOW, n = 1.5) — Wing Root Reaction Force",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/ltow1s.webp",
        "caption": "ANSYS FEA (LTOW, n = 1.5) — Von Mises Stress",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/ltow2fos.webp",
        "caption": "ANSYS FEA (LTOW, n = 2.0) — Factor of Safety (FOS)",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/ltow2bd.webp",
        "caption": "ANSYS FEA (LTOW, n = 2.0) — Boundary Conditions",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/ltow2d.webp",
        "caption": "ANSYS FEA (LTOW, n = 2.0) — Total Deformation",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/ltow2es.webp",
        "caption": "ANSYS FEA (LTOW, n = 2.0) — Equivalent Elastic Strain",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/ltow2rf.webp",
        "caption": "ANSYS FEA (LTOW, n = 2.0) — Wing Root Reaction Force",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/ltow2s.webp",
        "caption": "ANSYS FEA (LTOW, n = 2.0) — Von Mises Stress",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/mtow1fos.webp",
        "caption": "ANSYS FEA (MTOW, n = 1.5) — Factor of Safety (FOS)",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/mtow1bd.webp",
        "caption": "ANSYS FEA (MTOW, n = 1.5) — Boundary Conditions",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/mtow1d.webp",
        "caption": "ANSYS FEA (MTOW, n = 1.5) — Total Deformation",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/mtow1es.webp",
        "caption": "ANSYS FEA (MTOW, n = 1.5) — Equivalent Elastic Strain",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/mtow1rf.webp",
        "caption": "ANSYS FEA (MTOW, n = 1.5) — Wing Root Reaction Force",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/mtow1s.webp",
        "caption": "ANSYS FEA (MTOW, n = 1.5) — Von Mises Stress",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/mtow2fos.webp",
        "caption": "ANSYS FEA (MTOW, n = 2.0) — Factor of Safety (FOS)",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/mtow2bd.webp",
        "caption": "ANSYS FEA (MTOW, n = 2.0) — Boundary Conditions",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/mtow2es.webp",
        "caption": "ANSYS FEA (MTOW, n = 2.0) — Equivalent Elastic Strain",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/mtow2rf.webp",
        "caption": "ANSYS FEA (MTOW, n = 2.0) — Wing Root Reaction Force",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/mtow2s.webp",
        "caption": "ANSYS FEA (MTOW, n = 2.0) — Von Mises Stress",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/mesh-metric-3.webp",
        "caption": "ANSYS Mesh Quality Metric Distribution (3)",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/mesh-metric2.webp",
        "caption": "ANSYS Mesh Quality Metric Distribution (2)",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/mesh.webp",
        "caption": "ANSYS 2025 R2 — Full Airframe Quadratic Shell/Solid Mesh",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/reaction-force-at-wing-root-vs-pressure.webp",
        "caption": "Validation Plot — Wing Root Reaction Force vs. Pressure",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/uas-challenge/strain-vs-deformation-vs-applied-pressure.webp",
        "caption": "Validation Plot — Elastic Strain vs. Deformation vs. Pressure",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/uas-challenge/mesh-metric-4.webp",
        "caption": "ANSYS Mesh Quality Metric Distribution (4)",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/mesh-metric1.webp",
        "caption": "ANSYS Mesh Quality Metric Distribution (1)",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/n1bd.webp",
        "caption": "1g Level Flight (L = W) — Boundary Conditions",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/n1d.webp",
        "caption": "1g Level Flight (L = W) — Total Deformation",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/n1es.webp",
        "caption": "1g Level Flight (L = W) — Equivalent Elastic Strain",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/n1s.webp",
        "caption": "1g Level Flight (L = W) — Von Mises Stress",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/nrd.webp",
        "caption": "Nominal Flight Load Case — Reaction / Deformation Result",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/uas-challenge/pressure-vs-wing-tip-deformation.webp",
        "caption": "Validation Plot — Applied Pressure vs. Wing Tip Deformation",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/uas-challenge/servomotor.webp",
        "caption": "Arduino + Servo Mechanism Reference Photo (1)",
        "category": "Hardware & Prototypes"
      },
      {
        "src": "assets/images/uas-challenge/servomotor2.webp",
        "caption": "Arduino + Servo Mechanism Reference Photo (2)",
        "category": "Hardware & Prototypes"
      }
    ]
  },
  {
    "id": "aeroquest-dart",
    "code": "PROJ-03",
    "title": "AeroQuest Dart — Fixed-Wing UAV Design, CFD & FEA",
    "subtitle": "Aerodynamic Polar Study, SimScale CFD/FEA, Payload Dropper & Prototype",
    "discipline": "Aerospace & UAV",
    "year": "2026",
    "role": "Aerospace Design, CFD/FEA & Prototyping",
    "institution": "NUST Islamabad · AeroQuest",
    "team": "AeroQuest Project Team",
    "highlight": "1.77 m Span · Peak Stress 1.01 MPa · 5 lb Static Thrust",
    "cover": "assets/images/aeroquest-dart/pressure-on-plane.webp",
    "coverFit": "cover",
    "summary": "Complete aircraft design and prototyping workflow for the 'AeroQuest Dart' UAV: SolidWorks airframe & A3 drawing, XFLR5 airfoil comparisons (NACA 0012/0014/2412) and stability analysis, SimScale incompressible CFD & XPS-foam structural FEA, dual-servo payload dropping mechanism, plus physical foam-wing and 3D-printed hardware fabrication.",
    "overview": "AeroQuest Dart integrates conceptual sizing, propulsion prediction (eCalc), low-Reynolds-number airfoil polars (Re 100k–500k CSV datasets), 3D full-airframe CFD (pressure, velocity magnitude, turbulence kinetic energy), structural stress/displacement FEA, and hands-on airframe manufacturing using carbon-spar reinforced foam wings and 3D-printed fuselage components.",
    "metrics": [
      {
        "value": "1.77 m",
        "label": "CAD Wingspan (1.80 m XFLR5)"
      },
      {
        "value": "0.43 m²",
        "label": "Main Wing Area (Tail Vol 0.60)"
      },
      {
        "value": "3.8 lb",
        "label": "All-Up Weight (13×6 in Prop)"
      },
      {
        "value": "28.7 ft/s",
        "label": "Est. Rate of Climb (eCalc)"
      },
      {
        "value": "17.94 m/s",
        "label": "Peak CFD Local Flow Velocity"
      },
      {
        "value": "1.009 MPa",
        "label": "Peak FEA Von Mises Stress"
      }
    ],
    "methodology": [
      "Airframe CAD & Drawing: Tapered wing planform (1770 mm span, 1046.39 mm fuselage length, 73.16 × 78.94 mm nose/firewall) exported to an A3 SolidWorks drawing and paired with a custom dual-servo payload release bay.",
      "Airfoil & Stability (XFLR5): Evaluated NACA 0012, NACA 0014, and NACA 2412 across Re = 100k, 130k, 160k, 200k, 300k, and 500k (saved in Polar_Graph_0/1.csv), verifying full-plane longitudinal stability with −1.5° elevator tilt and 0.72 m lever arm.",
      "Propulsion Sizing (eCalc): Single motor driving a 13×6 in 2-blade propeller at 7,000 RPM producing ~5 lb static thrust, 22 mph best-range speed, and 15.7 ft/s vertical climb speed.",
      "SimScale CFD & FEA: 1,000-iteration incompressible air CFD yielding surface pressure contours (−130.9 to +137.7 Pa), velocity slices, and TKE wakes; XPS Foam FEA verifying Von Mises stress, elastic strain, and deflection under distributed aerodynamic loads.",
      "Physical Prototyping: Built taped XPS foam wing panels reinforced with a carbon-fiber spar alongside green 3D-printed cylindrical fuselage section, mounting ring, and motor firewall bracket."
    ],
    "equations": [
      {
        "name": "Tail Volume Coefficient (Horizontal)",
        "formula": "VH = (Sh · lh) / (S · c) = 0.60   (Sh = 0.09 m², lh = 0.72 m)"
      },
      {
        "name": "Reynolds Number Sweep (XFLR5)",
        "formula": "Re ∈ [1.0×10⁵, 1.3×10⁵, 1.6×10⁵, 2.0×10⁵, 3.0×10⁵, 5.0×10⁵]"
      }
    ],
    "tables": [
      {
        "title": "AeroQuest Dart Multi-Tool Geometry & Performance Summary",
        "headers": [
          "Parameter",
          "Value",
          "Source"
        ],
        "rows": [
          [
            "Wingspan",
            "1,770 mm (CAD) / 1.80 m (XFLR5)",
            "drawing img.PNG / stability analysis.PNG"
          ],
          [
            "Fuselage Length",
            "1,046.39 mm (43.31 in)",
            "drawing img.PNG / plane performance.PNG"
          ],
          [
            "Wing Area / Elevator Area",
            "0.43 m² (683.6 in²) / 0.09 m²",
            "XFLR5 & eCalc"
          ],
          [
            "Propulsion & Thrust",
            "13×6 in prop @ 7000 RPM → 5 lb static",
            "eCalc"
          ],
          [
            "CFD Pressure Range",
            "−130.9 Pa to +137.7 Pa (1000 iters)",
            "SimScale CFD Aeroquest"
          ],
          [
            "FEA Material & Peak Stress",
            "XPS Foam · 1.009×10⁶ Pa max",
            "SimScale FEA dart"
          ]
        ]
      }
    ],
    "tools": [
      "SolidWorks",
      "SimScale CFD",
      "SimScale FEA",
      "XFLR5",
      "eCalc",
      "3D Printing",
      "Foam/Carbon Fab"
    ],
    "files": [
      "AeroQuest_Report.pdf",
      "Drawing.pdf",
      "Polar_Graph_0.csv",
      "Polar_Graph_1.csv",
      "SolidWorks .SLDPRT",
      "README.md",
      "33 visual assets"
    ],
    "images": [
      {
        "src": "assets/images/aeroquest-dart/pressure-on-plane.webp",
        "caption": "SimScale CFD — Surface Pressure Contour on Dart UAV",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/aeroquest-dart/aeroquest-dart.webp",
        "caption": "AeroQuest Dart Orthographic Sheet Export",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/aeroquest-dart/cdvscl.png",
        "caption": "XFLR5 — Drag Polar (Cl vs. Cd) at Re 130k & 300k",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/aeroquest-dart/clvsaoa.png",
        "caption": "XFLR5 — Lift Coefficient (Cl) vs. AoA (NACA 0012 / 0014 / 2412)",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/aeroquest-dart/fea-mesh.webp",
        "caption": "SimScale FEA — Finite Element Mesh",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/aeroquest-dart/vonmisses.webp",
        "caption": "SimScale FEA — Von Mises Stress Distribution (XPS Foam)",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/aeroquest-dart/whatsapp-image-2026-10-05-at-1-01-37-am.webp",
        "caption": "Prototype Foam Wing Root with Carbon-Fiber Spar",
        "category": "Hardware & Prototypes"
      },
      {
        "src": "assets/images/aeroquest-dart/whatsapp-image-2026-10-05-at-1-01-38-am.webp",
        "caption": "3D-Printed Green Fuselage Tube, Ring & Motor Mount",
        "category": "Hardware & Prototypes"
      },
      {
        "src": "assets/images/aeroquest-dart/whatsapp-image-2026-10-05-at-1-01-39-am.jpg",
        "caption": "Taped XPS Foam Wing Panel & Control Surface Layup",
        "category": "Hardware & Prototypes"
      },
      {
        "src": "assets/images/aeroquest-dart/block.webp",
        "caption": "System Functional Block Diagram",
        "category": "Schematics & P&ID"
      },
      {
        "src": "assets/images/aeroquest-dart/cfdmesh.webp",
        "caption": "SimScale CFD — Flow Domain Volume Mesh",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/aeroquest-dart/displacement.webp",
        "caption": "SimScale FEA — Structural Displacement Contour",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/aeroquest-dart/drawing-img.webp",
        "caption": "SolidWorks A3 Engineering Drawing — 1770 mm Span",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/aeroquest-dart/graph1.png",
        "caption": "Aerodynamic Polar Comparison Graph",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/aeroquest-dart/image-png-2k-20261003163222.webp",
        "caption": "AeroQuest DART Project Emblem & Branding",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/aeroquest-dart/imp-graph.png",
        "caption": "Key Lift-to-Drag / Performance Trend Plot",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/aeroquest-dart/meshcfdconvergence1.webp",
        "caption": "CFD Solver Residual Convergence History (1)",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/aeroquest-dart/meshcfdconvergence2.webp",
        "caption": "CFD Solver Residual Convergence History (2)",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/aeroquest-dart/meshlogfea.png",
        "caption": "SimScale FEA — Mesh Generation Log",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/aeroquest-dart/meshqualitycfd.png",
        "caption": "CFD Mesh Quality Metric Summary (1)",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/aeroquest-dart/meshqualitycfd2.webp",
        "caption": "CFD Mesh Quality Metric Summary (2)",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/aeroquest-dart/payload-dropping-mechanism.webp",
        "caption": "Dual-Servo Payload Dropping Mechanism CAD",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/aeroquest-dart/perfomance-3.webp",
        "caption": "Aircraft Aerodynamic Performance Curve (3)",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/aeroquest-dart/performance-log.webp",
        "caption": "Performance Calculation Log Summary",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/aeroquest-dart/performance1.webp",
        "caption": "Aircraft Aerodynamic Performance Curve (1)",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/aeroquest-dart/plane-cad.webp",
        "caption": "AeroQuest Dart Isometric SolidWorks CAD Model",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/aeroquest-dart/plane-performance.webp",
        "caption": "eCalc — Propulsion, Climb & Dynamic Airspeed Envelope",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/aeroquest-dart/pressurefield.webp",
        "caption": "SimScale CFD — External Pressure Cutting-Plane Field",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/aeroquest-dart/stability-analysis.webp",
        "caption": "XFLR5 — Full-Plane Stability Setup (b=1.80 m, S=0.43 m²)",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/aeroquest-dart/strain.webp",
        "caption": "SimScale FEA — Equivalent Elastic Strain Field",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/aeroquest-dart/turbulence-kinetic-energy-plane.webp",
        "caption": "SimScale CFD — Turbulence Kinetic Energy on Airframe",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/aeroquest-dart/turbulence-kinetic-energy.webp",
        "caption": "SimScale CFD — Turbulence Kinetic Energy Field Slice",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/aeroquest-dart/velocity-field.webp",
        "caption": "SimScale CFD — Velocity Magnitude Slice (0–17.94 m/s)",
        "category": "CFD & FEA"
      }
    ]
  },
  {
    "id": "d2c-l2a-rig",
    "code": "PROJ-04",
    "title": "D2C-L2A Modular Liquid-Cooling Retrofit Training Rig",
    "subtitle": "ASHRAE Undergraduate Equipment Grant Proposal · FYP Thermal-Fluids Apparatus",
    "discipline": "Thermal & Fluids",
    "year": "2026",
    "role": "Proposal & Systems Design Author",
    "institution": "NUST SMME · ASHRAE Grant Proposal (Advisor: Dr. Tauseef Nasir)",
    "team": "ASHRAE NUST Student Branch / FYP Team",
    "highlight": "1.0 kW PG-25 · $3,840 Grant Request · Rth = 0.034 K/W",
    "cover": "assets/images/d2c-l2a-rig/dtc-rig-assembly.webp",
    "coverFit": "contain",
    "summary": "Proposal-level engineering design package for NUST SMME's first hands-on Direct-to-Chip (D2C) Liquid-to-Air (L2A) data-center cooling retrofit laboratory unit. Aligned with ASHRAE TC 9.9 (W27–W45) and the 2026–2027 Presidential Theme 'Retrofitting for Resilience', featuring interchangeable 2×500 W Thermal Test Vehicles and actual-server payload interfaces.",
    "overview": "As AI and high-density processors push rack heat fluxes beyond forced-air limits, undergraduates lack reusable benchtop hardware to investigate liquid cooling. This preliminary design defines a modular, nominally 1.0 kW closed-loop PG-25 (25% propylene glycol / 75% water) test rig with FD83-style dripless quick-disconnects, 360×120 mm finned radiator, PWM axial fans, ISA-tagged instrumentation, safety interlocks, and a 10+ year curriculum plan impacting ~150 students annually.",
    "metrics": [
      {
        "value": "1.0 kW",
        "label": "Thermal Load (2 × 500 W TTVs)"
      },
      {
        "value": "2.96 LPM",
        "label": "Nominal PG-25 Flow (1–6 LPM)"
      },
      {
        "value": "30 → 35 °C",
        "label": "Supply / Return Target (ΔT = 5 K)"
      },
      {
        "value": "47.0 °C",
        "label": "Predicted Peak Tcase (vs. 70 °C OCP)"
      },
      {
        "value": "$3,840",
        "label": "ASHRAE Grant Request (+40k PKR)"
      },
      {
        "value": "1,400+",
        "label": "Students Over 10-Year Life"
      }
    ],
    "methodology": [
      "Architecture Evolution: Simplified from an earlier dual-loop plate heat exchanger concept to a resilient single-loop baseline (M-00 through M-05), reserving physical space and interfaces for a future M-06 PHE second-loop expansion.",
      "Thermo-Hydraulic Sizing: Sized for 1,000 W with inhibited PG-25 (ρ = 1,025 kg/m³, cp = 3,950 J/kg·K), yielding 0.0506 kg/s (2.96 LPM) in 3/8-in (9.52 mm) ID EPDM hose (0.69 m/s velocity), 30–50 kPa estimated ΔP, and a 24V BLDC PWM pump (10–15 LPM max, 4.5 m head).",
      "Airside Heat Rejection: 178 CFM nominal airflow (22 °C SAT → 32 °C RAT, ATD = 8.0 °C, ε = 0.75–0.83) via a 360×120 mm finned radiator with 3×120 mm high-static-pressure PWM axial fans (240–300 CFM free-air).",
      "Instrumentation & Safety: Type-T thermocouples / Class A PT100 RTDs (±0.2 °C), differential pressure transducers (±1 kPa), in-line turbine/ultrasonic flow meter (±0.3%), plus hardwired E-stop, low-flow interlock, manual-reset thermal cutout, and drip-tray leak relay.",
      "Commissioning & Financial Plan: Mandatory bypass flushing before installing microchannel cold plates, itemized ASHRAE budget ($3,840 grant + $144 / 40,000 PKR NUST co-funding, $0 industry/chapter)."
    ],
    "equations": [
      {
        "name": "Coolant Energy Balance (PG-25)",
        "formula": "ṁ = Q / (cp · ΔT) = 1000 / (3950 × 5.0) = 0.0506 kg/s ≈ 2.96 LPM"
      },
      {
        "name": "Cold Plate Case Temperature",
        "formula": "Tcase = Tin + Qchip · Rth = 30 + (500 × 0.034) = 47.0 °C"
      },
      {
        "name": "Partial Power Usage Effectiveness",
        "formula": "pPUE = (P_cooling + P_ITE) / P_ITE"
      },
      {
        "name": "Heat Exchanger Effectiveness",
        "formula": "ε = q_CDU / [Cmin · (T_RFT − T_SAT)]   (0.75–0.83)"
      }
    ],
    "tables": [
      {
        "title": "Preliminary Engineering Design Basis",
        "headers": [
          "Parameter",
          "Design Value",
          "Notes / Standard"
        ],
        "rows": [
          [
            "Working Fluid",
            "Inhibited PG-25",
            "Corrosion & bio protection"
          ],
          [
            "Thermal Payload",
            "2 × 500 W TTV (or server cassette)",
            "Interchangeable M-01 module"
          ],
          [
            "Supply → Return Temp",
            "30.0 °C → 35.0 °C",
            "ASHRAE TC 9.9 (W27–W45)"
          ],
          [
            "Cold Plate Rth",
            "0.034 K/W",
            "4.6–8.8× lower than forced air"
          ],
          [
            "Loop Pressure Drop",
            "30–50 kPa (4.35–7.25 psi)",
            "Hydraulic pumping ~1.98 W"
          ],
          [
            "Radiator / Fans",
            "360×120 mm, 3×120 mm PWM",
            "Cap ≤ 85% duty for acoustics"
          ]
        ]
      },
      {
        "title": "ASHRAE Section 3.5 Budget Summary (USD)",
        "headers": [
          "Funding Column",
          "Amount ($ USD)",
          "Share / Source"
        ],
        "rows": [
          [
            "Column A — ASHRAE Grant Request",
            "$3,840",
            "Below $5,000 cap"
          ],
          [
            "Column B — Industry Contribution",
            "$0",
            "None assumed"
          ],
          [
            "Column C — Local Chapter",
            "$0",
            "None assumed"
          ],
          [
            "Column D — School Co-Funding",
            "$144 (40,000 PKR)",
            "Power supply & framing offset"
          ],
          [
            "Total Eligible Project Budget",
            "$3,984",
            "In-house assembly & lab DAQ"
          ]
        ]
      }
    ],
    "tools": [
      "draw.io P&ID",
      "SolidWorks CAD",
      "ASHRAE TC 9.9",
      "ISA-5.1 Tagging",
      "Thermo-Hydraulics",
      "Excel Budgeting"
    ],
    "files": [
      "README.md (619 lines)",
      "ashrae-d2c-l2a-grant-application.md",
      "Project Proposal.pptx (14 slides)",
      "ASHRAE_Combined_Budget_4850 (1).xlsx",
      "diagram (2).pdf",
      "new with changes.drawio.pdf",
      "ashrae (1).pdf"
    ],
    "images": [
      {
        "src": "assets/images/d2c-l2a-rig/dtc-rig-assembly.webp",
        "caption": "D2C-L2A Training Rig — Orthographic & Isometric CAD Sheet (DTC-L2A-01)",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/d2c-l2a-rig/d2c-l2a-pid-schematic.webp",
        "caption": "Preliminary P&ID — Direct-to-Chip PG-25 Closed Loop & Airside Path",
        "category": "Schematics & P&ID"
      }
    ]
  },
  {
    "id": "tvc-gimbal",
    "code": "PROJ-05",
    "title": "2D / 1-DOF Gimbal Thrust Vectoring Control (TVC) Rig",
    "subtitle": "Arduino PID, LQR & LQI Control · Physical Rig · 50 Hz Serial-to-Excel DAQ",
    "discipline": "Controls & Embedded",
    "year": "2026",
    "role": "Controls, Embedded Firmware, CAD, Build & DAQ",
    "institution": "NUST Islamabad · Independent / Course Rig",
    "team": "Individual / Controls Lab Rig",
    "highlight": "PID / LQR / LQI · 50 Hz · Sat Cut 65.3% → 1.7%",
    "cover": "assets/images/tvc-gimbal/simulink-analysis.webp",
    "coverFit": "contain",
    "summary": "Physical 3.0 kg ducted thrust-vectoring control test stand integrating an A2212 920KV BLDC motor, MG90S gimbal servo, Arduino Uno executing locked 50 Hz PID, LQR, and LQI (integral trim) controllers, a full 801-line Python serial-to-Excel telemetry logger (logtvc.py), nonlinear Simulink plant, and downloadable source/log/CAD files.",
    "overview": "Built and iterated directly on real bench hardware to compare open-loop behavior, PID/PD control (PID.ino), state-feedback LQR (LQR.ino), and LQI with integral trim (updatedLQR.ino). Iterative tuning between the initial 1900 μs PID run (first PID.xlsx) and the December 23 1750 μs run (tvc_log_20261223_193642.xlsx) cut RMS tracking error from 12.75° to 8.31° (−35%) and reduced actuator saturation from 65.3% down to 1.7%.",
    "metrics": [
      {
        "value": "3.00 kg",
        "label": "Total Swinging Rig Mass"
      },
      {
        "value": "50.0 Hz",
        "label": "Locked Arduino Control Loop"
      },
      {
        "value": "3,029 Rows",
        "label": "Dec 23 PID Bench Run (60.6 s)"
      },
      {
        "value": "8.31° RMS",
        "label": "Improved Error (from 12.75°)"
      },
      {
        "value": "1.7% Sat",
        "label": "Down from 65.3% Saturation"
      },
      {
        "value": "13 Files",
        "label": "Code, Logs & CAD Downloads"
      }
    ],
    "methodology": [
      "Physical Rig & CAD Design: PVC cylindrical airframe with 3D-printed gimbal ring, bearing pivot, ducted lower thruster shroud, MG90S servo pushrod linkage, top-mounted Arduino Uno, breadboard, MPU-6050/GY-87 IMU, and A2212 920KV BLDC motor with 8.5-in propeller.",
      "LQR Synthesis (LQRscript.m) & Simulink (simulation.m): Linearized state-space x = [θ; ω] discretized via ZOH at Ts = 0.02 s using Bryson's rule (Kd = [0.295, 0.570]), validated in ode23t nonlinear Simulink with servo saturation (±20°), 300°/s slew limit, and τ = 0.04 s lag.",
      "Upgraded PID & LQI Firmware (PID.ino & updatedLQR.ino): Locked 50 Hz loop (LOOP_PERIOD_US = 20000), wrap-proof atan2(cross, dot) tilt vector, α = 0.96 complementary filter + ~2.9 Hz EMA gyro filter, 150°/s servo slew limit, conditional anti-windup (I_MAX = 6° PID / 15° LQI), ESC soft-ramp, and live serial gain tuning + emergency 'x' cutoff.",
      "Automated Python DAQ Logger (logtvc.py — 801 lines): Non-blocking COM4 @ 115,200 baud logger emitting styled Excel workbooks (Summary KPIs, Raw_Data formulas, Events brownout check, and 2×2 XY scatter charts), live command forwarding, and automatic motor cut ('x') on Ctrl+C exit.",
      "Bench Validation Runs: first PID.xlsx (1,579 samples, 31.56 s @ 1900 μs, mean −11.62°, 65.3% sat) vs. tvc_log_20261223_193642.xlsx (3,029 samples, 60.57 s @ 1750 μs, mean −2.50°, RMS 8.31°, only 1.7% sat)."
    ],
    "equations": [
      {
        "name": "Nonlinear 1-DOF TVC Plant Equation",
        "formula": "J · θ̈ = T·L·sin(δ) − s·m·g·d_cm·sin(θ) − b·θ̇"
      },
      {
        "name": "PID Controller (PID.ino, 50 Hz)",
        "formula": "u = Kp·e + ∫Ki·e·dt − Kd·ω_filt   (Kp=0.60, Kd=0.40, I_max=6°)"
      },
      {
        "name": "LQI Integral-Trim Law (updatedLQR.ino)",
        "formula": "u = −(K₁·e + K₂·ω_filt) + u_I   (K₁=0.50, K₂=0.35, Ki=0.45)"
      },
      {
        "name": "Complementary Filter (α = 0.96)",
        "formula": "θ_k = 0.96·(θ_{k−1} + ω_y·Δt) + 0.04·θ_accel"
      }
    ],
    "tables": [
      {
        "title": "Real Bench Telemetry Comparison (Measured .xlsx Runs)",
        "headers": [
          "Metric",
          "first PID.xlsx (1900 μs)",
          "tvc_log_20261223 (1750 μs)"
        ],
        "rows": [
          [
            "Logged Samples / Duration",
            "1,579 rows / 31.56 s",
            "3,029 rows / 60.57 s (50.0 Hz)"
          ],
          [
            "Tilt Range (Min / Mean / Max)",
            "−25.21° / −11.62° / +0.46°",
            "−18.97° / −2.50° / +13.49°"
          ],
          [
            "RMS Tracking Error",
            "12.75°",
            "8.31° (−34.8%)"
          ],
          [
            "Actuator Saturation (|u| ≥ 20°)",
            "1,031 samples (65.3%)",
            "53 samples (1.7%)"
          ],
          [
            "Boot / Safety Integrity",
            "Clean single boot",
            "Clean single boot · auto 'x' cut"
          ]
        ]
      },
      {
        "title": "Controller Firmware Evolution & Gains",
        "headers": [
          "Sketch",
          "Control Law",
          "Key Parameters / Upgrades"
        ],
        "rows": [
          [
            "gy87.ino",
            "Basic LQR (MPU-6050)",
            "K₁=1.45, K₂=0.22, DLPF 44 Hz, 1850 μs"
          ],
          [
            "LQR.ino",
            "Refined LQR + Soft-Ramp",
            "K₁=0.80, K₂=0.15, DLPF 20 Hz, I²C timeout"
          ],
          [
            "PID.ino",
            "50 Hz PID/PD + Anti-Windup",
            "Kp=0.60, Ki=0.0, Kd=0.40, slew 150°/s, CSV"
          ],
          [
            "updatedLQR.ino",
            "50 Hz LQI (Integral Trim)",
            "K₁=0.50, K₂=0.35, Ki=0.45, uI_max=15°, CSV"
          ]
        ]
      }
    ],
    "downloads": [
      {
        "label": "logtvc.py",
        "meta": "Python Logger · 30 KB",
        "href": "downloads/tvc-gimbal/logtvc.py"
      },
      {
        "label": "PID.ino",
        "meta": "Arduino 50 Hz PID · 15 KB",
        "href": "downloads/tvc-gimbal/PID.ino"
      },
      {
        "label": "updatedLQR-LQI.ino",
        "meta": "Arduino LQI Trim · 14 KB",
        "href": "downloads/tvc-gimbal/updatedLQR-LQI.ino"
      },
      {
        "label": "LQR.ino",
        "meta": "Arduino LQR · 7.4 KB",
        "href": "downloads/tvc-gimbal/LQR.ino"
      },
      {
        "label": "gy87.ino",
        "meta": "GY-87 IMU Sketch · 5.7 KB",
        "href": "downloads/tvc-gimbal/gy87.ino"
      },
      {
        "label": "LQRscript.m",
        "meta": "MATLAB Bryson LQR · 3.2 KB",
        "href": "downloads/tvc-gimbal/LQRscript.m"
      },
      {
        "label": "simulation.m",
        "meta": "Simulink Generator · 7.4 KB",
        "href": "downloads/tvc-gimbal/simulation.m"
      },
      {
        "label": "import-serial-gy87.py",
        "meta": "GY-87 Logger · 9.2 KB",
        "href": "downloads/tvc-gimbal/import-serial-gy87.py"
      },
      {
        "label": "tvc_log_20261223_193642.xlsx",
        "meta": "3,029-Row PID Log · 245 KB",
        "href": "downloads/tvc-gimbal/tvc_log_20261223_193642.xlsx"
      },
      {
        "label": "first-PID.xlsx",
        "meta": "1,579-Row PID Log · 41 KB",
        "href": "downloads/tvc-gimbal/first-PID.xlsx"
      },
      {
        "label": "TVC_LQR_Analysis.xlsx",
        "meta": "LQR Analysis · 385 KB",
        "href": "downloads/tvc-gimbal/TVC_LQR_Analysis.xlsx"
      },
      {
        "label": "MPU6050_Analysis_20261213.xlsx",
        "meta": "IMU Baseline · 143 KB",
        "href": "downloads/tvc-gimbal/MPU6050_Analysis_20261213_165450.xlsx"
      },
      {
        "label": "TVC-SolidWorks-Assembly.rar",
        "meta": "CAD Archive · 1.0 MB",
        "href": "downloads/tvc-gimbal/TVC-SolidWorks-Assembly.rar"
      }
    ],
    "tools": [
      "MATLAB",
      "Simulink",
      "Arduino / C++",
      "Python",
      "openpyxl",
      "pyserial",
      "SolidWorks",
      "MPU-6050 / GY-87"
    ],
    "files": [
      "logtvc.py",
      "PID/PID.ino",
      "updatedLQR/updatedLQR.ino",
      "LQR/LQR.ino",
      "gy87/gy87.ino",
      "LQRscript.m",
      "simulation.m",
      "import serial.py",
      "tvc_log_20261223_193642.xlsx",
      "first PID.xlsx",
      "TVC_LQR_Analysis.xlsx",
      "MPU6050_Analysis_20261213_165450.xlsx",
      "Assembly.rar & 12 SolidWorks files"
    ],
    "images": [
      {
        "src": "assets/images/tvc-gimbal/simulink-analysis.webp",
        "caption": "Simulink 1-DOF LQR Nonlinear Plant & Step Comparison",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/tvc-gimbal/assembly.webp",
        "caption": "2D Gimbal Ducted TVC SolidWorks Assembly",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/tvc-gimbal/real-time-data.webp",
        "caption": "Excel Telemetry Log — Valid LQR Runs (K1=0.80, K2=0.15)",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/tvc-gimbal/thruster.webp",
        "caption": "Gimbaled Thruster Shroud Ring CAD",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/tvc-gimbal/connector-2.webp",
        "caption": "Gimbal Linkage Connector Part 2",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/tvc-gimbal/connector-3.webp",
        "caption": "Gimbal Linkage Connector Part 3",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/tvc-gimbal/connector.webp",
        "caption": "Gimbal Linkage Connector Part 1",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/tvc-gimbal/servo-angle.webp",
        "caption": "Measured Servo Deflection Response Plot",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/tvc-gimbal/servo-motor.webp",
        "caption": "MG90S Servo Bracket Mount CAD",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/tvc-gimbal/tilt-angle.webp",
        "caption": "Measured Vehicle Tilt Angle Stabilization Plot",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/tvc-gimbal/tvc-rig-front-prototype.webp",
        "caption": "Physical 1-DOF / 2D TVC Rig — Front View with Gimbal Ring & Arduino",
        "category": "Hardware & Prototypes"
      },
      {
        "src": "assets/images/tvc-gimbal/tvc-rig-tilted-prototype.webp",
        "caption": "Physical TVC Rig — Tilted Gimbal, Servo Linkage & Ducted Shroud",
        "category": "Hardware & Prototypes"
      }
    ]
  },
  {
    "id": "cd-nozzle-matlab",
    "code": "PROJ-06",
    "title": "Compressible C-D Nozzle Flow, Shocks & Plume Solver",
    "subtitle": "MATLAB Numerical Analysis · Newton-Raphson, Lagrange Interpolation & Gas Dynamics",
    "discipline": "Thermal & Fluids",
    "year": "2026",
    "role": "Lead Numerical Modeling & Report Author",
    "institution": "NUST SMME · ME-16(C) · April 29, 2026",
    "team": "5 Members (M. Sanan Azeem, A. Moiz, U. Munir, R. Ul Haq, A. Amir)",
    "highlight": "Error < 10⁻⁸ vs. NACA · Avg 6.3 NR Iters/Node",
    "cover": "assets/images/cd-nozzle-matlab/oblique-shock-wave.webp",
    "coverFit": "contain",
    "summary": "Custom MATLAB compressible-flow solver analyzing steady quasi-1D flow through a Lagrange-interpolated convergent-divergent nozzle (γ = 1.4, N = 200 nodes), capturing normal shocks via Rankine-Hugoniot relations and extending into external Prandtl-Meyer expansion fans and oblique shock compression.",
    "overview": "Written from scratch for the Numerical Analysis project at NUST SMME, the solver avoids slow bisection by applying analytical-derivative Newton-Raphson iteration (ε = 10⁻¹⁰) with branch-aware initial guesses and under-relaxation near the sonic throat. Results match tabulated NACA isentropic, normal-shock, and Prandtl-Meyer reference tables down to machine precision.",
    "metrics": [
      {
        "value": "6.3 iters",
        "label": "Avg NR Iterations / Node (vs. 43 Bisection)"
      },
      {
        "value": "1,260",
        "label": "Total Evals (vs. 8,600 Bisection)"
      },
      {
        "value": "M = 2.082",
        "label": "Design Exit Mach (Ae/A* = 2.082)"
      },
      {
        "value": "< 10⁻¹⁰",
        "label": "Isentropic Table Rel. Error (%)"
      },
      {
        "value": "M₁ = 2.31 → 0.533",
        "label": "Normal Shock @ x/L ≈ 0.65"
      },
      {
        "value": "β = 37.4°",
        "label": "Oblique Shock (M = 2.80 → 1.842)"
      }
    ],
    "methodology": [
      "Geometry Reconstruction: Degree-4 Lagrange interpolating polynomial passing through 5 control points (inlet A/A* = 1.8, throat A/A* = 1.0 at x/L ≈ 0.494, exit A/A* = 2.0822) keeping dA/dx smooth and mitigating Runge's phenomenon.",
      "Newton-Raphson Area–Mach Solver: Quadratic convergence dropping residual |f(M)| from O(10⁰) to O(10⁻¹³) in 5–7 iterations per node, clipping |ΔM| > 0.5 and separating subsonic (M⁰ = 0.5) vs. supersonic (M⁰ = 2.0) roots.",
      "Normal Shock Capture: Models elevated back-pressure standing shock at x/L ≈ 0.65, verifying M₂ = 0.5329, P₂/P₁ = 5.9480, T₂/T₁ = 2.1074, and irreversible stagnation pressure loss P₀₂/P₀₁ = 0.5344.",
      "External Exhaust Plume: Solves Prandtl-Meyer turning (θ = 15°, ν(2.0822) = 28.35° → ν = 43.35°, M_plume ≈ 2.80) followed by nested Newton-Raphson θ–β–M oblique shock compression (β = 37.4°, P₂/P₁ = 3.21, P₀₂/P₀₁ = 0.856).",
      "Visualization Suite: Symmetrically extrudes quasi-1D solutions into 2D rainbow Mach contours, 3D spatio-temporal shock maps, thermodynamic ratio curves, and residual convergence plots."
    ],
    "equations": [
      {
        "name": "Isentropic Area–Mach Relation (γ = 1.4)",
        "formula": "A/A* = (1/M) · [(1 + 0.2 M²) / 1.2]³"
      },
      {
        "name": "Prandtl–Meyer Expansion Function",
        "formula": "ν(M) = √((γ+1)/(γ−1)) · atan(√((γ−1)/(γ+1)(M²−1))) − atan(√(M²−1))"
      },
      {
        "name": "Oblique Shock θ–β–M Relation",
        "formula": "tan θ = 2 cot β · (M₁² sin²β − 1) / [M₁² (γ + cos 2β) + 2]"
      }
    ],
    "tables": [
      {
        "title": "Normal Shock Validation vs. Published Tables (M₁ = 2.31)",
        "headers": [
          "Quantity",
          "Analytical Table",
          "MATLAB Computed",
          "Error"
        ],
        "rows": [
          [
            "Post-shock M₂",
            "0.5329",
            "0.5329",
            "< 10⁻⁸"
          ],
          [
            "Static P₂/P₁",
            "5.9480",
            "5.9480",
            "< 10⁻⁸"
          ],
          [
            "Static T₂/T₁",
            "2.1074",
            "2.1074",
            "< 10⁻⁸"
          ],
          [
            "Total P₀₂/P₀₁",
            "0.5344",
            "0.5344",
            "< 10⁻⁸"
          ]
        ]
      },
      {
        "title": "External Plume Oblique Shock Summary (θ = 15°)",
        "headers": [
          "Property",
          "Symbol",
          "Value"
        ],
        "rows": [
          [
            "Upstream Plume Mach",
            "M₁",
            "2.80"
          ],
          [
            "Weak Shock Angle",
            "β",
            "37.4°"
          ],
          [
            "Normal Component",
            "M₁ sin β",
            "1.704"
          ],
          [
            "Downstream Mach",
            "M₂",
            "1.842"
          ],
          [
            "Static / Total Pressure Ratio",
            "P₂/P₁  |  P₀₂/P₀₁",
            "3.21  |  0.856"
          ]
        ]
      }
    ],
    "tools": [
      "MATLAB",
      "Newton-Raphson",
      "Lagrange Interpolation",
      "Gas Dynamics",
      "LaTeX"
    ],
    "files": [
      "CD_Nozzle_Main.m",
      "Main_CD_RK4_Interp.m",
      "exhaust.m",
      "oblique.m",
      "RHS.m",
      "lagrange_interp.m",
      "Matlab Project.pdf (35 pages)"
    ],
    "images": [
      {
        "src": "assets/images/cd-nozzle-matlab/oblique-shock-wave.webp",
        "caption": "2D Mach Field — Internal Expansion & External Oblique Shock",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/3d-mach-number-spatiotemporal-map.webp",
        "caption": "3D Spatio-Temporal Mach Number Surface Map",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/axial-mach-evolution-pm.webp",
        "caption": "Axial Mach Evolution in Prandtl-Meyer Expansion",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/axial-mach-velocity-distribution.webp",
        "caption": "Axial Mach & Velocity Distribution Along Nozzle",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/error-in-pm.png",
        "caption": "Numerical Error Curve — Prandtl-Meyer Solver",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/final-flow-characterstics.png",
        "caption": "MATLAB Console Output — Final Nozzle Flow Characteristics",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/geometry-mach-distribution.webp",
        "caption": "Lagrange-Interpolated Area Ratio & Mach Distribution",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/isentropic-calc-1.png",
        "caption": "MATLAB Console Output — Isentropic Station Data",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/isentropic-preussre-evolution-oblique.webp",
        "caption": "Pressure Evolution — Internal Flow & Oblique Shock",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/isentropic-thermodynamic-ratios.webp",
        "caption": "Isentropic Ratios (P/P₀, T/T₀, ρ/ρ₀) Along Nozzle",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/mach-field-2d-normal-shock.webp",
        "caption": "2D Mach Field — Internal Normal Shock at x/L ≈ 0.65",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/mach-no-to-axial-v-in-pm.webp",
        "caption": "Mach Number vs. Axial Velocity in PM Expansion",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/mach-number-field-2d-view.webp",
        "caption": "2D Mach Number Field — Shock-Free Design Condition",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/mach-pressure-distribution-shock.webp",
        "caption": "Static-to-Stagnation Pressure Jump Across Normal Shock",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/mach-spatio-temporal-shock.webp",
        "caption": "3D Spatio-Temporal Mach Surface with Normal Shock",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/mach-velocity-profile-shock.webp",
        "caption": "Velocity Profile Drop Across Normal Shock",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/newton-raphson-error-oblique.webp",
        "caption": "Newton-Raphson Residual Error — Oblique Shock Solver",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/newton-raphson-convergence-residuals.png",
        "caption": "Newton-Raphson Residual Convergence (O(10⁰) → 10⁻¹³)",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/oblique-data.png",
        "caption": "MATLAB Console Output — Oblique Shock Wave Data",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/pm-calc.png",
        "caption": "MATLAB Console Output — Prandtl-Meyer Plume Calculation",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/prandtl-meyer-expansion-structure.webp",
        "caption": "2D Mach Contour — Prandtl-Meyer External Plume Fan",
        "category": "CFD & FEA"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/pressure-distribution-in-pm.webp",
        "caption": "Pressure Distribution Through Prandtl-Meyer Fan",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/shock-wave-interaction.png",
        "caption": "MATLAB Console Output — Shock Wave Interaction Data",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/cd-nozzle-matlab/area-mach-relation-oblique.webp",
        "caption": "Theoretical Area–Mach Relation (Subsonic & Supersonic Branches)",
        "category": "Plots & Analysis"
      }
    ]
  },
  {
    "id": "brayton-cycle",
    "code": "PROJ-07",
    "title": "Two-Stage Regenerative Brayton Cycle Power Plant",
    "subtitle": "EES Thermodynamic Modeling (17.54 MW) & Commercial Load Distribution",
    "discipline": "Thermal & Fluids",
    "year": "2025",
    "role": "Thermodynamics Modeling & Load Analysis",
    "institution": "NUST SMME · ME-16(C) · December 16, 2025",
    "team": "4 Members (M. Sanan Azeem, A. Moiz Bin Shahid, U. Munir, A. Amir)",
    "highlight": "ηth: 29.58% → 44.90% · ~40% Heat Loss Cut",
    "cover": "assets/images/brayton-cycle/gemini-generated-image-yt30d1yt30d1yt30.webp",
    "coverFit": "contain",
    "summary": "Comparative Engineering Equation Solver (EES) study of an industrial 17.54 MW two-stage gas-turbine power plant with intercooling and reheating across Ideal, Actual (non-regenerative), and Actual Regenerative cases—paired with a real commercial shopping mall power distribution & energy optimization plan.",
    "overview": "Going beyond textbook air-standard idealizations, this Thermodynamics project explicitly incorporates variable specific heats, compressor/turbine isentropic efficiencies (ηc = ηt = 0.72), pressure ratios (rp = 16 across 150 → 600 → 2400 kPa), and a regenerator (ε = 0.50) to recover turbine exhaust heat—raising actual thermal efficiency by +15.3 percentage points without increasing Tmax = 1500 K.",
    "metrics": [
      {
        "value": "17.54 MW",
        "label": "Net Power Output Target"
      },
      {
        "value": "42.84%",
        "label": "Ideal 2-Stage Efficiency"
      },
      {
        "value": "29.58%",
        "label": "Actual Efficiency (No Regen)"
      },
      {
        "value": "44.90%",
        "label": "Actual Efficiency (With Regen)"
      },
      {
        "value": "~40% Cut",
        "label": "Exhaust Heat Loss Reduction"
      },
      {
        "value": "3.0 MWh/d",
        "label": "Optimized Mall Daily Demand"
      }
    ],
    "methodology": [
      "Three-Stage EES Model: Built separate .EES scripts for Ideal (isentropic, η = 1.0), Actual without Regenerator (ηc = ηt = 0.72), and Actual with Regenerator (ε = 0.50), generating full state-point property tables and T–s diagrams across 150, 600, and 2400 kPa isobars.",
      "Key Thermodynamic Finding: Introducing real turbomachinery irreversibilities nearly doubled the back-work ratio (0.2768 → 0.534) and mass flow rate (23.87 → 51.45 kg/s), slashing thermal efficiency to 29.58%—until adding a regenerator dropped q_in from 1,153 to 759.1 kJ/kg and lifted ηth to 44.90%.",
      "Commercial Load Integration: Audited 5 shopping-mall zones (40 retail shops, 2 cinemas, 2 fun areas, 10 restaurants, common areas) totaling 4,722.4 kWh/day gross (4,100 kWh HVAC + 622.4 kWh LED/screens/cameras).",
      "Demand Optimization: Proposed VRF/VFD-driven HVAC (20–30% savings), occupancy-linked LED lighting, and a realistic 0.635 diversity/efficiency factor, cutting adjusted demand to ~2,999 kWh/day (~3.0 MWh/day; 210,000 PKR/day @ 70 PKR/kWh)."
    ],
    "equations": [
      {
        "name": "Thermal Efficiency (Variable Specific Heats)",
        "formula": "ηth = w_net / q_in = 340.9 / 759.1 = 0.4490 (44.90%)"
      },
      {
        "name": "Back-Work Ratio (Actual Cycle)",
        "formula": "r_bw = w_comp,in / w_turb,out = 390.6 / 731.5 = 0.534"
      },
      {
        "name": "Mass Flow Rate Requirement",
        "formula": "ṁ = Ẇ_net / w_net = 17,538 / 340.9 = 51.45 kg/s"
      }
    ],
    "tables": [
      {
        "title": "EES Cycle Comparison: Ideal vs. Actual vs. Actual Regenerative (rp = 16, Tmax = 1500 K)",
        "headers": [
          "Parameter",
          "Ideal (No Regen)",
          "Actual (No Regen)",
          "Actual (With Regen)"
        ],
        "rows": [
          [
            "Thermal Efficiency ηth (%)",
            "42.84%",
            "29.58%",
            "44.90%"
          ],
          [
            "Net Power Output (kW)",
            "17,537",
            "17,538",
            "17,538"
          ],
          [
            "Back-Work Ratio r_bw",
            "0.2768",
            "0.534",
            "0.534"
          ],
          [
            "Heat Input q_in (kJ/kg)",
            "1,715",
            "1,153",
            "759.1"
          ],
          [
            "Heat Rejection q_out (kJ/kg)",
            "699.2",
            "982.1",
            "588.7"
          ],
          [
            "Net Specific Work (kJ/kg)",
            "734.7",
            "340.9",
            "340.9"
          ],
          [
            "Mass Flow Rate (kg/s)",
            "23.87",
            "51.45",
            "51.45"
          ],
          [
            "ηc / ηt  |  ε_regen",
            "1.0 / 1.0 | N/A",
            "0.72 / 0.72 | N/A",
            "0.72 / 0.72 | 0.50"
          ]
        ]
      },
      {
        "title": "Commercial Shopping Mall Gross Daily Energy Breakdown",
        "headers": [
          "Zone",
          "Units",
          "Gross Daily Energy (kWh)"
        ],
        "rows": [
          [
            "Retail Shops",
            "40 Units",
            "2,339.2"
          ],
          [
            "Cinemas",
            "2 Units",
            "1,042.4"
          ],
          [
            "Restaurants",
            "10 Units",
            "719.2"
          ],
          [
            "Common Areas",
            "Facility",
            "379.2"
          ],
          [
            "Entertainment / Fun Areas",
            "2 Units",
            "242.4"
          ],
          [
            "Gross Total → Diversity Adjusted (×0.635)",
            "—",
            "4,722.4 → 2,998.8 kWh/d"
          ]
        ]
      }
    ],
    "tools": [
      "EES",
      "Thermodynamics",
      "HVAC Load Auditing",
      "LaTeX",
      "PowerPoint"
    ],
    "files": [
      "IDEAL BRAYTON CYCLE POWER PLANT.EES",
      "ACTUAL BRAYTON CYCLE...EES",
      "Actual with regenrator.EES",
      "Thermodynamics Project Report.pdf (19 pages)",
      "Thermodynamics Project Presentation.pptx",
      "Thermo Project Report.docx"
    ],
    "images": [
      {
        "src": "assets/images/brayton-cycle/gemini-generated-image-yt30d1yt30d1yt30.webp",
        "caption": "Two-Stage Regenerative Brayton Cycle Schematic (States 1–10)",
        "category": "Schematics & P&ID"
      },
      {
        "src": "assets/images/brayton-cycle/capture.webp",
        "caption": "Thermodynamics Analysis Summary Snapshot",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/brayton-cycle/capture1.webp",
        "caption": "EES Parameter Excerpt",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/brayton-cycle/core-appliance-parameters.webp",
        "caption": "Core Commercial Appliance Ratings & Duty Parameters",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/brayton-cycle/detailed-daily-energy-consumption-2.webp",
        "caption": "Detailed Daily Energy Consumption — Zone 5 & Totals",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/brayton-cycle/detailed-daily-energy-consumption.webp",
        "caption": "Detailed Daily Energy Consumption — Zones 1–4 (kWh)",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/brayton-cycle/gemini-generated-image-rn18tnrn18tnrn18.webp",
        "caption": "Two-Stage Non-Regenerative Brayton Cycle Schematic",
        "category": "Schematics & P&ID"
      },
      {
        "src": "assets/images/brayton-cycle/power-distribution.webp",
        "caption": "Hand-Drawn Power Distribution Schematic — Shopping Mall Load",
        "category": "Schematics & P&ID"
      },
      {
        "src": "assets/images/brayton-cycle/realestic-appliance-usage.webp",
        "caption": "Diversity-Adjusted Daily Load & PKR Electricity Cost Table",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/brayton-cycle/schematic-for-actual-case.webp",
        "caption": "EES Solved Diagram — Actual Cycle without Regenerator (29.58%)",
        "category": "Schematics & P&ID"
      },
      {
        "src": "assets/images/brayton-cycle/schematic-for-ideal-case.webp",
        "caption": "EES Solved Diagram — Ideal Two-Stage Brayton Cycle (42.84%)",
        "category": "Schematics & P&ID"
      },
      {
        "src": "assets/images/brayton-cycle/screenshot-777.webp",
        "caption": "EES Solved Diagram Window — Actual Cycle with Regenerator (44.9%)",
        "category": "Schematics & P&ID"
      },
      {
        "src": "assets/images/brayton-cycle/t-s-actual-brayton-with-reg.webp",
        "caption": "T–s Diagram — Actual Two-Stage Brayton with Regeneration",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/brayton-cycle/t-s-graph-actual-brayton-cycle-non-reg.webp",
        "caption": "T–s Diagram — Actual Two-Stage Brayton (No Regenerator)",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/brayton-cycle/t-s-graph-ideal-brayton-cycle.webp",
        "caption": "T–s Diagram — Ideal Two-Stage Brayton Cycle",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/brayton-cycle/dload.webp",
        "caption": "Alternative Two-Stage Cycle Schematic Render",
        "category": "Schematics & P&ID"
      },
      {
        "src": "assets/images/brayton-cycle/formula.webp",
        "caption": "Cycle Efficiency & Back-Work Ratio Formula Sheet",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/brayton-cycle/results-for-actual-brayton-with-regenerator.webp",
        "caption": "EES Solution Table — Actual Cycle with Regenerator",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/brayton-cycle/results-for-actual-brayton-without-regeneration.webp",
        "caption": "EES Solution Table — Actual Cycle without Regeneration",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/brayton-cycle/results-for-ideal-brayton-cycle-without-regeneration.webp",
        "caption": "EES Solution Table — Ideal Cycle Results",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/brayton-cycle/w-net.webp",
        "caption": "Net Specific Work Derivation Snapshot",
        "category": "Plots & Analysis"
      }
    ]
  },
  {
    "id": "mom-storm-surge",
    "code": "PROJ-08",
    "title": "ME-212 Static Sector-Gate Storm Surge Barrier",
    "subtitle": "Head of System Engineering (Sheikh Consultants) · Balsa K-Truss & Buckling Design",
    "discipline": "Structures & FEA",
    "year": "2025",
    "role": "Head of System Engineering",
    "institution": "NUST SMME · ME-212 Mechanics of Materials",
    "team": "Sheikh Consultants (3 Members)",
    "highlight": "FOS = 5.38 @ 50 N · 285 g Prototype · 269 N Crit Load",
    "cover": "assets/images/mom-storm-surge/isometric-view.webp",
    "coverFit": "cover",
    "summary": "Scaled static sector-gate storm surge barrier modeled on the Maeslantkering (Netherlands), comparing Pratt, Howe, and Warren trusses before selecting a 600 mm radial balsa K-truss verified via SolidWorks CAD, MathCAD Euler buckling, Rankine theory, and Mohr's circle stress transformation.",
    "overview": "Designed under a 50 N static horizontal surge load applied at a hydrostatic height of h/3 = 66.7 mm on a 600 × 200 mm curved gate. Iterative evaluation of Pratt, Howe, Warren, and K-truss architectures identified the K-truss as optimal—cutting max compression to 53.3 N, halving effective buckling lengths, and holding physical prototype mass to 285 g.",
    "metrics": [
      {
        "value": "600 × 200 mm",
        "label": "Gate Span × Height (R = 500 mm)"
      },
      {
        "value": "285 g",
        "label": "Prototype Mass (vs. 220 g Target)"
      },
      {
        "value": "5.38",
        "label": "Min Euler Buckling FOS (@ 50 N)"
      },
      {
        "value": "269 N",
        "label": "Predicted Critical Failure Load"
      },
      {
        "value": "53.3 N",
        "label": "Max Member Compression (K-Truss)"
      },
      {
        "value": "89.3%",
        "label": "Est. Design Efficiency / Margin"
      }
    ],
    "methodology": [
      "Truss Architecture Trade Study: Modeled rough frames, Pratt, Howe, and Warren trusses in SolidWorks before converging on a 3D K-truss frame that divides long vertical/diagonal compression members to dramatically raise critical Euler buckling load.",
      "Member Stress & Buckling Analysis (MathCAD): Applied Method of Sections, Method of Joints, Euler critical buckling (with K = 1.0 pinned ends), and Rankine's interaction formula on basswood/balsa cross-sections (15×15 mm and 10×10 mm members), achieving FOS = 5.38 against the 50 N design load.",
      "Principal Stress Verification: Performed Mohr's circle transformation for combined axial + bending stress states at critical gusset joints.",
      "CAD Drawings & Simulation: Full SolidWorks parts, assemblies, 4-view orthographic renders, static structural solver studies (.CWR / .DF1 / .DF2), and physical fabrication documentation."
    ],
    "equations": [
      {
        "name": "Hydrostatic Load Application Height",
        "formula": "P = 50 N  applied at  y = h/3 = 200/3 ≈ 66.7 mm"
      },
      {
        "name": "Euler Critical Buckling Load",
        "formula": "P_cr = π² E I / (K L)²   →   FOS = P_cr / P_member = 5.38"
      },
      {
        "name": "Predicted Gate Failure Load",
        "formula": "P_fail = 5.38 × 50 N = 269 N"
      }
    ],
    "tables": [
      {
        "title": "ME-212 Storm Surge Barrier Structural Summary",
        "headers": [
          "Parameter",
          "Design Target / Value",
          "Notes"
        ],
        "rows": [
          [
            "Reference Structure",
            "Maeslantkering (Netherlands)",
            "Sector-gate concept"
          ],
          [
            "Geometry (L × H × R)",
            "600 × 200 mm, R = 500 mm",
            "Curved barrier face"
          ],
          [
            "Selected Truss",
            "K-Truss (vs. Pratt / Howe / Warren)",
            "Halved buckling length"
          ],
          [
            "Max Member Compression",
            "53.3 N",
            "Under 50 N static load"
          ],
          [
            "Prototype Mass",
            "285 g",
            "220 g target (adhesives/gussets)"
          ],
          [
            "Predicted Buckling Load",
            "269 N (FOS = 5.38)",
            "MathCAD verified"
          ]
        ]
      }
    ],
    "tools": [
      "SolidWorks",
      "SolidWorks Simulation",
      "MathCAD",
      "Structural Mechanics",
      "Mohr's Circle"
    ],
    "files": [
      "MoM_Project.pdf",
      "Analysis.pdf",
      "6× .SLDPRT (Pratt/Howe/Warren/Final)",
      "5× .SLDDRW",
      "Structural Results (.CWR/.DF1/.DF2)",
      "MathCAD .mcdx",
      "PerformanceLog.txt"
    ],
    "images": [
      {
        "src": "assets/images/mom-storm-surge/isometric-view.webp",
        "caption": "SolidWorks Isometric Render — K-Truss Storm Surge Barrier",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/mom-storm-surge/drawing-with-pratt-sheet.webp",
        "caption": "Pratt Truss Candidate — CAD Drawing Iteration",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/mom-storm-surge/drawing-with-pratt.png",
        "caption": "Pratt Truss Candidate — Dimensioned Profile",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/mom-storm-surge/final-design.webp",
        "caption": "Final Design SolidWorks Layout Snapshot",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/mom-storm-surge/final-frame.webp",
        "caption": "Final Truss Frame Structural Iteration",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/mom-storm-surge/front-view.webp",
        "caption": "Front Orthographic View — Curved Sector Gate & Truss",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/mom-storm-surge/side-view.webp",
        "caption": "Side Orthographic View — Tapered K-Truss Depth",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/mom-storm-surge/top-view.webp",
        "caption": "Top Orthographic View — Radial Barrier Span",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/mom-storm-surge/drawing-with-warren.webp",
        "caption": "Warren Truss Candidate — CAD Drawing Iteration",
        "category": "CAD & Drawings"
      }
    ]
  },
  {
    "id": "md-p5-bolted-bracket",
    "code": "PROJ-09",
    "title": "ME-307 P-5: Eccentrically Loaded Bolted Bracket",
    "subtitle": "Bearing-Type vs. Slip-Critical Joints · EN 1993-1-8, RCSC & Sensitivity Study",
    "discipline": "Machine Design",
    "year": "2026",
    "role": "Machine Design Analysis, CAD & Decision Study",
    "institution": "NUST SMME · ME-307 Machine Design-I (Fall 2026)",
    "team": "ME-307 Group Design Evaluation",
    "highlight": "Config C: 3.68 / 5.00 · n_EC3 = 1.34 · P = 36 kN (R = 0)",
    "cover": "assets/images/md-project/selected-model-cad.webp",
    "coverFit": "contain",
    "summary": "Comparative design evaluation of three bolted-joint configurations for an S275 structural steel cantilever bracket (15 mm plate on 20 mm flange) carrying a repeated 36 kN pulsating load (R = 0) at 350 mm eccentricity (M = 12.60 kN·m). Grounded in Shigley, Khurmi & Gupta, EN 1993-1-8, RCSC, and documented bolt fatigue failure case studies.",
    "overview": "Evaluates Config A (4×M20 Class 8.8 bearing), Config B (6×M16 Class 8.8 bearing), and Config C (4×M20 Class 10.9 slip-critical). Shows why minimum plate height (160 mm) nearly yields in net-section bending (250.9 MPa, n = 1.10 → requires h ≥ 200 mm) and establishes exact friction (μ) and torque-scatter thresholds where Config C flips to Config B.",
    "metrics": [
      {
        "value": "36 kN",
        "label": "Repeated Load (R = 0, e = 350 mm)"
      },
      {
        "value": "12.60 kN·m",
        "label": "Eccentric Moment (M = P·e)"
      },
      {
        "value": "51.31 kN",
        "label": "Max Bolt Shear (A & C; B: 32.85 kN)"
      },
      {
        "value": "3.68 / 5.00",
        "label": "Config C Weighted Score (#1)"
      },
      {
        "value": "μ ≥ 0.374",
        "label": "EN 1993-1-8 Slip Break-Even"
      },
      {
        "value": "h ≥ 200 mm",
        "label": "Min Safe Bracket Height (n = 2.12)"
      }
    ],
    "methodology": [
      "Elastic Vector Superposition (Shigley Sec. 8-12): Separated primary direct shear (F' = P/n) and secondary rotational shear (F'' = Mr/Σr²). Critical right-hand bolts carry 51.31 kN (A & C) vs. 32.85 kN (B).",
      "Static Checks & Bearing Stress: Both A & B achieve identical Distortion-Energy bolt shear safety factors (n_DE = 2.33 shank, 1.67 root), while B reduces S275 bracket bearing stress by 20% (136.89 MPa vs. 171.03 MPa).",
      "Slip-Critical Design & EN 1993-1-8 Cross-Check: Class 10.9 proof load Fp = 203.35 kN, preload Fi = 152.51 kN (0.75 Fp, T = 610 N·m at K = 0.20) to 183.01 kN (0.90 Fp); paired with Class A blast-cleaned surface (μ = 0.50), yields n_EC3 = 1.34 (ULS γM3 = 1.25) and n_Shigley = 1.49, plus n_DE = 3.32 post-slip backup.",
      "Failure Case Study Grounding: Referenced CTL Engineering overhead-crane bolt fatigue fractography and Zhou et al. railway truss bridge bolt failures to justify weighting repeated-load performance highest (30%).",
      "Sensitivity & Flip Conditions: Unlubricated −2σ (−30%) preload scatter drops Fi to 106.76 kN (requiring μ ≥ 0.481); if μ ≤ 0.30 (Class C mill scale) or fatigue weight drops below 11.1%, recommendation flips to Config B."
    ],
    "equations": [
      {
        "name": "Resultant Bolt Shear Force",
        "formula": "F_i = √(F'² + F_i''² + 2 F' F_i'' cos θ_i)   (F' = P/n,  F_i'' = M r_i / Σr²)"
      },
      {
        "name": "EN 1993-1-8 Design Slip Resistance",
        "formula": "F_{s,Rd} = k_s · n · μ · F_{p,C} / γ_{M3} = 68.60 kN  (Class A, μ = 0.50)"
      },
      {
        "name": "Tightening Torque Formula",
        "formula": "T = K · F_i · d = 0.20 × 152.5 kN × 0.020 m = 610 N·m"
      }
    ],
    "tables": [
      {
        "title": "Side-by-Side Comparison: Config A vs. B vs. C (Identical Criteria)",
        "headers": [
          "Criterion",
          "A: 4×M20 8.8 Bearing",
          "B: 6×M16 8.8 Bearing",
          "C: 4×M20 10.9 Slip-Crit."
        ],
        "rows": [
          [
            "Max Bolt Shear (kN)",
            "51.31",
            "32.85",
            "51.31 (via friction)"
          ],
          [
            "Shear FoS (DE) Shank / Root",
            "2.33 / 1.67",
            "2.33 / 1.67",
            "3.32 / 2.38 (backup)"
          ],
          [
            "Bracket Bearing Stress / FoS",
            "171.03 MPa (1.61)",
            "136.89 MPa (2.01)",
            "0 until slip (1.61 backup)"
          ],
          [
            "Slip Resistance (μ = 0.50)",
            "None",
            "None",
            "76.26 kN (EC3: 68.60 kN)"
          ],
          [
            "Net-Section Stress (rec. h)",
            "129.8 MPa (n=2.12)",
            "140.0 MPa (n=1.96)",
            "129.8 MPa (n=2.12)"
          ],
          [
            "Weighted Decision Score",
            "3.18 / 5.00 (#3)",
            "3.25 / 5.00 (#2)",
            "3.68 / 5.00 (#1)"
          ]
        ]
      },
      {
        "title": "EN 1993-1-8 Surface Slip-Class Check (γM3 = 1.25 Fatigue)",
        "headers": [
          "Surface Class",
          "μ",
          "F_s,Rd (kN)",
          "n vs. 51.31 kN",
          "Outcome"
        ],
        "rows": [
          [
            "Class A / RCSC B (Blasted)",
            "0.50",
            "68.60",
            "1.34",
            "PASS"
          ],
          [
            "Class B (Zn-Silicate Paint)",
            "0.40",
            "54.88",
            "1.07",
            "Marginal"
          ],
          [
            "Class C / RCSC A (Mill Scale)",
            "0.30",
            "41.16",
            "0.80",
            "Slips"
          ],
          [
            "Class D (Untreated)",
            "0.20",
            "27.44",
            "0.53",
            "Slips"
          ]
        ]
      }
    ],
    "tools": [
      "Shigley Ch. 8",
      "Khurmi & Gupta",
      "EN 1993-1-8",
      "RCSC",
      "SolidWorks",
      "MATLAB Plots"
    ],
    "files": [
      "Selected Model CAD.JPG",
      "Bracket Part.SLDPRT",
      "9× P-5 analysis & CAD figures",
      "P5_README_final.md"
    ],
    "images": [
      {
        "src": "assets/images/md-project/selected-model-cad.webp",
        "caption": "Selected Cantilever Bracket SolidWorks CAD Model (4×M20 Pattern)",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/md-project/config-c-slip-resistance-preload-scatter-sensitivity.webp",
        "caption": "Config C Slip Resistance & Preload-Scatter Sensitivity (μ vs. Fi)",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/md-project/decision-matrix-cost-weight-sensitivity.webp",
        "caption": "Decision Matrix Cost-Weight Sensitivity Plot",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/md-project/decision-matrix-weight-sensitivity.webp",
        "caption": "Decision Matrix Fatigue-Weight Sensitivity (16.0% / 11.1% Thresholds)",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/md-project/decision-matrix.webp",
        "caption": "Weighted Decision Matrix — Config C Ranks 1st (3.68 / 5.00)",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/md-project/repeated-pulstaing-load-history.webp",
        "caption": "Repeated Zero-to-Max Pulsating Load History (P = 36 kN, R = 0)",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/md-project/sfcomparison.webp",
        "caption": "Safety Factor Comparison Across Configurations A, B & C",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/md-project/servicestresscomparison.webp",
        "caption": "Service Stress Comparison vs. S275 Yield (275 MPa)",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/md-project/internet1.webp",
        "caption": "Industrial Eccentrically Loaded Bolted Bracket Reference",
        "category": "CAD & Drawings"
      }
    ]
  },
  {
    "id": "md-p3-lighting-pole",
    "code": "PROJ-10",
    "title": "ME-307 P-3: Lighting Pole Base Joint Wind Fatigue",
    "subtitle": "Infinite-Life (>10⁸ Cycles) Weld Configuration Evaluation & Gusset Paradox",
    "discipline": "Machine Design",
    "year": "2026",
    "role": "Weld Fatigue Analysis & Decision Evaluation",
    "institution": "NUST SMME · ME-307 Machine Design-I (Fall 2026)",
    "team": "ME-307 Group Design Evaluation",
    "highlight": "Config B Recommended · Gussets Hit 65–66 MPa (Kfs=2.7)",
    "cover": "assets/images/md-project/selected-p3.webp",
    "coverFit": "cover",
    "summary": "High-cycle wind fatigue evaluation (>10⁸ vortex-shedding cycles) for a 9 m tubular steel lighting pole (168.3 mm OD × 6 mm wall) bolted to a 25 mm base plate under M = 4 ± 3 kN·m. Proves why adding four triangular stiffener gussets (Config C) degrades fatigue life compared to flush full-penetration groove welds (Config B).",
    "overview": "Engineers often assume adding triangular gussets automatically strengthens a pole base. Using Shigley Ch. 9 and Khurmi & Gupta Ch. 10 weld-throat mechanics and fatigue stress-concentration factors (Kfs), this study quantifies the exact hotspot shift: parallel gusset weld terminations amplify stress by Kfs = 2.7, creating 65–66 MPa peak alternating stress—more than double Config A (26.48 MPa) or Config B (25.03–30.03 MPa).",
    "metrics": [
      {
        "value": "> 10⁸",
        "label": "Target Wind Fatigue Cycles"
      },
      {
        "value": "4 ± 3 kN·m",
        "label": "Bending Load (R = 1/7)"
      },
      {
        "value": "119,869 mm³",
        "label": "Pole Section Modulus (Z)"
      },
      {
        "value": "Kfs = 2.7",
        "label": "Gusset Tip Concentration (C)"
      },
      {
        "value": "65–66 MPa",
        "label": "Config C Peak Alt. Stress"
      },
      {
        "value": "25.03 MPa",
        "label": "Config B Flush Ground Alt. Stress"
      }
    ],
    "methodology": [
      "Section Properties & Nominal Stress: Computed tubular pole A = 3,059.3 mm², I = 1.009×10⁷ mm⁴, Z = 119,869 mm³, giving σm = 33.37 MPa, σa = 25.03 MPa, and σmax = 58.40 MPa in the 6 mm wall.",
      "Config A — Double Socket Fillets (h = 6 mm): Combined Iu = π(ro³ + ri³) = 3.371×10⁶ mm³, nominal τmax = 41.19 MPa (τa = 17.65 MPa). With Kfs = 1.5, peak alternating stress is 26.48 MPa; upgrading to h = 8 mm cuts τa to 13.24 MPa.",
      "Config B — Full-Penetration Groove Weld + Backing Ring: Full 6 mm wall load path with Kfs = 1.2 reinforced (30.03 MPa) or 1.0 ground flush (25.03 MPa); ultrasonic testing (UT) inspectable if backing ring root is properly fused.",
      "Config C — Socket + 4 Triangular Gussets: Abrupt longitudinal weld ends occur at height where M is still ~97% of base moment. Applying Kfs = 2.7 creates ~65–66 MPa alternating stress in the thin pole shell HAZ, plus crowded weld toes blocking NDT.",
      "Weighted Matrix & Recommendation: Weighted 40% high-cycle fatigue, 20% NDT inspectability, 15% static margin, 15% cost, 10% durability. Recommended Config B (ground flush + 100% UT + preheat), with 8 mm Config A as fallback if UT is unavailable."
    ],
    "equations": [
      {
        "name": "Circular Double Fillet Moment of Inertia",
        "formula": "I = 0.707 · h · π (ro³ + ri³) = 1.430 × 10⁷ mm⁴   (h = 6 mm)"
      },
      {
        "name": "Khurmi & Gupta / Shigley Equivalence",
        "formula": "σ_b,max = 5.66 M / (π s d²) ≡ M r / (0.707 π h r³)"
      },
      {
        "name": "Peak Amplified Alternating Stress",
        "formula": "σ_a,local = Kfs · σ_a   (B: 25–30 | A: 26.5 | C: 65–66 MPa)"
      }
    ],
    "tables": [
      {
        "title": "Side-by-Side Comparison of Lighting Pole Base Weld Configurations",
        "headers": [
          "Criterion",
          "Config A (Socket 6 mm)",
          "Config B (Full-Pen Groove)",
          "Config C (Socket + 4 Gussets)"
        ],
        "rows": [
          [
            "Nominal Max Stress",
            "41.19 MPa (shear)",
            "58.40 MPa (normal)",
            "< 41.2 base; ~24 alt. at tip"
          ],
          [
            "Governing Kfs",
            "1.5 (transverse toe)",
            "1.2 (1.0 ground flush)",
            "2.7 (parallel weld end)"
          ],
          [
            "Peak Alt. Stress Kfs·σa",
            "26.48 MPa",
            "30.03 MPa (25.03 flush)",
            "≈ 65–66 MPa (HOTSPOT)"
          ],
          [
            "Infinite-Life Fatigue (>10⁸)",
            "Moderate–Good",
            "Good–High (Recommended)",
            "POOR (crack starter)"
          ],
          [
            "NDT Inspectability",
            "Moderate (blind inside)",
            "UT-inspectable",
            "Poor (crowded toes)"
          ]
        ]
      }
    ],
    "tools": [
      "Shigley Ch. 9",
      "Khurmi & Gupta Ch. 10",
      "AASHTO Fatigue",
      "SolidWorks",
      "MATLAB Plots"
    ],
    "files": [
      "Selected P3.JPG",
      "12× P-3 weld schematics & sensitivity charts",
      "P3_README.md"
    ],
    "images": [
      {
        "src": "assets/images/md-project/selected-p3.webp",
        "caption": "Selected Pole-to-Base-Plate SolidWorks CAD Concept",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/md-project/config-a-socket-joint-in-out-fillets.webp",
        "caption": "Config A — Socket Joint with Inside & Outside Fillet Welds",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/md-project/config-a.webp",
        "caption": "Config A — Geometric & Weld Cross-Section Schematic",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/md-project/config-b-full-pen-groove-backing-ring.webp",
        "caption": "Config B — Full-Penetration Groove Weld with Backing Ring",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/md-project/config-b.webp",
        "caption": "Config B — Groove Weld Cross-Section Schematic",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/md-project/config-c-gusset-tip-sensitivity.webp",
        "caption": "Config C — Gusset Height & Tip Kfs Sensitivity Analysis",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/md-project/config-c-socket-and-4-triangular-gussets.webp",
        "caption": "Config C — Socket Joint with 4 Triangular Stiffener Gussets",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/md-project/config-c.webp",
        "caption": "Config C — Gusseted Joint Schematic & Stress Hotspot",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/md-project/infinte-life-fatigue-safety-factors.webp",
        "caption": "Infinite-Life Fatigue Safety Factors Comparison (>10⁸ Cycles)",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/md-project/local-peak-alternating-stress.webp",
        "caption": "Local Peak Alternating Stress (Kfs · σa) — A vs. B vs. C",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/md-project/weighted-decision-matrix-p3.webp",
        "caption": "ME-307 P-3 Weighted Decision Matrix Results",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/md-project/fluctuating-wind-bending-history.webp",
        "caption": "Fluctuating Wind Bending Moment History (M = 4 ± 3 kN·m, R = 1/7)",
        "category": "Plots & Analysis"
      }
    ]
  },
  {
    "id": "fluid-mech-rainwater",
    "code": "PROJ-11",
    "title": "Modular Rainwater Harvesting & Flood Gate System",
    "subtitle": "SolidWorks CAD, Hydrostatic Gate Analysis & Bernoulli Free-Jet MATLAB Study",
    "discipline": "Thermal & Fluids",
    "year": "2025",
    "role": "Individual Design, CAD & MATLAB Analysis",
    "institution": "NUST SMME · Dr. Zaib Ali · November 16, 2025",
    "team": "Individual Project",
    "highlight": "3.94 kN Max Gate Force · 33–53 mm Orifice Sweep",
    "cover": "assets/images/fluid-mech-rainwater/modular-design.webp",
    "coverFit": "contain",
    "summary": "Modular rainwater basin featuring a top-hinged flood gate to prevent overflow and a side orifice free-jet outlet aimed at crop irrigation. Combines SolidWorks 3D assembly & A3 projection drawings with MATLAB hydrostatic force analysis and a 33–53 mm orifice sweep proving jet range independence from diameter.",
    "overview": "Addresses heavy monsoon overflow in Pakistan's irrigation infrastructure with two operating regimes: partial head (h = 0.70 m, zero gate force, controlled jet discharge) and full head (h = 1.50 m, 3,940.6 N hydrostatic force pushing the top-hinged aluminum-alloy gate open). Critically documents why a plain orifice at fixed 1.5 m head cannot reach the 4.3 m horizontal target (max ~0.68 m) and proposes a converging nozzle / raised elevation optimization.",
    "metrics": [
      {
        "value": "1.50 m",
        "label": "Full Basin Head (0.55 × 0.55 m)"
      },
      {
        "value": "3.94 kN",
        "label": "Full-Head Force on Flood Gate"
      },
      {
        "value": "2.96 m/s",
        "label": "Peak Jet Velocity (Full Head)"
      },
      {
        "value": "0.68 m",
        "label": "Max Plain-Orifice Ground Range"
      },
      {
        "value": "33–53 mm",
        "label": "Orifice Diameter Sweep"
      },
      {
        "value": "4.30 m",
        "label": "Target Range (Needs Nozzle)"
      }
    ],
    "methodology": [
      "Hydrostatic Force Analysis: Evaluated submerged gate area (A_sub = 0.350 m² at h = 1.50 m, h̄ = 1.150 m) giving F = 3,940.6 N and center of pressure at 1.186 m depth, vs. 0 N at partial head h = 0.70 m (below gate top).",
      "Bernoulli Free-Jet & Projectile Model: Coupled Torricelli exit speed V = √(2gh) with parabolic trajectory equations, verifying numerically that orifice diameter (33–53 mm) alters flow rate Q = Av but leaves horizontal range invariant (~0.681 m full head, ~0.406 m partial head).",
      "CAD & Material Selection: Built 3-part SolidWorks assembly (cross-linked polyethylene basin for corrosion resistance, mild-steel / aluminum-alloy flood gate, single-DOF hinge) with third-angle A3 engineering drawing.",
      "Design Critique & Improvement: Proposed adding a converging velocity nozzle or raising orifice elevation from 0.26 m to ~0.50 m to bridge the gap toward the 4.3 m target."
    ],
    "equations": [
      {
        "name": "Hydrostatic Force on Gate",
        "formula": "F = ρ · g · A_sub · h̄ = 3,940.6 N  (h = 1.50 m)"
      },
      {
        "name": "Torricelli Free-Jet Velocity",
        "formula": "V = √(2 g h) = 2.9595 m/s (Full)  |  1.7629 m/s (Partial)"
      },
      {
        "name": "Projectile Trajectory",
        "formula": "y(x) = x tan θ − g x² / (2 V² cos²θ)"
      }
    ],
    "tables": [
      {
        "title": "MATLAB Operating Case Comparison",
        "headers": [
          "Case",
          "Water Level h",
          "Gate Force",
          "Jet Velocity",
          "Range to Ground"
        ],
        "rows": [
          [
            "Full Head (Worst Case)",
            "1.50 m",
            "3,940.6 N (3.94 kN)",
            "2.960 m/s",
            "0.681 m"
          ],
          [
            "Partial Head",
            "0.70 m",
            "0.0 N (below gate)",
            "1.763 m/s",
            "0.406 m"
          ]
        ]
      }
    ],
    "tools": [
      "SolidWorks",
      "MATLAB",
      "Fluid Statics",
      "Bernoulli / Free Jets",
      "LaTeX"
    ],
    "files": [
      "Modular Design Of Harvesting System.pdf (13 pages)",
      "FM_Assignment Final.pdf",
      "sanan_orifice_results.csv",
      "4× .SLDPRT",
      "2× .SLDDRW",
      "SolidWorks Flow Sim data"
    ],
    "images": [
      {
        "src": "assets/images/fluid-mech-rainwater/modular-design.webp",
        "caption": "SolidWorks A3 Drawing — Modular Basin & Gate Assembly",
        "category": "CAD & Drawings"
      },
      {
        "src": "assets/images/fluid-mech-rainwater/capture.webp",
        "caption": "MATLAB Solver Command Output — Hydrostatic Summary",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/fluid-mech-rainwater/heads.webp",
        "caption": "Hand-Sketched EGL & HGL Diagrams (Partial vs. Full Head)",
        "category": "Schematics & P&ID"
      },
      {
        "src": "assets/images/fluid-mech-rainwater/hydrostatic-force-on-flood-gate-vs-basin-water-level-1.webp",
        "caption": "Hydrostatic Force on Flood Gate — Annotated Plot",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/fluid-mech-rainwater/hydrostatic-force-on-flood-gate-vs-basin-water-level.webp",
        "caption": "Hydrostatic Force on Flood Gate vs. Water Level (h ≤ 1.5 m)",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/fluid-mech-rainwater/landing-height-at-x-4-3-vs-orfice-dia.webp",
        "caption": "Jet Landing Height at x = 4.30 m vs. Orifice Diameter",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/fluid-mech-rainwater/table.png",
        "caption": "MATLAB Sweep Results Table — Orifice Diameters 33–53 mm",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/fluid-mech-rainwater/theoretical-horizontal-range-to-ground-vs-orfice-dia.webp",
        "caption": "Horizontal Range to Ground vs. Orifice Diameter (33–53 mm)",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/fluid-mech-rainwater/vertical-position-vs-horizontal-distance.webp",
        "caption": "Free Jet Trajectory — Vertical Position vs. Range (d = 43 mm)",
        "category": "Plots & Analysis"
      },
      {
        "src": "assets/images/fluid-mech-rainwater/p1.png",
        "caption": "System Parameter Snapshot",
        "category": "Plots & Analysis"
      }
    ]
  },
  {
    "id": "bicycle-crank-fea",
    "code": "PROJ-12",
    "title": "Bicycle Crank Arm CAD & Multi-Material FEA",
    "subtitle": "SolidWorks 3D Modeling & 3 Iterative ANSYS Workbench Structural Studies",
    "discipline": "Structures & FEA",
    "year": "2025",
    "role": "CAD Modeling & Structural FEA",
    "institution": "NUST SMME",
    "team": "Individual Study",
    "highlight": "3 ANSYS Iterations · AL 6061-T6 / Steel / 2024-T6",
    "cover": null,
    "blueprint": {
      "kind": "crank-arm",
      "label": "SOLIDWORKS + ANSYS WORKBENCH PACKAGE",
      "spec1": "MAT 1: AL 6061-T6",
      "spec2": "MAT 2: STRUCT. STEEL",
      "spec3": "MAT 3: AL 2024-T6"
    },
    "summary": "Parametric SolidWorks 3D bicycle crank arm evaluated across three iterative ANSYS Workbench static structural projects comparing Structural Steel, Aluminum 6061-T6, and wrought Aluminum 2024-T6 material definitions.",
    "overview": "This CAD/CAE repository tracks progressive finite-element setup refinement rather than static screenshots—containing the native SolidWorks part file alongside three complete ANSYS Workbench (.wbpj) databases, engineering MatML material XMLs, solver journals, and structural result files.",
    "metrics": [
      {
        "value": "3 Studies",
        "label": "Iterative ANSYS .wbpj Projects"
      },
      {
        "value": "AL 6061-T6",
        "label": "Iteration 1 Alloy"
      },
      {
        "value": "Struct. Steel",
        "label": "Iteration 2 Baseline"
      },
      {
        "value": "AL 2024-T6",
        "label": "Iteration 3 High-Strength Alloy"
      }
    ],
    "methodology": [
      "Parametric CAD Geometry: Modeled crank arm spindle eye, tapered beam body, weight-relief geometry, and pedal boss in SolidWorks (Bicycle Crank Arm.SLDPRT).",
      "Iterative Material Benchmarking: Extracted MatML material definitions directly from SYS.engd across all three ANSYS simulations to compare strength-to-weight response between AL 6061-T6, Structural Steel, and wrought AL 2024-T6.",
      "Reproducible Workbench Archives: Preserved session journals (.wbjn), engineering data XMLs, and solver logs inside organized dp0 directories."
    ],
    "equations": [],
    "tables": [
      {
        "title": "ANSYS Workbench Iteration Matrix (Verified from .engd Files)",
        "headers": [
          "Project File",
          "Assigned Material",
          "Artifacts Included"
        ],
        "rows": [
          [
            "Bicycle crank arm first simulation.wbpj",
            "AL 6061-T6 & Structural Steel",
            ".mechdb, .engd, .wbjn, .rst"
          ],
          [
            "Bicycle crank arm second simulation.wbpj",
            "Structural Steel",
            ".mechdb, .engd, .wbjn, .rst"
          ],
          [
            "Crank Arm Third Simulation.wbpj",
            "Wrought Aluminum 2024-T6",
            ".mechdb, .engd, .wbjn, .rst"
          ]
        ]
      }
    ],
    "tools": [
      "SolidWorks",
      "ANSYS Workbench",
      "ANSYS Mechanical",
      "MatML / XML"
    ],
    "files": [
      "Bicycle Crank Arm.SLDPRT",
      "Bicycle crank arm first simulation.wbpj",
      "Bicycle crank arm second simulation.wbpj",
      "Crank Arm Third Simulation.wbpj",
      "README.md"
    ],
    "images": []
  },
  {
    "id": "cfd-simulations-suite",
    "code": "PROJ-13",
    "title": "ANSYS CFD Suite, CalculiX & Numerical Root Solver",
    "subtitle": "CD Nozzle, Pipe Thermal & Entrance CFD, Thin-Walled Research + MATLAB Tool",
    "discipline": "Thermal & Fluids",
    "year": "2026",
    "role": "CFD Setup, Research Modeling & Solver Coding",
    "institution": "NUST SMME",
    "team": "Individual Repository",
    "highlight": "4 ANSYS Projects · CalculiX Suite · 604-Line MATLAB Solver",
    "cover": null,
    "blueprint": {
      "kind": "cfd-suite",
      "label": "ANSYS FLUENT / CCX / MATLAB SUITE",
      "spec1": "CD NOZZLE + PIPE CFD",
      "spec2": "THIN-WALLED AL PAPER",
      "spec3": "5-METHOD ROOT SOLVER"
    },
    "summary": "Consolidated CFD and numerical methods toolkit containing four ANSYS Workbench projects (Convergent-Divergent Nozzle, CFD Pipe Thermal, Pipe Entrance Flow, and Thin-Walled Structures Research Paper), the CalculiX 2.10 verification deck suite, laminar flow handouts, and a 604-line interactive MATLAB root-finding solver.",
    "overview": "Serves as a reusable simulation and numerical verification workspace combining commercial CAE workflows (ANSYS Fluent, DesignModeler, Mechanical) with open-source FEA benchmarks (CalculiX ccx_2.10_tests) and custom MATLAB scripting for Newton, Secant, Bisection, Fixed-Point, and False-Position algorithms.",
    "metrics": [
      {
        "value": "4 Projects",
        "label": "ANSYS Workbench (.wbpj)"
      },
      {
        "value": "5 Methods",
        "label": "Interactive Root-Finding Solver"
      },
      {
        "value": "604 Lines",
        "label": "NumericalSolver.m CLI Tool"
      },
      {
        "value": "700+ Files",
        "label": "CalculiX ccx_2.10 Test Decks"
      }
    ],
    "methodology": [
      "Compressible & Internal Pipe CFD: Configured CD nozzle compressible flow, thermal conjugate/pipe heat-transfer (CFD pipe thermal.wbpj), and hydrodynamic entrance-region flow (pipe entrance.wbpj) in ANSYS Workbench with journaled workflows.",
      "Thin-Walled Structures Study: Modeled a custom Aluminum Alloy Table 1 structural assembly inside Thin Walled Structures Research Paper.wbpj.",
      "Interactive MATLAB Solver (NumericalSolver.m): Parses arbitrary user equations f(x), uses central-difference numerical derivatives (h = 1e-7), outputs formatted iteration tables, flags convergence/divergence, and runs all 5 root-finding methods side-by-side."
    ],
    "equations": [
      {
        "name": "Numerical Derivative (Central Difference)",
        "formula": "f'(x) ≈ [f(x + h) − f(x − h)] / (2h),   h = 10⁻⁷"
      },
      {
        "name": "Newton's Iteration",
        "formula": "x_{n+1} = x_n − f(x_n) / f'(x_n)"
      }
    ],
    "tables": [
      {
        "title": "Repository Contents & Verified Modules",
        "headers": [
          "Module",
          "Platform",
          "Focus"
        ],
        "rows": [
          [
            "CD nozzle.wbpj",
            "ANSYS Fluent / WB",
            "Convergent-divergent nozzle CFD"
          ],
          [
            "CFD pipe thermal.wbpj",
            "ANSYS Fluent / WB",
            "Thermal fluid flow in pipes"
          ],
          [
            "pipe entrance.wbpj",
            "ANSYS Fluent / WB",
            "Laminar/developing pipe entrance flow"
          ],
          [
            "Thin Walled Structures Research Paper.wbpj",
            "ANSYS Mechanical",
            "Aluminum Alloy Table 1 structural model"
          ],
          [
            "NumericalSolver.m",
            "MATLAB (604 lines)",
            "Newton, Secant, Bisection, Fixed-Point, Regula Falsi"
          ],
          [
            "ccx_2.10_tests/",
            "CalculiX (ccx)",
            "Reference FEA .inp / .ref verification decks"
          ]
        ]
      }
    ],
    "tools": [
      "ANSYS Fluent",
      "ANSYS Mechanical",
      "DesignModeler",
      "CalculiX (ccx)",
      "MATLAB"
    ],
    "files": [
      "CD nozzle.wbpj",
      "CFD pipe thermal.wbpj",
      "pipe entrance.wbpj",
      "Thin Walled Structures Research Paper.wbpj",
      "NumericalSolver.m",
      "Handout_4.3_Laminar_*.pdf",
      "ccx_2.10_tests/"
    ],
    "images": []
  },
  {
    "id": "robotic-arm-cad",
    "code": "PROJ-14",
    "title": "Articulated Robotic Arm SolidWorks Assembly",
    "subtitle": "Multi-Part 3D Manipulator Mechanism, Links, Joints & End Effector",
    "discipline": "Marine & Robotics",
    "year": "2025",
    "role": "Mechanical CAD Designer",
    "institution": "NUST SMME",
    "team": "Individual CAD Package",
    "highlight": "7 Engineered Parts · Full Top-Level .SLDASM",
    "cover": null,
    "blueprint": {
      "kind": "robot-arm",
      "label": "SOLIDWORKS MULTI-PART ASSEMBLY",
      "spec1": "ASM: Assembly.SLDASM",
      "spec2": "7 STRUCTURAL PARTS",
      "spec3": "BASE · LINKS · GRIPPER"
    },
    "summary": "Complete multi-part SolidWorks CAD assembly of an articulated robotic arm manipulator comprising a rigid foundation base, dual structural arm links, motor mounting housing, actuation rod, joint connector, and end-effector hand mechanism.",
    "overview": "Built natively in SolidWorks as an articulated mechanical assembly with mated joints, enabling clearance inspection, motion study preparation, and downstream 3D printing or machining.",
    "metrics": [
      {
        "value": "1 .SLDASM",
        "label": "Top-Level Mated Assembly"
      },
      {
        "value": "7 .SLDPRT",
        "label": "Unique Mechanical Parts"
      },
      {
        "value": "2 Links",
        "label": "Primary Articulated Arm Links"
      },
      {
        "value": "End Effector",
        "label": "Arm_hand.SLDPRT Mechanism"
      }
    ],
    "methodology": [
      "Structured Part Breakdown: Base foundation, Link1 and Link2 arm segments, Linkmotor housing, motorrod actuation shaft, joint connector hardware, and Arm_hand end-effector.",
      "Top-Level Mating: Integrated all parts into Assembly.SLDASM to preserve relative degrees of freedom across base, shoulder, elbow, and wrist joints."
    ],
    "equations": [],
    "tables": [
      {
        "title": "SolidWorks Bill of Parts",
        "headers": [
          "Part File",
          "Mechanical Role"
        ],
        "rows": [
          [
            "Base.SLDPRT",
            "Stationary foundation / mounting base"
          ],
          [
            "Link1.SLDPRT / link2.SLDPRT",
            "Primary articulated structural links"
          ],
          [
            "Linkmotor.SLDPRT / motorrod.SLDPRT",
            "Actuator mount & transmission rod"
          ],
          [
            "connector.SLDPRT",
            "Articulating joint / pivot connector"
          ],
          [
            "Arm_hand.SLDPRT",
            "End-effector / manipulator hand"
          ],
          [
            "Assembly.SLDASM",
            "Top-level mated robotic arm assembly"
          ]
        ]
      }
    ],
    "tools": [
      "SolidWorks",
      "3D Assemblies",
      "Mechanism Design"
    ],
    "files": [
      "Assembly.SLDASM",
      "Base.SLDPRT",
      "Link1.SLDPRT",
      "link2.SLDPRT",
      "Linkmotor.SLDPRT",
      "motorrod.SLDPRT",
      "connector.SLDPRT",
      "Arm_hand.SLDPRT"
    ],
    "images": []
  },
  {
    "id": "team-95-chassis",
    "code": "PROJ-15",
    "title": "Team 95 Space-Frame Roll Cage Weldment",
    "subtitle": "Tubular Automotive Chassis CAD · SolidWorks Weldments Submission",
    "discipline": "Structures & FEA",
    "year": "2025",
    "role": "Chassis CAD & Weldments",
    "institution": "NUST SMME · Team 95",
    "team": "Team 95",
    "highlight": "2.76 MB Single-Model Weldment .SLDPRT",
    "cover": null,
    "blueprint": {
      "kind": "roll-cage",
      "label": "SOLIDWORKS WELDMENTS CHASSIS",
      "spec1": "TYPE: SPACE-FRAME",
      "spec2": "FILE: 2.76 MB .SLDPRT",
      "spec3": "SUBMITTED WELDMENT"
    },
    "summary": "Final tubular space-frame roll-cage chassis designed using SolidWorks Weldments for Team 95, consolidating triangulated structural members, cockpit protection hoops, and mounting interfaces into a single submission-ready CAD file.",
    "overview": "Captures the finalized 2.76 MB SolidWorks weldment part ready for FEA impact/torsional checks, cut-list generation, and tube-bending manufacturing drawings.",
    "metrics": [
      {
        "value": "2.76 MB",
        "label": "Weldment CAD File Size"
      },
      {
        "value": "SolidWorks",
        "label": "3D Sketch & Weldment Profile"
      },
      {
        "value": "Final Rev",
        "label": "Submission-Ready Geometry"
      }
    ],
    "methodology": [
      "3D Tubular Framing: Built interconnected roll hoops, diagonal bracing, and side-impact members using SolidWorks 3D sketching and Weldment structural member profiles for accurate miter/cope trimming."
    ],
    "equations": [],
    "tables": [],
    "tools": [
      "SolidWorks Weldments",
      "3D Sketching",
      "Chassis Design"
    ],
    "files": [
      "Roll Cage Final-FINAL-final to submit new weldment.SLDPRT (2.76 MB)",
      "README.md"
    ],
    "images": []
  },
  {
    "id": "i-beam-fea",
    "code": "PROJ-16",
    "title": "I-Beam Structural FEA Workspace",
    "subtitle": "STEP Geometry Exchange & ANSYS Workbench Structural Steel Analysis",
    "discipline": "Structures & FEA",
    "year": "2025",
    "role": "CAD Prep & Structural FEA",
    "institution": "NUST SMME",
    "team": "Individual Study",
    "highlight": "Neutral .STEP + ANSYS Structural Steel .wbpj",
    "cover": null,
    "blueprint": {
      "kind": "i-beam",
      "label": "STEP + ANSYS STRUCTURAL FEA",
      "spec1": "GEOM: I Beam FEA.STEP",
      "spec2": "MAT: STRUCT. STEEL",
      "spec3": "SOLVER: ANSYS MECH."
    },
    "summary": "Finite element analysis workspace pairing a neutral STEP I-beam structural profile with ANSYS Workbench Mechanical (Structural Steel), alongside a companion SolidWorks crank-arm geometry for comparative bending studies.",
    "overview": "Demonstrates neutral CAD-to-CAE geometry transfer (.STEP → ANSYS DesignModeler/Mechanical), material assignment from Engineering Data, solver setup, and design-point management.",
    "metrics": [
      {
        "value": "STEP",
        "label": "Neutral CAD Exchange Format"
      },
      {
        "value": "Struct. Steel",
        "label": "ANSYS Engineering Data"
      },
      {
        "value": ".rst / .out",
        "label": "Solver Result Archives"
      }
    ],
    "methodology": [
      "Geometry Exchange: Prepared I Beam FEA.STEP for platform-independent import into ANSYS Workbench.",
      "Structural Setup: Assigned Structural Steel properties inside Engineering Data (SYS.engd) and archived full solution caches (.rst, .out, .dsp, .err) for post-processing."
    ],
    "equations": [
      {
        "name": "Euler–Bernoulli Flexure Formula",
        "formula": "σ = M · y / I   (I-beam section bending verification)"
      }
    ],
    "tables": [],
    "tools": [
      "ANSYS Workbench",
      "SolidWorks",
      "STEP / CAD Exchange",
      "Structural Steel"
    ],
    "files": [
      "I Beam FEA.STEP",
      "I beam analysis not good.wbpj",
      "Bicycle Crank Arm.SLDPRT",
      "SYS.engd & solver outputs",
      "README.md"
    ],
    "images": []
  }
];
