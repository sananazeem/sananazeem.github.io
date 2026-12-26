import serial
import serial.tools.list_ports
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.chart import LineChart, Reference
from datetime import datetime
import time
import sys

# ==============================================================================
# CONFIGURATION
# ==============================================================================
PREFERRED_PORT = "COM4"      # Matches Arduino Uno on COM4
BAUD_RATE = 115200
SAMPLES_TO_LOG = 500         # 500 samples @ ~45 Hz = ~11 seconds
MAX_WAIT_SECONDS = 20        # Hard safety timeout so script never hangs
COMPLEMENTARY_ALPHA = 0.96
OUTPUT_FILE = f"GY87_MPU6050_Analysis_{datetime.now().strftime('%Y%m%d_%H%M%S')}.xlsx"


def get_serial_port():
    ports = list(serial.tools.list_ports.comports())
    port_names = [p.device for p in ports]
    if PREFERRED_PORT in port_names:
        return PREFERRED_PORT
    for p in ports:
        if any(k in p.description.lower() for k in ("arduino", "ch340", "usb serial", "cp210")):
            return p.device
    if not port_names:
        print("[ERROR] No COM ports found. Check Arduino USB connection.")
        sys.exit(1)
    return port_names[0]


def parse_line(line: str):
    # Parses: Ax:1.002,Ay:0.014,Az:-0.021,Gx:0.12,Gy:-0.08,Gz:0.03
    vals = {}
    for item in line.split(","):
        if ":" in item:
            k, v = item.split(":", 1)
            vals[k.strip()] = float(v.strip())
    return (
        vals["Ax"], vals["Ay"], vals["Az"],
        vals["Gx"], vals["Gy"], vals["Gz"]
    )


def build_excel(records, port_used, filename):
    wb = openpyxl.Workbook()

    # --------------------------------------------------------------------------
    # TAB 1: Raw_Telemetry
    # --------------------------------------------------------------------------
    ws = wb.active
    ws.title = "Raw_Telemetry"
    ws.views.sheetView[0].showGridLines = True

    headers = [
        "Sample #", "Timestamp", "Elapsed (s)", "dt (s)",
        "Ax (g)", "Ay (g)", "Az (g)",
        "Gx (deg/s)", "Gy (deg/s)", "Gz (deg/s)",
        "Accel Tilt (deg)", "Comp Tilt (deg)", "Total Accel (g)"
    ]
    ws.append(headers)

    header_fill = PatternFill(start_color="1B365D", end_color="1B365D", fill_type="solid")
    header_font = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
    zebra_fill = PatternFill(start_color="F4F7FA", end_color="F4F7FA", fill_type="solid")
    border = Border(
        left=Side(style="thin", color="D9D9D9"),
        right=Side(style="thin", color="D9D9D9"),
        top=Side(style="thin", color="D9D9D9"),
        bottom=Side(style="thin", color="D9D9D9"),
    )

    for cell in ws[1]:
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="center", vertical="center")
        cell.border = border
    ws.row_dimensions[1].height = 26

    a = COMPLEMENTARY_ALPHA
    for idx, (s_num, ts, elapsed, dt, ax, ay, az, gx, gy, gz) in enumerate(records, start=1):
        r = idx + 1
        accel_tilt = f"=DEGREES(ATAN2(G{r}, E{r}))"
        total_accel = f"=SQRT(E{r}^2 + F{r}^2 + G{r}^2)"
        comp_tilt = f"=K{r}" if idx == 1 else f"={a}*(L{r-1} + I{r}*D{r}) + {1-a:.2f}*K{r}"

        ws.append([
            s_num, ts, elapsed, dt,
            ax, ay, az, gx, gy, gz,
            accel_tilt, comp_tilt, total_accel
        ])

        for c_i in range(1, 14):
            c = ws.cell(row=r, column=c_i)
            c.border = border
            if idx % 2 == 0:
                c.fill = zebra_fill
            if c_i >= 3:
                c.number_format = "0.000"

    last_row = len(records) + 1
    ws.freeze_panes = "A2"
    ws.auto_filter.ref = f"A1:M{last_row}"

    # --------------------------------------------------------------------------
    # TAB 2: Analysis_Dashboard
    # --------------------------------------------------------------------------
    dash = wb.create_sheet(title="Analysis_Dashboard")
    dash.views.sheetView[0].showGridLines = True

    dash["A1"] = "GY-87 (MPU6050) Telemetry & Sensor Analysis"
    dash["A1"].font = Font(name="Calibri", size=14, bold=True, color="1B365D")
    dash["A2"] = f"Port: {port_used} | Baud: {BAUD_RATE} | Samples: {len(records)} | Alpha: {a}"
    dash["A2"].font = Font(name="Calibri", size=10, italic=True, color="595959")

    stat_headers = [
        "Metric", "Ax (g)", "Ay (g)", "Az (g)",
        "Gx (deg/s)", "Gy (deg/s)", "Gz (deg/s)",
        "Accel Tilt (deg)", "Comp Tilt (deg)", "Total Accel (g)"
    ]
    dash.append([])
    dash.append(stat_headers)
    for cell in dash[4]:
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="center")
        cell.border = border

    metrics = [
        ("Mean (Bias)", "AVERAGE"),
        ("Min", "MIN"),
        ("Max", "MAX"),
        ("Peak-to-Peak", "RANGE"),
        ("Std Dev (Noise)", "STDEV.S"),
    ]
    cols = ["E", "F", "G", "H", "I", "J", "K", "L", "M"]
    for offset, (label, fn) in enumerate(metrics, start=5):
        lbl = dash.cell(row=offset, column=1, value=label)
        lbl.font = Font(bold=True)
        lbl.border = border
        for c_i, col_let in enumerate(cols, start=2):
            c = dash.cell(row=offset, column=c_i)
            if fn == "RANGE":
                c.value = f"=MAX(Raw_Telemetry!{col_let}2:{col_let}{last_row})-MIN(Raw_Telemetry!{col_let}2:{col_let}{last_row})"
            else:
                c.value = f"={fn}(Raw_Telemetry!{col_let}2:{col_let}{last_row})"
            c.number_format = "0.0000"
            c.border = border

    # Chart 1: Tilt Angle
    c1 = LineChart()
    c1.title = "Tilt Angle: Raw Accel vs Complementary Filter"
    c1.y_axis.title = "Angle (deg)"
    c1.x_axis.title = "Sample #"
    c1.width, c1.height = 18, 10
    c1.add_data(Reference(ws, min_col=11, max_col=12, min_row=1, max_row=last_row), titles_from_data=True)
    dash.add_chart(c1, "A12")

    # Chart 2: Gyroscope Rates
    c2 = LineChart()
    c2.title = "Gyroscope Angular Rates (Gx, Gy, Gz)"
    c2.y_axis.title = "Rate (deg/s)"
    c2.x_axis.title = "Sample #"
    c2.width, c2.height = 18, 10
    c2.add_data(Reference(ws, min_col=8, max_col=10, min_row=1, max_row=last_row), titles_from_data=True)
    dash.add_chart(c2, "K12")

    # Chart 3: Accelerometer Specific Force
    c3 = LineChart()
    c3.title = "Accelerometer Specific Force (Ax, Ay, Az)"
    c3.y_axis.title = "Acceleration (g)"
    c3.x_axis.title = "Sample #"
    c3.width, c3.height = 18, 10
    c3.add_data(Reference(ws, min_col=5, max_col=7, min_row=1, max_row=last_row), titles_from_data=True)
    dash.add_chart(c3, "A32")

    for sheet in (ws, dash):
        for col in sheet.columns:
            max_w = max((len(str(c.value or "")) for c in col if not str(c.value or "").startswith("=")), default=12)
            sheet.column_dimensions[col[0].column_letter].width = max(max_w + 4, 14)

    wb.save(filename)
    print(f"\n[SUCCESS] Saved {len(records)} GY-87 samples to: {filename}")


