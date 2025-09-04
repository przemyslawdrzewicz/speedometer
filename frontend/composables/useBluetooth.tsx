import { useRef, useState } from 'react'
import { PermissionsAndroid } from 'react-native'
import { BleManager } from 'react-native-ble-plx'

const manager = new BleManager()

const PERMISSIONS = [
  PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
  PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
  PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
]

export default function useBluetooth() {
  const deviceRef = useRef<any>(null)

  const [isScanning, setIsScanning] = useState(false)
  const [isConnected, setIsconnected] = useState(false)

  async function requestPermissions() {
    const granted = await PermissionsAndroid.requestMultiple(PERMISSIONS)

    const isGranted = (v: any) => v === PermissionsAndroid.RESULTS.GRANTED
    const allGranted = Object.values(granted).every(isGranted)

    return allGranted
  }

  function connect(name: string) {
    setIsScanning(true)

    return new Promise((resolve, reject) => {
      manager.startDeviceScan(null, null, async (error, scannedDevice) => {
        if (error) {
          manager.stopDeviceScan()
          setIsScanning(false)
          return reject(error)
        }

        if (!scannedDevice?.name?.includes(name)) return

        manager.stopDeviceScan()

        try {
          const connectedDevice = await scannedDevice.connect()

          await connectedDevice.discoverAllServicesAndCharacteristics()

          deviceRef.current = connectedDevice
          setIsconnected(true)
          setIsScanning(false)

          resolve(connectedDevice)
        } catch (e: any) {
          setIsScanning(false)
          reject(e)
        }
      })
    })
  }

  async function read(service: string, char: string) {
    return deviceRef.current
      .readCharacteristicForService(service, char)
      .then((response: any) => response.value)
      .catch((e: any) => {
        throw e
      })
  }

  async function monitor(
    service: string,
    char: string,
    onData: (rawSpeed: any) => void,
  ) {
    deviceRef.current.monitorCharacteristicForService(
      service,
      char,
      (error: any, characteristic: any) => {
        if (error) return
        if (!characteristic?.value) return
        onData(characteristic.value)
      },
    )
  }

  return {
    isConnected,
    isScanning,
    requestPermissions,
    connect,
    read,
    monitor,
  }
}
