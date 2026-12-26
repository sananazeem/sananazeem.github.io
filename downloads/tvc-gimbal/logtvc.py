#!/usr/bin/env python3
"""
log_tvc.py — Serial-to-Excel logger for the 1-DOF TVC Arduino Uno sketch.

Matches the 8-column CSV emitted at 115200 baud (PLOTTER_MODE 0):
    ms,sp_deg,ang_deg,omg_filt,I_deg,u_deg,srv_deg,esc_us

Features:
    - Saves the .xlsx workbook in the SAME folder as log_tvc.py by default
      and prints the full absolute path before and after saving.
    - Non-blocking serial reads (timeout=0.5s, never hangs on ser.readline()).
    - Safe shutdown: saves the Excel file on Ctrl+C / exit, and sends 'x'
      to cut ESC thrust to 1000 us if the motor is running (--no-cut skips).
    - Live command forwarding: type Arduino commands (r, x, p0.6, d0.4,
      i0.05, s10, m-1, t1750, z, c, l) and press Enter while logging.
    - Captures '#' status/boot lines on an Events sheet and flags double
      boot headers (possible 5 V brownout / reset).
    - Builds a styled Excel workbook with Raw_Data formulas, Summary KPIs,
      conditional formatting, and 2x2 XY scatter plots.

Install dependencies (once):
    pip install pyserial openpyxl

Quick usage:
    python log_tvc.py                        # Default COM4, 115200 baud, Ctrl+C to stop & save
    python log_tvc.py --port COM4            # Specify serial port
    python log_tvc.py --seconds 25           # Stop & save automatically after 25 s
    python log_tvc.py --samples 1000         # Stop & save after 1000 CSV rows
    python log_tvc.py --out pd_run1.xlsx     # Custom filename (saved beside script)
"""

from __future__ import annotations

import argparse
import datetime as dt
import queue
import sys
import threading
import time
from pathlib import Path
from typing import Any

# Warn clearly if a local file named "serial.py" shadows pyserial.
SCRIPT_DIR = Path(__file__).resolve().parent
if (SCRIPT_DIR / "serial.py").exists() or (Path.cwd() / "serial.py").exists():
    print(
        "[WARN] A file named 'serial.py' exists in your script or current folder. "
        "Rename it so it does not shadow the 'pyserial' library."
    )

try:
    import openpyxl
    from openpyxl.chart import Reference, ScatterChart, Series
    from openpyxl.formatting.rule import CellIsRule
    from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
    from openpyxl.utils import get_column_letter
except ImportError:
    sys.exit("Missing dependency: openpyxl. Install with:  pip install openpyxl")

# ===================== DEFAULTS (MATCH .INO SKETCH) =====================
DEFAULT_PORT = "COM4"
DEFAULT_BAUD = 115200
CSV_HEADER = [
    "ms",
    "sp_deg",
    "ang_deg",
    "omg_filt",
    "I_deg",
    "u_deg",
    "srv_deg",
    "esc_us",
]
U_SAT_DEG = 19.99    # Matches U_MAX_DEG = 20.0f
I_SAT_DEG = 5.99     # Matches updated I_MAX_DEG = 6.0f (change to 14.99 for old sketch)
MOTOR_ON_US = 1050   # ESC_ARM_US (1000) + 50 us margin

# Muted engineering palette (dark slate header, cool neutral stripes)
C_HEADER_BG = "1F2937"
C_SECTION_BG = "334155"
C_SUB_BG = "E2E8F0"
C_ZEBRA = "F8FAFC"
C_WHITE = "FFFFFF"
C_BORDER = "CBD5E1"
C_TEXT = "0F172A"
C_MUTED = "475569"
C_OK_BG = "DCFCE7"
C_OK_FG = "166534"
C_WARN_BG = "FEF3C7"
C_WARN_FG = "92400E"
C_ALERT_BG = "FEE2E2"
C_ALERT_FG = "991B1B"

# Plot line colors (desaturated, distinguishable)
PLOT_BLUE = "1D4ED8"
PLOT_AMBER = "B45309"
PLOT_TEAL = "0F766E"
PLOT_SLATE = "475569"
PLOT_ROSE = "BE123C"