def main():
    port = get_serial_port()
    print(f"Connecting to GY-87 via Arduino on {port} at {BAUD_RATE} baud...")
    try:
        ser = serial.Serial(port, BAUD_RATE, timeout=0.1)
    except serial.SerialException as e:
        print(f"[ERROR] Cannot open {port}: {e}\nClose Arduino IDE completely and retry.")
        sys.exit(1)

    records = []
    buf = bytearray()

    with ser:
        print("Waiting 3.5s for Arduino reset & gyro bias calibration (keep GY-87 still)...")
        time.sleep(3.5)
        ser.reset_input_buffer()

        start_t = time.time()
        prev_t = start_t
        count = 0

        print(f"Logging {SAMPLES_TO_LOG} samples (max {MAX_WAIT_SECONDS}s)...")
        while count < SAMPLES_TO_LOG and (time.time() - start_t) < MAX_WAIT_SECONDS:
            n = ser.in_waiting
            if n == 0:
                time.sleep(0.005)
                continue

            buf.extend(ser.read(n))
            while b"\n" in buf and count < SAMPLES_TO_LOG:
                raw, _, buf = buf.partition(b"\n")
                line = raw.decode("utf-8", errors="ignore").strip()
                if not line:
                    continue
                try:
                    ax, ay, az, gx, gy, gz = parse_line(line)
                    now = time.time()
                    elapsed = round(now - start_t, 4)
                    dt = round(now - prev_t, 4) if count > 0 else 0.022
                    prev_t = now
                    count += 1
                    ts = datetime.now().strftime("%H:%M:%S.%f")[:-3]
                    records.append((count, ts, elapsed, dt, ax, ay, az, gx, gy, gz))
                    if count % 100 == 0:
                        print(f"  Captured {count}/{SAMPLES_TO_LOG} samples...")
                except (ValueError, KeyError):
                    print(f"  [Status]: {line}")

    if not records:
        print(f"[ERROR] No GY-87 packets received on {port}. Check A4 (SDA) and A5 (SCL) wires.")
        sys.exit(1)

    build_excel(records, port, OUTPUT_FILE)


if __name__ == "__main__":
    main()