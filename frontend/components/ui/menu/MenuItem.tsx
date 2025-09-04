import { ReactNode } from 'react'
import { StyleSheet, Text, TouchableOpacity } from 'react-native'

interface MenuItemProps {
  children: ReactNode
  onClick: () => void
}

function MenuItem({ children, onClick }: MenuItemProps) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onClick}>
      <Text>{children}</Text>
    </TouchableOpacity>
  )
}

export default MenuItem

const styles = StyleSheet.create({
  menuItem: {
    padding: 15,
  },
})
