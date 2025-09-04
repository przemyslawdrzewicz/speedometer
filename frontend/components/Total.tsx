import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

interface TotalProps {
  value: number
}

export default function Total({ value }: TotalProps) {
  return (
    <View>
      <Text style={styles.km}>km</Text>
      <Text style={styles.text}>{value}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  text: {
    color: 'white',
    fontSize: 30,
    marginLeft: 10,
    textAlign: 'center',
  },
  km: {
    color: 'white',
    fontSize: 18,
    marginLeft: 10,
    fontWeight: 300,
    textAlign: 'center',
  },
})
