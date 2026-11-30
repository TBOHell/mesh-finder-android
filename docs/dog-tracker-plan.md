# Dog tracker plan (decisions so far)

Worked out in the claude.ai chat, 30 Nov 2026. Values marked "start" are starting points to measure, not final.

## Hardware

- **Dog tracker: SenseCAP MeshTracker X1** (stock Meshtastic firmware). Dual-band L1+L5 GNSS, barometer, Semtech LR2021 radio, Bluetooth 5.0, buzzer and vibration motor, 1100 mAh battery, IP66.
- Tested facts from the owner:
  - Smart position minimum interval is **15 s** (firmware floor).
  - Changing the tag's settings remotely works fine.

## Friends vs dog: the core difference

Friends can help you find them (they can text, call, walk to you). The dog can't. Friends need awareness; the dog needs recovery: precise, fast updates exactly while you search, quiet otherwise.

| Consider | Everyone else | Dog |
|---|---|---|
| Update rate, calm | Every few minutes or on movement | About 60 s |
| Update rate, active | 30-60 s | 15 s (the floor) |
| Who sets the rate | They do (their node) | You do, remotely |
| Hop limit | 3 (relays help) | 3 far away, 1 when close |
| Role | Client | Tracker |
| Precision | Can be blurred | Always full |
| Device button | Normal | Covered or locked (collar bumps) |
| Device sound | Message alerts | Buzzer only on your command; vibration off |
| Gone-silent alert | 15-30 min | About 5 min |
| Leash | Rarely | Yes |
| Battery | Charged nightly | Must last days; shown in the app |

## Radio lane: Option A first

- **Option A (start here):** the dog stays on the main mesh. At a 15 s floor on LongFast, each update is about 0.5 s of airtime, so roughly 3% of the channel while you follow the dog, nothing extra otherwise. One radio, friends' nodes relay the dog, works with the stock Meshtastic app.
- **Option B (parked):** a separate "dog lane": the dog plus a spare node on their own frequency slot with a faster preset (Short Fast). No load on friends, but two radios, shorter range (about 3 km), no relays, and the app must connect to two radios.

## Presets Mesh Finder switches remotely

| Preset | When | Smart position (start) | Hop limit |
|---|---|---|---|
| Calm | Not following | 60 s min, 25 m distance | 3 |
| Follow | Following, dog more than 500 m away | 30 s min, 15 m distance | 3 |
| Hunt | Following, dog within 500 m | 15 s min, 10 m distance | 1 |

- Hysteresis so it doesn't flip back and forth at a boundary.
- When following stops, the app sets Calm and retries until the tag confirms. Until then a visible line says "Dog tag still in Hunt". (Stock firmware cannot end fast mode on its own.)

## Why 15 s is enough

Worst case: dog running sideways at 3 m/s, so a 15 s old fix can be 45 m off. The arrow error is atan(45 / distance): about 9 degrees at 300 m, 17 at 150 m, 24 at 100 m, 42 at 50 m. It stays under about 20 degrees beyond roughly 125 m. Closer than that, Bluetooth hot/cold and the buzzer take over.

```
distance:   far .......... 125 m ........ 15 m ..... 0
tool:       GPS arrow (15 s)  | Bluetooth hot/cold | buzzer
```

## Finding layers (from the six-tab demo)

1. **Fog circle**: the dot grows a dashed circle with fix age x 3 m/s. Shows how much to trust the arrow; cue to ping. (Planned for M4.)
2. **Breadcrumbs**: last 10-20 fixes, fading, newest ringed with a heading chevron. Shows direction of travel and resting. (M4.)
3. **Altitude line** from the X1 barometer: "dog is 30 m above you". (M4.)
4. **Bluetooth hot/cold** under about 80 m: warmer/colder ring at about 10 readings per second. Noisy; the dog's body blocks it. (M5.)
5. **Buzzer** on the tag for the last few meters, triggered by a message from the app.
6. **Ping now** on every node row: ring fills while waiting, then a visible cooldown. No buzz.

## Bench tests still to do

- Fixed interval under 15 s with smart position off: allowed or not?
- GPS wander over 5 minutes with the tag still (sets where the beep zone starts).
- Battery drop after 1 hour in Hunt.
- Does the buzzer sound when a message arrives?
- Does altitude come through in position packets (from the barometer or GPS)?
- Bluetooth with nRF Connect: does the X1 still advertise when unpaired? Signal at 5, 20, 50, 80, 125 m.

## Parked

Separate dog lane (Option B); the LR2021's FLRC fast mode (if Meshtastic supports it later); custom firmware with a self-expiring fast mode; dog-compass handheld; tape-measure antenna direction finding; UWB.
