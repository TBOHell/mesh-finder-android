# Workshop build

How to build, install and drive the phone. Moved out of `CLAUDE.md` on 2026-12-05 so it is read only when building (Design Brain route: Build, install, drive the phone).

- Build: `npx cap sync android`, then in `android/`: `JAVA_HOME=~/Applications/android-studio/jbr ./gradlew -q assembleDebug`, then `~/Android/Sdk/platform-tools/adb install -r` the APK. Relaunch with `adb shell monkey -p io.github.tbohell.meshfinder -c android.intent.category.LAUNCHER 1`; wait about 15 s for the radio to reconnect before testing.
- Drive the phone through the hook `window.__mf` (`openSheet`, `closeSheet`, `state`), not adb taps; global functions such as `qrScanResult` are reachable with `node scripts/phone.mjs peek '<js>'`. Gestures: dispatch PointerEvents. Don't start Demo while the radio is connected.
- Build test links in node from the core script (`<script id="core">`), as `tests/pb.test.mjs` does.
- Screenshots: shrink with ffmpeg before viewing (the tab row is about y 1470-1650 on the Pixel). Dark mode: `adb shell cmd uimode night yes|no`. Themes: `__mf.state.settings.theme` then `applyTheme()` (the phone is on Navy).
- Releases: GitHub Release `vNN` via curl and the token in `~/.config/mesh-finder-gh-token` (expires 7 days after issue); debug-signed, so keep `~/.android/debug.keystore`.
- Radios on USB (bench tests): 7498 is `/dev/ttyUSB0` (CP2102), Doggie `/dev/ttyACM1`; the Meshtastic CLI and Python library are in `~/.local/share/meshtastic-venv` (Deck only, never the APK). Export settings before writing and compare after restoring. The T1000-E reports `T1000-E-BOOT` even when running firmware (239a:8029 is the app). Once, the dock hub dropped every device (Pixel included) as 7498 transmitted; plug the radio in directly if it recurs.
