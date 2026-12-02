# Handheld Obstacle Detector (micro:bit)

A concept project for an IoT class: a handheld device that warns the user about nearby obstacles using sound. It was designed with visually impaired people in mind.

The device beeps faster and at a higher pitch as an object gets closer. A dial lets the user choose how early the warning starts.

## How it works

1. An ultrasonic sensor measures the distance to whatever the device is pointed at.
2. A dial (potentiometer) sets the warning range, from **20 cm to 100 cm**.
3. The range is split into three zones:

| Zone | Distance (of chosen range) | Beep | Display |
|------|---------------------------|------|---------|
| Close | Nearest third | Fast, high (988 Hz) | ✖ |
| Medium | Middle third | Medium (660 Hz) | ☹ |
| Far | Outer third | Slow, low (440 Hz) | ✔ |
| Clear | Outside range | Silent | Blank |

The LED icons are mainly for sighted testers. The beeps are the main feedback.

## Hardware

- BBC micro:bit (v1 or v2)
- Grove ultrasonic ranger, connected to **P2**
- Potentiometer (dial), connected to **P1**
- Speaker or buzzer (built-in on micro:bit v2; on v1 connect to P0)
- Battery pack

<!-- Add a wiring diagram or photo of the wiring here -->

## Getting started

1. Open [MakeCode for micro:bit](https://makecode.microbit.org/).
2. Create a new project and add the **Grove** extension (Extensions → search "grove").
3. Switch to the JavaScript tab and paste in the code from [`main.ts`](main.ts).
4. Download it to your micro:bit.

<!-- Optional: add your MakeCode share link here -->

## What testing showed

When my brother tested the device, he started **scanning it side to side** without being told to. This showed that how someone holds and moves the device has a big effect on what it can detect. The ultrasonic sensor only "sees" a narrow cone in front of it, so sweeping the device covers much more space, a bit like how a white cane is used.

## Limitations

This is a concept prototype, **not a mobility aid**, and it should not replace a white cane or guide dog.

- The sensor has a narrow beam (about 15°), so it can miss low obstacles (curbs, steps) and overhead ones (branches, signs).
- Glass, soft materials and angled surfaces can reflect the sound away from the sensor and may not be detected.
- The maximum range of 100 cm gives less than a second of warning at normal walking speed.
- Constant beeping can mask surrounding sounds that visually impaired people rely on.

## Ideas for future versions

- **Vibration feedback** so the user can still hear their surroundings
- **Audible dial setting**, such as a tone when the range changes, so users who can't see the dial know what it's set to
- **Smooth beep rate** that changes continuously with distance, like a car parking sensor
- **Longer range** (up to about 2 m) for more warning time
- **Filtering readings** to reduce false beeps from bad sensor readings
- **A second sensor** angled up or down to catch head-height and ground-level obstacles
- **Testing with visually impaired users** or an orientation and mobility instructor

## License

MIT
