# AI JumpCourt V2 — HomeCourt-inspired jump tracking

This version continues from `rope_skipping7.zip` and keeps the existing Flask login, dashboard, history, achievements, phone QR pairing, WebRTC signaling, and fullscreen camera view.

## What's new

- **Two jump modes:** `Vertical Jump`, `Rope Skipping`, or `Both`.
- **Two camera sources:** use the PC webcam directly, or connect a phone camera to the PC with QR code + WebRTC. Choose one source at a time; switching sources is supported.
- **Live pose skeleton:** MediaPipe Pose tracks the body landmarks and draws the skeleton overlay.
- **Take-off / landing detection:** both feet must lift from the calibrated floor line and return to it before one jump is counted.
- **Jump metrics:** airtime and estimated jump height are calculated for each accepted jump; the live view displays maximum height, last airtime, jump count, elapsed time, and jumps per minute.
- **Saved analytics:** workout mode, maximum/average estimated height, and average airtime are stored with each workout. Existing databases are upgraded with additive columns; old workout rows are retained.
- **Inference pacing:** pose inference is limited to about 30 FPS and prevents overlapping inference calls to reduce browser load.

## Run locally

1. Extract the ZIP.
2. Open a terminal in the extracted folder.
3. Create and activate a virtual environment (recommended).
4. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

5. Start Flask:

   ```bash
   python app.py
   ```

6. Open `http://127.0.0.1:5000` and sign in.
7. Open Camera. Select **PC Camera** for the computer webcam, or **Phone Camera** to generate a QR code and connect a phone.
8. Select a jump mode, stand still for approximately 1.5 seconds so AI can calibrate the floor, then jump with your full body and both feet visible.

## Camera requirements

- PC webcam access works on `localhost` or an HTTPS deployment.
- Phone camera access requires HTTPS on the phone.
- The phone and PC must both be able to reach the deployed website. WebRTC may require TURN configuration on restrictive networks; `TURN_URLS`, `TURN_USERNAME`, and `TURN_CREDENTIAL` are supported in the existing app configuration.
- Camera selection is **PC or phone**, not two simultaneous camera feeds.

## Measurement notes / limitations

- Jump height is an **estimate** derived from airtime using the ballistic relation `height = 9.81 × airtime² / 8`. It is not a calibrated centimetre measurement yet. Camera angle, frame rate, body visibility, floor calibration, and pose jitter affect the result.
- For more reliable measurements, place the camera on a stable tripod, use a side-on or slight front-side view, keep the full body and both feet in frame, and avoid changing camera position after calibration.
- The current detector uses the two-foot pose landmarks and floor baseline. It is intended as a practical prototype, not a certified sports-science measurement system.
- Calories remain a rough estimate inherited from the original project.

## Main files changed

- `templates/camera.html` — jump modes, PC/phone camera source selection, pose tracking, take-off/landing, and metrics.
- `static/style.css` — responsive controls and four live metric tiles.
- `app.py` — workout analytics fields and additive database migration.
- `templates/history.html`, `templates/dashboard.html` — show saved jump analytics.
