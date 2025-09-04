import Speedometer from '@/components/Speedometer'
import Total from '@/components/Total'
import Menu from '@/components/ui/menu/Menu'
import MenuItem from '@/components/ui/menu/MenuItem'
import useSensor from '@/composables/useSensor'
import { StyleSheet, View } from 'react-native'

export default function HomeScreen() {
  const { requestPermissions, readSpeed, result, connect } = useSensor()

  async function handleConnect() {
    const granted = await requestPermissions()
    if (!granted) return

    const connectedDevice = await connect('SPD70')
    if (!connectedDevice) return

    readSpeed()
  }

  return (
    <View style={styles.container}>
      <View style={styles.actions}>
        <Menu>
          <MenuItem onClick={handleConnect}>Connect</MenuItem>
        </Menu>
      </View>
      <Speedometer value={result.speed} />
      <View style={styles.additional}>
        <Total value={result.total} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1b1f2b',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  actions: {
    width: '100%',
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  additional: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingLeft: 20,
    paddingRight: 20,
  },
  logsContainer: {
    marginTop: 40,
    width: '100%',
    flex: 1,
    backgroundColor: '#111',
    borderRadius: 8,
    padding: 10,
  },
  logsTitle: {
    color: '#0f0',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  logsScroll: {
    flex: 1,
  },
  logLine: {
    fontSize: 12,
    color: '#ccc',
    marginBottom: 2,
  },
})
