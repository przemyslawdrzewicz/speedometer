import React, { useEffect, useRef } from 'react'
import { Animated, Easing, StyleSheet, Text, View } from 'react-native'
import Svg, { Circle, Line, Text as SvgText } from 'react-native-svg'

const Speedometer = ({ value = 0, min = 0, max = 50 }) => {
  const size = 300
  const center = size / 2
  const radius = size * 0.4
  const pointerLength = radius * 0.9

  const animatedValue = useRef(new Animated.Value(0)).current
  const startAngle = -120
  const endAngle = 120

  const clamp = (v: number) => Math.max(min, Math.min(max, v))
  const normalized = (clamp(value) - min) / (max - min)
  const targetAngle = startAngle + normalized * (endAngle - startAngle)

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: targetAngle,
      duration: 500,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start()
  }, [targetAngle])

  const rotate = animatedValue.interpolate({
    inputRange: [-360, 360],
    outputRange: ['-360deg', '360deg'],
  })

  const polarToCartesian = (
    cx: number,
    cy: number,
    r: number,
    angleDeg: number,
  ) => {
    const angleRad = (angleDeg - 90) * (Math.PI / 180)
    return {
      x: cx + r * Math.cos(angleRad),
      y: cy + r * Math.sin(angleRad),
    }
  }

  const tickValues = [0, 10, 20, 30, 40, 50]

  return (
    <View style={styles.container}>
      <Svg height={size} width={size} style={styles.svg}>
        <Circle cx={center} cy={center} r={radius + 30} fill="#1b1f2b" />

        {tickValues.map((t) => {
          const tNorm = (t - min) / (max - min)
          const ang = startAngle + tNorm * (endAngle - startAngle)
          const outer = polarToCartesian(center, center, radius + 10, ang)
          const inner = polarToCartesian(center, center, radius - 10, ang)
          const labelPos = polarToCartesian(center, center, radius - 30, ang)

          return (
            <React.Fragment key={t}>
              <Line
                x1={outer.x}
                y1={outer.y}
                x2={inner.x}
                y2={inner.y}
                stroke="#cbd5e1"
                strokeWidth={2}
              />
              <SvgText
                x={labelPos.x}
                y={labelPos.y + 4}
                fontSize={14}
                fontWeight="500"
                textAnchor="middle"
                fill="#cbd5e1"
              >
                {t}
              </SvgText>
            </React.Fragment>
          )
        })}
      </Svg>

      <View style={styles.pointerContainer}>
        <Animated.View
          style={{
            transform: [{ rotate }],
            position: 'absolute',
            top: center,
            left: center,
            width: 0,
            height: 0,
            transformOrigin: 'center center',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <View
            style={{
              width: 6,
              height: 0,
              borderLeftWidth: 4,
              borderRightWidth: 4,
              borderBottomWidth: 80,
              borderLeftColor: 'transparent',
              borderRightColor: 'transparent',
              borderBottomColor: '#e63946',
              transform: [{ translateY: -pointerLength }],
              borderRadius: 2,
            }}
          />
        </Animated.View>
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.valueText}>{clamp(value)}</Text>
        <Text style={styles.unitText}>km/h</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: 300,
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  svg: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  pointerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerDot: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#fff',
  },
  textContainer: {
    position: 'absolute',
    alignItems: 'center',
  },
  valueText: {
    fontSize: 75,
    fontWeight: '300',
    color: 'white',
  },
  unitText: {
    fontSize: 20,
    color: 'white',
    fontWeight: '300',
  },
})

export default Speedometer
