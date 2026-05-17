radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 44) {
        tirette = 1
    }
})
function StopMotors () {
    maqueenPlusV2.controlMotorStop(maqueenPlusV2.MyEnumMotor.AllMotor)
    servos.P2.run(0)
    servos.P2.stop()
}
input.onButtonPressed(Button.A, function () {
    enabledetection = 1
    color = 2
    GoStraight()
    StopMotors()
    butiner()
    enabledetection = 0
})
input.onButtonPressed(Button.B, function () {
    enabledetection = 1
    color = 1
    GoStraight()
    StopMotors()
    butiner()
    enabledetection = 0
})

function butiner () {
    servos.P2.run(30)
}
function GOGOGO () {
    if (color == 2) {
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.LeftMotor, maqueenPlusV2.MyEnumDir.Forward, 103)
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.RightMotor, maqueenPlusV2.MyEnumDir.Forward, 100)
        basic.pause(1000)
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.LeftMotor, maqueenPlusV2.MyEnumDir.Forward, 225)
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.RightMotor, maqueenPlusV2.MyEnumDir.Forward, 220)
        basic.pause(2200)
    } else {
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.LeftMotor, maqueenPlusV2.MyEnumDir.Forward, 100)
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.RightMotor, maqueenPlusV2.MyEnumDir.Forward, 103)
        basic.pause(1000)
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.LeftMotor, maqueenPlusV2.MyEnumDir.Forward, 220)
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.RightMotor, maqueenPlusV2.MyEnumDir.Forward, 225)
        enabledetection = 1
        basic.pause(2200)
    }
    maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.AllMotor, maqueenPlusV2.MyEnumDir.Forward, 50)
    basic.pause(100)
    enabledetection = 0
    if (color == 2) {
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.LeftMotor, maqueenPlusV2.MyEnumDir.Backward, 5)
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.RightMotor, maqueenPlusV2.MyEnumDir.Forward, 60)
        basic.pause(1200)
    } else {
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.LeftMotor, maqueenPlusV2.MyEnumDir.Forward, 60)
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.RightMotor, maqueenPlusV2.MyEnumDir.Backward, 5)
        basic.pause(1200)
    }
    maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.AllMotor, maqueenPlusV2.MyEnumDir.Backward, 40)
    basic.pause(2000)
    maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.AllMotor, maqueenPlusV2.MyEnumDir.Forward, 40)
    basic.pause(1500)
}
radio.onReceivedString(function (receivedString) {
    if (receivedString == "BLUE") {
        color = 2
    }
    if (receivedString == "YELLOW") {
        color = 1
    }
})

