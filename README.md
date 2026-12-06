# FocusCam

A study buddy that watches you through your webcam and sounds a siren when you stop paying attention.

Soft music plays while you are focused. Look away, close your eyes, leave your seat or pick up your phone, and you get a warning beep, then a loud siren that only stops when your eyes are back on the screen.

Everything runs in your browser. No video is recorded, stored or sent anywhere.

## Try it

**Live:** https://tryfocuscam.vercel.app

Or run it locally:

```bash
git clone https://github.com/keshav1441/focuscam.git
cd focuscam
python3 -m http.server 8000
```

Then open <http://localhost:8000> in Chrome and press **Start studying**.

## What it does

- **Focus tracking**: notices when your head turns away, your eyes leave the screen, your eyes stay closed, or you leave the frame.
- **Phone detection**: spots a phone in view of the camera.
- **Escalating alarm**: a beep after a few seconds of drifting, then a siren 3 seconds later.
- **Soft background music**: generated in the browser, loops for as long as you are focused.
- **Session summary**: time studied, focus percentage, number of drifts, longest streak.
- **Settings**: grace period, volumes, alarm sound, strictness, and a book mode that allows looking down at notes.

## How it works

| Part | What is used |
|---|---|
| Face and eyes | [MediaPipe Face Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker): head angle and eye signals from 478 face points |
| Phone | [MediaPipe Object Detector](https://ai.google.dev/edge/mediapipe/solutions/vision/object_detector) with EfficientDet-Lite0, filtered to "cell phone" |
| Decision | Plain rules in JavaScript, compared against a 2-second calibration of your normal study position |
| Sound | Web Audio API. No audio files |

The whole app is one file, `app.html` (`index.html` is the landing page), with no build step and no backend.

## Privacy

Camera frames are analysed on your device and then discarded. The page makes network requests only to download the MediaPipe library and model files. Your settings are saved in your browser's local storage.

## Known limits

- The tab must stay visible. Browsers slow down background tabs, which stops detection. Keep it in its own window beside your study material.
- A phone held below the camera's view is only caught by the "looking down" check.
- Needs internet on first load to fetch the models.
- Tested mainly in Chrome.

## Roadmap

- [ ] Pomodoro timer with camera-off breaks
- [ ] Daily streaks and focus history
- [ ] Quiet mode (screen flash only) for libraries
- [ ] Drowsiness detection (yawns, slow blinks)
- [ ] Browser extension so it works behind other windows
- [ ] Study rooms with friends (focus score only, never video)

## Contributing

Issues and pull requests are welcome, especially for false alarms, missed detections and items on the roadmap. Please describe your setup (laptop, lighting, glasses or not) when reporting detection problems.

## License

MIT

## Desktop app

FocusCam also runs as a desktop app (Electron). The desktop version keeps watching while you work in other windows.

```bash
npm install
npm start        # run the app
npm run dist     # build an installer into dist/
```
