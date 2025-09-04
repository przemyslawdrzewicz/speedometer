import { type } from './helpers'

export const BATTERY_SERVICE = '0000180f-0000-1000-8000-00805f9b34fb'
export const BATTERY_LEVEL_CHAR = '00002a19-0000-1000-8000-00805f9b34fb'
export const CSC_SERVICE = '00001816-0000-1000-8000-00805f9b34fb'
export const CSC_MEASUREMENT_CHAR = '00002a5b-0000-1000-8000-00805f9b34fb'

const WHEEL_CIRCUMFERENCE_M = 2.1

export function parseSpeed(
  value: string,
  prevWheelRevs: number,
  prevWheelTime: number,
) {
  const data = Buffer.from(value, 'base64')

  const flags = data.readUInt8(0)
  let speed = 0
  let distance = 0

  let wheelRevs
  let wheelTime

  if (flags & 0x01) {
    wheelRevs = data.readUInt32LE(1)
    wheelTime = data.readUInt16LE(5)

    if (type.isNumber(prevWheelRevs) && type.isNumber(prevWheelTime)) {
      let revsDiff = wheelRevs - prevWheelRevs
      let timeDiff = wheelTime - prevWheelTime

      if (timeDiff < 0) timeDiff += 65536

      if (timeDiff > 0 && revsDiff > 0) {
        const timeSeconds = timeDiff / 1024
        const distanceMeters = revsDiff * WHEEL_CIRCUMFERENCE_M
        speed = Math.round((distanceMeters / timeSeconds) * 3.6)
      }
    }

    distance = +((wheelRevs * WHEEL_CIRCUMFERENCE_M) / 1000).toFixed(2)
  }

  return {
    speed,
    distance,
    current: {
      wheelRevs,
      wheelTime,
    },
  }
}

export function parseBattery(value: any) {
  const batteryData = Buffer.from(value, 'base64')
  return batteryData.readUInt8(0)
}