def _import_pyserial() -> tuple[Any, Any]:
    """Import pyserial with clear guidance if missing or shadowed."""
    try:
        import serial  # type: ignore
        import serial.tools.list_ports  # type: ignore
    except ImportError as exc:
        sys.exit(
            f"Could not import pyserial ({exc}).\n"
            "Install with:  pip install pyserial\n"
            "Also ensure no local file is named 'serial.py'."
        )
    if not hasattr(serial, "Serial"):
        origin = getattr(serial, "__file__", "unknown")
        sys.exit(
            f"Wrong 'serial' module loaded from: {origin}\n"
            "Rename any local 'serial.py' file and retry."
        )
    return serial, serial.tools.list_ports


def list_serial_ports(list_ports_mod: Any) -> list[str]:
    ports = list(list_ports_mod.comports())
    if not ports:
        return []
    lines = []
    for p in ports:
        desc = f" — {p.description}" if p.description else ""
        lines.append(f"  {p.device}{desc}")
    return lines


def parse_csv_row(line: str) -> list[int | float] | None:
    """Parse one 8-column TVC CSV line. Returns None if line is not valid data."""
    if not line or line.startswith("#") or line.startswith("ms,"):
        return None
    parts = [p.strip() for p in line.split(",")]
    if len(parts) != 8:
        return None
    try:
        return [
            int(float(parts[0])),   # ms
            float(parts[1]),        # sp_deg
            float(parts[2]),        # ang_deg
            float(parts[3]),        # omg_filt
            float(parts[4]),        # I_deg
            float(parts[5]),        # u_deg
            float(parts[6]),        # srv_deg
            int(float(parts[7])),   # esc_us
        ]
    except ValueError:
        return None


def resolve_output_path(out_arg: str | None) -> Path:
    """Resolve output workbook path; defaults to a timestamped file next to log_tvc.py."""
    if out_arg:
        p = Path(out_arg)
        if not p.suffix:
            p = p.with_suffix(".xlsx")
        if not p.is_absolute():
            p = SCRIPT_DIR / p
    else:
        stamp = dt.datetime.now().strftime("%Y%m%d_%H%M%S")
        p = SCRIPT_DIR / f"tvc_log_{stamp}.xlsx"
    p.parent.mkdir(parents=True, exist_ok=True)
    return p.resolve()


def _make_scatter_chart(
    title: str,
    y_title: str,
    ws_data: Any,
    x_col: int,
    y_specs: list[tuple[int, str, str]],
    last_row: int,
    width: float = 12.0,
    height: float = 8.2,
) -> ScatterChart:
    chart = ScatterChart()
    chart.title = title
    chart.style = 2
    chart.y_axis.title = y_title
    chart.x_axis.title = "Time (s)"
    chart.y_axis.majorGridlines = openpyxl.chart.axis.ChartLines()
    chart.x_axis.majorGridlines = openpyxl.chart.axis.ChartLines()
    chart.x_axis.number_format = "0.0"
    chart.legend.position = "b"
    chart.width = width
    chart.height = height

    x_vals = Reference(ws_data, min_col=x_col, min_row=2, max_row=last_row)
    for col_idx, name, hex_color in y_specs:
        y_vals = Reference(ws_data, min_col=col_idx, min_row=2, max_row=last_row)
        s = Series(y_vals, x_vals, title=name)
        s.graphicalProperties.line.solidFill = hex_color
        s.graphicalProperties.line.width = 20000  # ~1.57 pt
        s.marker.symbol = "none"
        s.smooth = False
        chart.series.append(s)
    return chart


