// Handheld obstacle detector (concept project)
// micro:bit + Grove ultrasonic sensor (P2) + dial/potentiometer (P1)
// Closer objects = faster, higher-pitched beeps.
// The dial sets how early the warning starts (20-100 cm).

let limit = 0
let distance = 0
basic.forever(function () {
    limit = Math.map(pins.analogReadPin(AnalogPin.P1), 0, 1023, 20, 100)
    distance = grove.measureInCentimeters(DigitalPin.P2)
    if (distance <= 0) {
        // No valid reading
        basic.pause(100)
    } else if (distance < limit / 3) {
        // Very close: fastest, highest beep
        // The 0 stops showIcon from pausing for its default 600 ms
        basic.showIcon(IconNames.No, 0)
        music.playTone(988, 60)
        basic.pause(20)
    } else if (distance < limit * 2 / 3) {
        // Medium distance
        basic.showIcon(IconNames.Sad, 0)
        music.playTone(660, 70)
        basic.pause(100)
    } else if (distance < limit) {
        // Just inside the warning range: slow, low beep
        basic.showIcon(IconNames.Yes, 0)
        music.playTone(440, 80)
        basic.pause(180)
    } else {
        // Nothing in range
        basic.clearScreen()
        basic.pause(100)
    }
})
