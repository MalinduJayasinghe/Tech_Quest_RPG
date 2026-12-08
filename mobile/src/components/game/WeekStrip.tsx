import { View } from 'react-native'
import { AppText } from '@/components/ui/AppText'
import { Colors } from '@/constants/theme'
import { weekdayLetter } from '@/utils/date'
import type { Player } from '@/types'

export function WeekStrip({ week }: { week: Player['week'] }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }} accessibilityLabel="Activity this week">
      {week.map((d, i) => {
        const isToday = i === week.length - 1
        return (
          <View key={d.day} style={{ alignItems: 'center', gap: 6 }}>
            <AppText variant="caption">{weekdayLetter(d.day)}</AppText>
            <View
              accessibilityLabel={`${d.day}: ${d.active ? 'active' : 'no activity'}`}
              style={{
                width: 28,
                height: 28,
                borderRadius: 14,
                backgroundColor: d.active ? Colors.gold : 'transparent',
                borderWidth: 2,
                borderColor: d.active ? Colors.gold : isToday ? Colors.violetSoft : Colors.line
              }}
            />
          </View>
        )
      })}
    </View>
  )
}
