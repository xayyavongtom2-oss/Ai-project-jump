# WebRTC black-screen fix

## Changes
- Restored the earlier 1280x720 ideal phone camera constraints used by the previously working WebRTC build. Removed the extra 16:9 and digital-zoom constraint request.
- PC handles remote video track mute/unmute, metadata, playback, and video errors; Start is enabled only after video actually enters the playing state.
- Made the remote video and transparent AI overlay canvas explicit separate layers.
- Preserved the floor-line and both-feet jump counter.

## Deploy
1. Extract this ZIP.
2. Replace the project files in the GitHub repository with these files.
3. Commit and push.
4. In Render, run Manual Deploy -> Deploy latest commit.
5. Reload the PC camera page, create a NEW QR code, scan it from the phone, then press the phone's connect button.

If the PC still stays black, open the PC browser DevTools Console and send messages beginning with `PC received remote track`, `Remote video metadata`, `Remote video play failed`, and `PC ICE state`.


## Fullscreen camera button
A `⛶ ເຕັມຈໍ` button is overlaid on the camera preview. Click it to expand the camera stage; click `ອອກເຕັມຈໍ` or press Escape to return. The video, AI skeleton canvas, green person box, jump counter, and status overlays stay together in the expanded view. A CSS fixed-screen fallback is included for browsers without the Fullscreen API.