def build_workbook(
    rows: list[list[int | float]],
    events: list[tuple[float, int, str]],
    meta: dict[str, Any],
) -> openpyxl.Workbook:
    """Create styled Excel workbook with Summary, Raw_Data, and Events sheets."""
    wb = openpyxl.Workbook()
    ws_sum = wb.active
    ws_sum.title = "Summary"
    ws_raw = wb.create_sheet("Raw_Data")
    ws_evt = wb.create_sheet("Events")

    thin = Side(border_style="thin", color=C_BORDER)
    border_all = Border(left=thin, right=thin, top=thin, bottom=thin)
    hdr_fill = PatternFill("solid", fgColor=C_HEADER_BG)
    sec_fill = PatternFill("solid", fgColor=C_SECTION_BG)
    sub_fill = PatternFill("solid", fgColor=C_SUB_BG)
    zebra_fill = PatternFill("solid", fgColor=C_ZEBRA)
    ok_fill = PatternFill("solid", fgColor=C_OK_BG)
    warn_fill = PatternFill("solid", fgColor=C_WARN_BG)
    alert_fill = PatternFill("solid", fgColor=C_ALERT_BG)

    hdr_font = Font(name="Calibri", size=10, bold=True, color=C_WHITE)
    title_font = Font(name="Calibri", size=15, bold=True, color=C_TEXT)
    sec_font = Font(name="Calibri", size=10, bold=True, color=C_WHITE)
    body_font = Font(name="Calibri", size=10, color=C_TEXT)
    bold_font = Font(name="Calibri", size=10, bold=True, color=C_TEXT)
    muted_font = Font(name="Calibri", size=9, italic=True, color=C_MUTED)

    # ------------------- RAW_DATA SHEET -------------------
    ws_raw.views.sheetView[0].showGridLines = True
    raw_headers = CSV_HEADER + [
        "t_s",
        "dt_ms",
        "err_deg",
        "abs_err_deg",
        "sat_flag",
    ]
    ws_raw.append(raw_headers)
    for col_idx in range(1, len(raw_headers) + 1):
        cell = ws_raw.cell(row=1, column=col_idx)
        cell.fill = hdr_fill
        cell.font = hdr_font
        cell.alignment = Alignment(horizontal="center", vertical="center")
        cell.border = border_all
    ws_raw.row_dimensions[1].height = 24

    for idx, r in enumerate(rows, start=2):
        # Raw 8 columns
        for col_idx, val in enumerate(r, start=1):
            c = ws_raw.cell(row=idx, column=col_idx, value=val)
            c.font = body_font
            c.border = border_all
            c.alignment = Alignment(horizontal="right", vertical="center")
            if idx % 2 == 1:
                c.fill = zebra_fill

        # Formula columns (I..M)
        c_t = ws_raw.cell(row=idx, column=9, value=f"=(A{idx}-$A$2)/1000")
        c_dt = ws_raw.cell(
            row=idx,
            column=10,
            value=None if idx == 2 else f"=A{idx}-A{idx-1}",
        )
        c_err = ws_raw.cell(row=idx, column=11, value=f"=B{idx}-C{idx}")
        c_abse = ws_raw.cell(row=idx, column=12, value=f"=ABS(K{idx})")
        c_sat = ws_raw.cell(
            row=idx,
            column=13,
            value=f'=IF(ABS(F{idx})>={U_SAT_DEG},"SAT","OK")',
        )

        for col_idx, cell in [(9, c_t), (10, c_dt), (11, c_err), (12, c_abse), (13, c_sat)]:
            cell.font = body_font
            cell.border = border_all
            cell.alignment = Alignment(
                horizontal="center" if col_idx == 13 else "right",
                vertical="center",
            )
            if idx % 2 == 1:
                cell.fill = zebra_fill

    # Number formats for Raw_Data
    last_row = len(rows) + 1
    if rows:
        num_formats = {
            1: "0",
            2: "0.00",
            3: "0.00",
            4: "0.00",
            5: "0.00",
            6: "0.00",
            7: "0.00",
            8: "0",
            9: "0.000",
            10: "0.0",
            11: "0.00",
            12: "0.00",
        }
        for col_idx, fmt in num_formats.items():
            for row_idx in range(2, last_row + 1):
                ws_raw.cell(row=row_idx, column=col_idx).number_format = fmt

        # Highlight saturated actuator rows
        sat_rng = f"M2:M{last_row}"
        ws_raw.conditional_formatting.add(
            sat_rng,
            CellIsRule(
                operator="equal",
                formula=['"SAT"'],
                fill=alert_fill,
                font=Font(name="Calibri", size=10, bold=True, color=C_ALERT_FG),
            ),
        )
        ws_raw.conditional_formatting.add(
            sat_rng,
            CellIsRule(
                operator="equal",
                formula=['"OK"'],
                fill=ok_fill,
                font=Font(name="Calibri", size=10, color=C_OK_FG),
            ),
        )

    raw_widths = [11, 10, 10, 11, 10, 10, 10, 9, 9, 9, 10, 11, 10]
    for col_idx, w in enumerate(raw_widths, start=1):
        ws_raw.column_dimensions[get_column_letter(col_idx)].width = w
    ws_raw.freeze_panes = "A2"
    ws_raw.auto_filter.ref = f"A1:M{max(last_row, 1)}"

    # ------------------- EVENTS SHEET -------------------
    ws_evt.views.sheetView[0].showGridLines = True
    evt_headers = ["elapsed_s", "after_sample", "message"]
    ws_evt.append(evt_headers)
    for col_idx in range(1, 4):
        cell = ws_evt.cell(row=1, column=col_idx)
        cell.fill = hdr_fill
        cell.font = hdr_font
        cell.alignment = Alignment(horizontal="center", vertical="center")
        cell.border = border_all
    ws_evt.row_dimensions[1].height = 24

    for row_idx, (el_s, sample_no, msg) in enumerate(events, start=2):
        c1 = ws_evt.cell(row=row_idx, column=1, value=round(el_s, 3))
        c2 = ws_evt.cell(row=row_idx, column=2, value=sample_no)
        c3 = ws_evt.cell(row=row_idx, column=3, value=msg)
        c1.number_format = "0.000"
        c2.number_format = "0"
        for c, align in [(c1, "right"), (c2, "center"), (c3, "left")]:
            c.font = body_font
            c.border = border_all
            c.alignment = Alignment(horizontal=align, vertical="center")
            if row_idx % 2 == 1:
                c.fill = zebra_fill
        if "WARN" in msg or "ERR" in msg or "MOTOR CUT" in msg:
            c3.fill = warn_fill if "WARN" in msg else alert_fill
            c3.font = Font(
                name="Calibri",
                size=10,
                bold=True,
                color=C_WARN_FG if "WARN" in msg else C_ALERT_FG,
            )

    ws_evt.column_dimensions["A"].width = 12
    ws_evt.column_dimensions["B"].width = 14
    ws_evt.column_dimensions["C"].width = 88
    ws_evt.freeze_panes = "A2"
    ws_evt.auto_filter.ref = f"A1:C{max(len(events) + 1, 1)}"

    # ------------------- SUMMARY SHEET -------------------
    ws_sum.views.sheetView[0].showGridLines = False
    ws_sum.merge_cells("A1:H1")
    t_cell = ws_sum["A1"]
    t_cell.value = "1-DOF TVC Rig — Telemetry & Control Summary"
    t_cell.font = title_font
    t_cell.alignment = Alignment(horizontal="left", vertical="center")
    ws_sum.row_dimensions[1].height = 28

    ws_sum.merge_cells("A2:H2")
    sub_cell = ws_sum["A2"]
    sub_cell.value = (
        f"Captured: {meta['captured_at']}   |   Port: {meta['port']} @ {meta['baud']} baud"
        f"   |   Stop reason: {meta['stop_reason']}"
    )
    sub_cell.font = muted_font
    ws_sum.row_dimensions[2].height = 18

    # Section A: Run Metadata & Health Check (A4:D10)
    ws_sum.merge_cells("A4:D4")
    s1 = ws_sum["A4"]
    s1.value = "RUN METADATA & HEALTH CHECK"
    s1.fill = sec_fill
    s1.font = sec_font
    s1.alignment = Alignment(horizontal="left", vertical="center")
    ws_sum.row_dimensions[4].height = 20

    boot_headers = sum(1 for _, _, m in events if "Hold rig VERTICAL" in m)
    n_samples = len(rows)
    if n_samples >= 2:
        dur_formula: Any = f"=Raw_Data!I{last_row}"
        hz_formula: Any = f"=IF(Raw_Data!I{last_row}>0,(COUNT(Raw_Data!A2:A{last_row})-1)/Raw_Data!I{last_row},0)"
        motor_on_formula: Any = f'=COUNTIF(Raw_Data!H2:H{last_row},">{MOTOR_ON_US}")'
    else:
        dur_formula = 0
        hz_formula = 0
        motor_on_formula = 0

    meta_rows = [
        ("Samples logged", n_samples, "0"),
        ("Logged duration (s)", dur_formula, "0.00"),
        ("Average loop rate (Hz)", hz_formula, "0.0"),
        (f"Motor-on samples (>{MOTOR_ON_US} us)", motor_on_formula, "0"),
        ("Event / '#' lines logged", len(events), "0"),
        ("Boot header count (brownout check)", boot_headers, "0"),
    ]
    for offset, (label, val, fmt) in enumerate(meta_rows, start=5):
        ws_sum.merge_cells(f"A{offset}:B{offset}")
        lc = ws_sum.cell(row=offset, column=1, value=label)
        lc.font = body_font
        lc.fill = sub_fill if offset % 2 == 1 else PatternFill("solid", fgColor=C_WHITE)
        lc.border = border_all
        ws_sum.cell(row=offset, column=2).border = border_all

        vc = ws_sum.cell(row=offset, column=3, value=val)
        vc.font = bold_font
        vc.number_format = fmt
        vc.alignment = Alignment(horizontal="right", vertical="center")
        vc.border = border_all

        note = ""
        if "brownout" in label:
            if boot_headers > 1:
                note = "RESET DETECTED"
                vc.fill = alert_fill
                vc.font = Font(name="Calibri", size=10, bold=True, color=C_ALERT_FG)
            elif boot_headers == 1:
                note = "Clean single boot"
                vc.fill = ok_fill
                vc.font = Font(name="Calibri", size=10, color=C_OK_FG)
            else:
                note = "Opened after boot"
        nc = ws_sum.cell(row=offset, column=4, value=note)
        nc.font = muted_font
        nc.alignment = Alignment(horizontal="left", vertical="center")
        nc.border = border_all

    # Section B: Saturation & Threshold Flags (F4:H10)
    ws_sum.merge_cells("F4:H4")
    s2 = ws_sum["F4"]
    s2.value = "SATURATION & THRESHOLD FLAGS"
    s2.fill = sec_fill
    s2.font = sec_font
    s2.alignment = Alignment(horizontal="left", vertical="center")

    if rows:
        sat_pct: Any = (
            f'=(COUNTIF(Raw_Data!F2:F{last_row},">={U_SAT_DEG}")'
            f'+COUNTIF(Raw_Data!F2:F{last_row},"<=-{U_SAT_DEG}"))'
            f"/COUNT(Raw_Data!F2:F{last_row})"
        )
        ipin_pct: Any = (
            f'=(COUNTIF(Raw_Data!E2:E{last_row},">={I_SAT_DEG}")'
            f'+COUNTIF(Raw_Data!E2:E{last_row},"<=-{I_SAT_DEG}"))'
            f"/COUNT(Raw_Data!E2:E{last_row})"
        )
        rms_err: Any = (
            f"=IF(COUNT(Raw_Data!K2:K{last_row})=0,0,"
            f"SQRT(SUMSQ(Raw_Data!K2:K{last_row})/COUNT(Raw_Data!K2:K{last_row})))"
        )
        max_abs_err: Any = f"=MAX(Raw_Data!L2:L{last_row})"
        u_sat_label = f"Actuator sat (|u| >= {U_SAT_DEG:.2f} deg)"
        i_pin_label = f"Integrator pin (|I| >= {I_SAT_DEG:.2f} deg)"
    else:
        sat_pct = 0
        ipin_pct = 0
        rms_err = 0
        max_abs_err = 0
        u_sat_label = "Actuator sat %"
        i_pin_label = "Integrator pin %"

    flag_rows = [
        (u_sat_label, sat_pct, "0.0%"),
        (i_pin_label, ipin_pct, "0.0%"),
        ("RMS tracking error (deg)", rms_err, "0.00"),
        ("Peak |error| (deg)", max_abs_err, "0.00"),
        ("U_SAT threshold (deg)", U_SAT_DEG, "0.00"),
        ("I_SAT threshold (deg)", I_SAT_DEG, "0.00"),
    ]
    for offset, (label, val, fmt) in enumerate(flag_rows, start=5):
        ws_sum.merge_cells(f"F{offset}:G{offset}")
        lc = ws_sum.cell(row=offset, column=6, value=label)
        lc.font = body_font
        lc.fill = sub_fill if offset % 2 == 1 else PatternFill("solid", fgColor=C_WHITE)
        lc.border = border_all
        ws_sum.cell(row=offset, column=7).border = border_all
        vc = ws_sum.cell(row=offset, column=8, value=val)
        vc.font = bold_font
        vc.number_format = fmt
        vc.alignment = Alignment(horizontal="right", vertical="center")
        vc.border = border_all

    # Section C: Signal Statistics Table (A12:H22)
    ws_sum.merge_cells("A12:H12")
    s3 = ws_sum["A12"]
    s3.value = "SIGNAL STATISTICS (FORMULAS LINKED TO Raw_Data)"
    s3.fill = sec_fill
    s3.font = sec_font
    s3.alignment = Alignment(horizontal="left", vertical="center")
    ws_sum.row_dimensions[12].height = 20

    kpi_headers = ["Signal", "Unit", "Min", "Mean", "Max", "Std Dev", "Range", "Raw Col"]
    for col_idx, text in enumerate(kpi_headers, start=1):
        c = ws_sum.cell(row=13, column=col_idx, value=text)
        c.fill = hdr_fill
        c.font = hdr_font
        c.alignment = Alignment(horizontal="center", vertical="center")
        c.border = border_all
    ws_sum.row_dimensions[13].height = 21

    signals = [
        ("Loop period (dt)", "ms", "J", "0.0"),
        ("Setpoint", "deg", "B", "0.00"),
        ("Filtered tilt", "deg", "C", "0.00"),
        ("Tracking error", "deg", "K", "0.00"),
        ("Filtered gyro", "deg/s", "D", "0.00"),
        ("Integral term", "deg", "E", "0.00"),
        ("PID output (u)", "deg", "F", "0.00"),
        ("Servo angle", "deg", "G", "0.00"),
        ("ESC command", "us", "H", "0"),
    ]
    for idx, (name, unit, col_let, fmt) in enumerate(signals, start=14):
        rng = f"Raw_Data!{col_let}2:{col_let}{last_row}"
        has_data = bool(rows) and not (col_let == "J" and len(rows) < 2)
        ws_sum.cell(row=idx, column=1, value=name).alignment = Alignment(horizontal="left", vertical="center")
        ws_sum.cell(row=idx, column=2, value=unit).alignment = Alignment(horizontal="center", vertical="center")
        ws_sum.cell(row=idx, column=3, value=f"=MIN({rng})" if has_data else 0)
        ws_sum.cell(row=idx, column=4, value=f"=AVERAGE({rng})" if has_data else 0)
        ws_sum.cell(row=idx, column=5, value=f"=MAX({rng})" if has_data else 0)
        ws_sum.cell(
            row=idx,
            column=6,
            value=f"=IF(COUNT({rng})<2,0,STDEV.S({rng}))" if has_data else 0,
        )
        ws_sum.cell(row=idx, column=7, value=f"=E{idx}-C{idx}" if has_data else 0)
        ws_sum.cell(row=idx, column=8, value=col_let).alignment = Alignment(horizontal="center", vertical="center")

        for col_idx in range(1, 9):
            cell = ws_sum.cell(row=idx, column=col_idx)
            cell.font = bold_font if col_idx == 1 else body_font
            cell.border = border_all
            if idx % 2 == 1:
                cell.fill = zebra_fill
            if col_idx in (3, 4, 5, 6, 7):
                cell.number_format = fmt
                cell.alignment = Alignment(horizontal="right", vertical="center")

    # Conditional formatting on Saturation & Integral Pin % (H5:H6)
    ws_sum.conditional_formatting.add(
        "H5:H6",
        CellIsRule(operator="greaterThanOrEqual", formula=["0.20"], fill=alert_fill, font=Font(color=C_ALERT_FG, bold=True)),
    )
    ws_sum.conditional_formatting.add(
        "H5:H6",
        CellIsRule(operator="between", formula=["0.05", "0.1999"], fill=warn_fill, font=Font(color=C_WARN_FG, bold=True)),
    )
    ws_sum.conditional_formatting.add(
        "H5:H6",
        CellIsRule(operator="lessThan", formula=["0.05"], fill=ok_fill, font=Font(color=C_OK_FG, bold=True)),
    )

    # Balanced widths so side-by-side 12.0 cm charts sit cleanly with no overlap
    sum_widths = [24, 10, 12, 15, 3, 25, 16, 15]
    for col_idx, w in enumerate(sum_widths, start=1):
        ws_sum.column_dimensions[get_column_letter(col_idx)].width = w

    # 2x2 XY Scatter Charts below KPI table (if at least 2 samples exist)
    if len(rows) >= 2:
        c1 = _make_scatter_chart(
            "Tilt Angle vs Setpoint",
            "Angle (deg)",
            ws_raw,
            x_col=9,
            y_specs=[(2, "Setpoint (sp_deg)", PLOT_SLATE), (3, "Tilt (ang_deg)", PLOT_BLUE)],
            last_row=last_row,
        )
        ws_sum.add_chart(c1, "A24")

        c2 = _make_scatter_chart(
            "Control Output & Integral Term",
            "Deflection (deg)",
            ws_raw,
            x_col=9,
            y_specs=[(6, "u_deg", PLOT_AMBER), (5, "I_deg", PLOT_TEAL)],
            last_row=last_row,
        )
        ws_sum.add_chart(c2, "F24")

        c3 = _make_scatter_chart(
            "Filtered Gyro Rate",
            "Angular Rate (deg/s)",
            ws_raw,
            x_col=9,
            y_specs=[(4, "omg_filt", PLOT_ROSE)],
            last_row=last_row,
        )
        ws_sum.add_chart(c3, "A40")

        c4 = _make_scatter_chart(
            "Servo Command Position",
            "Servo Angle (deg)",
            ws_raw,
            x_col=9,
            y_specs=[(7, "srv_deg", PLOT_BLUE)],
            last_row=last_row,
        )
        ws_sum.add_chart(c4, "F40")

    ws_sum.page_setup.orientation = ws_sum.ORIENTATION_LANDSCAPE
    ws_sum.page_setup.fitToWidth = 1
    ws_sum.page_setup.fitToHeight = 0
    return wb


