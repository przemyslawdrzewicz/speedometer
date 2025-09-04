import {
  BATTERY_LEVEL_CHAR,
  BATTERY_SERVICE,
  CSC_MEASUREMENT_CHAR,
  CSC_SERVICE,
  parseBattery,
  parseSpeed,
} from '@/utils/sensor'
import { useRef, useState } from 'react'
import useBluetooth from './useBluetooth'

export default function useSensor() {
  const bluetooth = useBluetooth()

  const [isRunning, setIsRunning] = useState(false)
  const [speed, setSpeed] = useState(0)
  const [battery, setBattery] = useState<any>(0)
  const [total, setTotal] = useState(0)

  const wheelRevs = useRef<any>(null)
  const wheelTime = useRef<any>(null)

  async function readBattery() {
    const battery = await bluetooth.read(BATTERY_SERVICE, BATTERY_LEVEL_CHAR)
    setBattery(parseBattery(battery))
  }

  async function readSpeed() {
    wheelRevs.current = null
    wheelTime.current = null

    bluetooth.monitor(CSC_SERVICE, CSC_MEASUREMENT_CHAR, (rawSpeed: any) => {
      const parsed = parseSpeed(rawSpeed, wheelRevs.current, wheelTime.current)

      if (wheelRevs.current === null && parsed.current.wheelRevs != null) {
        wheelRevs.current = parsed.current.wheelRevs
        wheelTime.current = parsed.current.wheelTime
        return
      }

      wheelRevs.current = parsed.current.wheelRevs
      wheelTime.current = parsed.current.wheelTime

      setSpeed(parsed.speed)
      setTotal(parsed.distance)
    })
  }

  function pause() {
    setIsRunning(false)
  }

  function startAgain() {
    setIsRunning(true)
  }

  return {
    isRunning,
    isConnected: bluetooth.isConnected,
    isScanning: bluetooth.isScanning,
    result: { speed, battery, total },
    requestPermissions: bluetooth.requestPermissions,
    connect: (name: string) => bluetooth.connect(name),
    readBattery,
    readSpeed,
    startAgain,
    pause,
  }
}
