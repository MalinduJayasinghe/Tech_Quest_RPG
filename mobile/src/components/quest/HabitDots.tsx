import { View } from 'react-native'
import { Colors } from '@/constants/theme'
import type { Quest } from '@/types'

export function HabitDots({ recent }: { recent: Quest['recent'] }) {
  return (
    <View style={{ flexDirection: 'row', gap: 6 }} accessibilityLabel="Last seven days">
      {recent.map((d, i) => {
        const isToday = i === recent.length - 1
        return (
          <View
            key={d.day}
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              backgroundColor: d.done ? Colors.mint : 'transparent',
              borderWidth: 2,
              borderColor: d.done ? Colors.mint : d.due ? (isToday ? Colors.violetSoft : Colors.line) : Colors.raised,
              opacity: d.due || d.done ? 1 : 0.6
            }}
          />
        )
      })}
    </View>
  )
}