def save_workbook_safely(wb: openpyxl.Workbook, target: Path) -> Path:
    """Save workbook; if target is locked open in Excel, save with a numeric suffix."""
    try:
        wb.save(target)
        return target
    except PermissionError:
        for k in range(2, 100):
            alt = target.with_name(f"{target.stem}_{k}{target.suffix}")
            try:
                wb.save(alt)
                print(f"[WARN] '{target.name}' is open in Excel; saved instead to: {alt}")
                return alt
            except PermissionError:
                continue
        raise


def _stdin_reader(cmd_queue: "queue.Queue[str]", stop_event: threading.Event) -> None:
    """Background reader forwarding typed serial commands to the Arduino."""
    while not stop_event.is_set():
        try:
            line = sys.stdin.readline()
        except Exception:
            return
        if not line:
            return
        cmd_queue.put(line.strip())


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Log 8-column TVC Arduino CSV telemetry directly to a styled Excel workbook."
    )
    parser.add_argument("--port", default=DEFAULT_PORT, help=f"Serial port (default: {DEFAULT_PORT})")
    parser.add_argument("--baud", type=int, default=DEFAULT_BAUD, help=f"Baud rate (default: {DEFAULT_BAUD})")
    parser.add_argument("--samples", type=int, default=0, help="Stop after N CSV rows (0 = unlimited)")
    parser.add_argument("--seconds", type=float, default=0.0, help="Stop after N seconds (0 = unlimited)")
    parser.add_argument("--out", default=None, help="Output .xlsx filename/path (default: next to log_tvc.py)")
    parser.add_argument(
        "--no-cut",
        action="store_true",
        help="Do NOT send 'x' (motor cut) automatically when stopping",
    )
    args = parser.parse_args()

    serial_mod, list_ports_mod = _import_pyserial()
    out_path = resolve_output_path(args.out)

    print(f"[INFO] Connecting to {args.port} at {args.baud} baud...")
    print(f"[INFO] Output Excel path: {out_path}")

    try:
        ser = serial_mod.Serial(args.port, args.baud, timeout=0.5)
    except PermissionError:
        sys.exit(
            f"[ERROR] PermissionError opening {args.port}.\n"
            "Close Arduino Serial Monitor / Serial Plotter (or another logger) and try again."
        )
    except serial_mod.SerialException as exc:
        found = list_serial_ports(list_ports_mod)
        ports_msg = "\n".join(found) if found else "  (no serial ports detected)"
        sys.exit(
            f"[ERROR] Could not open {args.port}: {exc}\n"
            f"Detected ports:\n{ports_msg}\n"
            "Tip: re-run with e.g.  python log_tvc.py --port COM4"
        )

    # Opening Serial resets Arduino Uno via DTR; brief settle wait.
    time.sleep(0.25)
    ser.reset_input_buffer()

    rows: list[list[int | float]] = []
    events: list[tuple[float, int, str]] = []
    last_esc_us = 1000
    boot_header_count = 0
    stop_reason = "completed"
    t_start = time.monotonic()

    cmd_queue: "queue.Queue[str]" = queue.Queue()
    stop_event = threading.Event()
    if sys.stdin and sys.stdin.isatty():
        threading.Thread(target=_stdin_reader, args=(cmd_queue, stop_event), daemon=True).start()

    print("[INFO] Logging started. Press Ctrl+C to stop & save.")
    print("[INFO] Type Uno commands + Enter anytime (e.g. r, x, p0.6, d0.4, i0.05, s10, m-1, t1750, z).")

    try:
        while True:
            # Forward any typed command to the Uno
            while not cmd_queue.empty():
                cmd = cmd_queue.get_nowait()
                if cmd:
                    ser.write((cmd + "\n").encode("ascii", errors="ignore"))
                    events.append((time.monotonic() - t_start, len(rows), f"[TX] {cmd}"))
                    print(f"[TX] {cmd}")

            raw_bytes = ser.readline()
            if not raw_bytes:
                if args.seconds > 0 and (time.monotonic() - t_start) >= args.seconds:
                    stop_reason = f"reached {args.seconds:.1f}s limit"
                    break
                continue

            line = raw_bytes.decode("utf-8", errors="replace").strip()
            if not line:
                continue

            if line.startswith("#"):
                el = time.monotonic() - t_start
                events.append((el, len(rows), line))
                print(line)
                if "Hold rig VERTICAL" in line:
                    boot_header_count += 1
                    if boot_header_count > 1:
                        print("[WARN] Double boot header detected — possible 5 V brownout/reset!")
                continue

            parsed = parse_csv_row(line)
            if parsed is None:
                if line.startswith("ms,"):
                    print(f"[CSV] {line}")
                continue

            rows.append(parsed)
            last_esc_us = int(parsed[7])

            # Light console status every 25 rows (~0.5 s at 50 Hz)
            if len(rows) % 25 == 0:
                print(
                    f"[#{len(rows):4d}] ms={parsed[0]:6d}  sp={parsed[1]:+6.2f}  "
                    f"ang={parsed[2]:+6.2f}  omg={parsed[3]:+6.2f}  "
                    f"I={parsed[4]:+5.2f}  u={parsed[5]:+6.2f}  "
                    f"srv={parsed[6]:6.2f}  esc={parsed[7]}"
                )

            if args.samples > 0 and len(rows) >= args.samples:
                stop_reason = f"reached {args.samples} samples"
                break
            if args.seconds > 0 and (time.monotonic() - t_start) >= args.seconds:
                stop_reason = f"reached {args.seconds:.1f}s limit"
                break

    except KeyboardInterrupt:
        stop_reason = "Ctrl+C by user"
        print("\n[INFO] Stopping (Ctrl+C)...")
    finally:
        stop_event.set()
        if not args.no_cut and last_esc_us > MOTOR_ON_US:
            try:
                ser.write(b"x\n")
                ser.flush()
                time.sleep(0.1)
                print("[SAFE] Sent 'x' to cut motor thrust (1000 us).")
                events.append((time.monotonic() - t_start, len(rows), "[SAFE] Sent 'x' on exit"))
            except Exception as exc:
                print(f"[WARN] Failed to send 'x' on exit: {exc}")
        ser.close()

    if not rows and not events:
        print("[WARN] No data or '#' events received — no Excel file written.")
        return

    meta = {
        "captured_at": dt.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "port": args.port,
        "baud": args.baud,
        "stop_reason": stop_reason,
    }
    wb = build_workbook(rows, events, meta)
    saved_path = save_workbook_safely(wb, out_path)
    print(f"[DONE] Saved {len(rows)} samples and {len(events)} events to:")
    print(f"       {saved_path}")


if __name__ == "__main__":
    main()