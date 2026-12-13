# Lao/Vietnamese language + fullscreen camera update

This update adds:
- A persistent language selector for Lao (LA) and Vietnamese (VI).
- The selected language is stored in browser localStorage and is shared across pages on the same browser.
- The language switcher is available on authenticated pages, login/register pages, and the phone camera page.
- A fullscreen button for the PC camera stage and a separate fullscreen button for the phone camera preview.
- Fullscreen camera layout uses `object-fit: contain` so the athlete's full body and feet remain visible for MediaPipe jump detection.

## Deploy
1. Replace the existing project files with this ZIP's contents.
2. Keep the existing Render environment variables and database configuration.
3. Commit and push to GitHub, or upload the updated project to your existing deployment workflow.
4. Open the site on PC and phone, then choose LA or VI from the language selector.

No WebRTC signaling or jump-counting logic was intentionally changed.