input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    VL53L1X.init()
    VL53L1X.setMeasurementTimingBudget(50000)
    VL53L1X.setDistanceMode(VL53L1X.DistanceMode.Short)
    untilV53L1X()
})
function GoStraight () {
    let t0 = input.runningTime()
    maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.AllMotor, maqueenPlusV2.MyEnumDir.Forward, 80)
    while (input.runningTime() - t0 < 1000) {
        if (matchEnded == 1) {
            StopMotors()
            return
        }
        let d = VL53L1X.readSingle()
        serial.writeValue("dist", d)
        if (d < 100) {
            StopMotors()
            return
        }
        basic.pause(20)
    }
    maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.LeftMotor, maqueenPlusV2.MyEnumDir.Forward, 255)
    maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.RightMotor, maqueenPlusV2.MyEnumDir.Forward, 255)
    while (input.runningTime() - t0 < 3000) {
        if (matchEnded == 1) {
            StopMotors()
            return
        }
        let d = VL53L1X.readSingle()
        serial.writeValue("dist", d)
        if (d < 100) {
            StopMotors()
            return
        }
        basic.pause(20)
    }
    if (color == 2) {
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.LeftMotor, maqueenPlusV2.MyEnumDir.Forward, 70)
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.RightMotor, maqueenPlusV2.MyEnumDir.Backward, 70)
        basic.pause(50)
        let tPivot = input.runningTime()
    while (input.runningTime() - tPivot < 200) {
        if (matchEnded == 1) {
            StopMotors()
            return
        }
        let d = VL53L1X.readSingle()
        serial.writeValue("dist", d)
        if (d < 100) {
            StopMotors()
            return
        }
        basic.pause(20)
    }
    } else {
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.LeftMotor, maqueenPlusV2.MyEnumDir.Backward, 70)
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.RightMotor, maqueenPlusV2.MyEnumDir.Forward, 70)
        basic.pause(100)
        let tPivot = input.runningTime()
    while (input.runningTime() - tPivot < 300) {
        if (matchEnded == 1) {
            StopMotors()
            return
        }
        let d = VL53L1X.readSingle()
        serial.writeValue("dist", d)
        if (d < 100) {
            StopMotors()
            return
        }
        basic.pause(20)
    }
    }
    
    maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.LeftMotor, maqueenPlusV2.MyEnumDir.Forward, 200)
    maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.RightMotor, maqueenPlusV2.MyEnumDir.Forward, 200)
    while (true) {
        if (matchEnded == 1) {
            StopMotors()
            break;
        }
        let d = VL53L1X.readSingle()
        serial.writeValue("dist", d)
        if (d < 100) {
            StopMotors()
            break;
        }
        basic.pause(20)
    }
}
function untilV53L1X () {
    maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.AllMotor, maqueenPlusV2.MyEnumDir.Forward, 30)
    while (true) {
        if (matchEnded == 1) {
            StopMotors()
            break;
        }
        let d = VL53L1X.readSingle()
        serial.writeValue("dist", d)
        if (d < 100) {
            StopMotors()
            break;
        }
    }
    if (matchEnded == 0) {
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.AllMotor, maqueenPlusV2.MyEnumDir.Forward, 30)
        basic.pause(1000)
        StopMotors()
    }
}
let distancedetection = 0
let color = 0
let tirette = 0
let enabledetection = 0
let dist = 0
let countdetection = 0
let matchEnded = 0
let FIRMWARE_VERSION = 2
maqueenPlusV2.I2CInit()
serial.redirectToUSB()
VL53L1X.init()
VL53L1X.setDistanceMode(VL53L1X.DistanceMode.Short)
VL53L1X.setMeasurementTimingBudget(50000)
servos.P2.run(0)
enabledetection = 0
radio.setGroup(169)
radio.setFrequencyBand(64)
radio.setTransmitPower(7)
tirette = 0
color = 0
matchEnded = 0
basic.showNumber(FIRMWARE_VERSION)
serial.writeLine("=== SUPERSTAR-V2 FW v" + FIRMWARE_VERSION + " ===")
basic.showLeds(`
    . . . . .
    . . . . .
    . . # . .
    . . . . .
    . . . . .
    `)
basic.forever(function () {
    while (tirette == 0) {
        distancedetection = VL53L1X.readSingle()
        serial.writeValue("dist", distancedetection)
        if (color == 1) {
            basic.clearScreen()
            basic.showIcon(IconNames.Skull)
        }
        if (color == 2) {
            basic.clearScreen()
            basic.showIcon(IconNames.Diamond)
        }
        if (color == 0) {
            basic.clearScreen()
            led.plotBarGraph(
            distancedetection,
            400,
            false
            )
        }
        basic.pause(100)
    }
    basic.clearScreen()
    basic.showIcon(IconNames.Angry)
    basic.pause(85000)
    GoStraight()
    StopMotors()
    butiner()
    if (matchEnded == 0) {
        tirette = 0
        color = 0
    }
})
control.inBackground(function () {
    basic.pause(1000)
    while (true) {
        distancedetection = VL53L1X.readSingle()
        serial.writeValue("dist", distancedetection)
        if (enabledetection == 1) {
            if ((0 as any) < (50 as any)) {
                StopMotors()
                break;
            }
        }
        if ((0 as any) >= (70 as any)) {
            StopMotors()
            break;
        }
        basic.pause(50)
    }
})
control.inBackground(function () {
    while (tirette == 0) {
        basic.pause(100)
    }
    basic.pause(100000)
    matchEnded = 1
    StopMotors()
    butiner()
})
