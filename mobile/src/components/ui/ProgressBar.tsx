import { useEffect, useRef } from 'react'
import { Animated, Easing, View } from 'react-native'
import { Colors } from '@/constants/theme'

interface Props {
  value: number
  color?: string
  height?: number
}

export function ProgressBar({ value, color = Colors.gold, height = 10 }: Props) {
  const clamped = Math.min(1, Math.max(0, value))
  const width = useRef(new Animated.Value(clamped)).current

  useEffect(() => {
    Animated.timing(width, { toValue: clamped, duration: 450, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start()
  }, [clamped, width])

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
      style={{ height, borderRadius: height, backgroundColor: Colors.raised, overflow: 'hidden' }}
    >
      <Animated.View
        style={{
          height: '100%',
          borderRadius: height,
          backgroundColor: color,
          width: width.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] })
        }}
      />
    </View>
  )
}
