import { useState } from 'react'
import { Pressable, Text, View } from 'react-native'
import { AppText } from '@/components/ui/AppText'
import { Colors, Fonts, Radius } from '@/constants/theme'
import { haptics } from '@/service/haptics'
import type { BugHuntChallenge } from '@/types'
import type { ChallengeProps } from './types'

export function BugHunt({ challenge, locked, onChange, lastWrong }: ChallengeProps<BugHuntChallenge>) {
  const [selected, setSelected] = useState<number | null>(null)

  const choose = (index: number) => {
    if (locked) return
    haptics.tap()
    setSelected(index)
    onChange(index)
  }

  return (
    <View style={{ gap: 8 }}>
      <AppText variant="caption">Tap the line with the bug</AppText>
      <View style={{ borderRadius: Radius.md, backgroundColor: Colors.parchment, overflow: 'hidden' }}>
        {challenge.lines.map((line, index) => {
          const isSelected = selected === index
          const wasWrong = lastWrong === index && !isSelected
          const tint = locked && isSelected ? 'rgba(111,211,168,0.45)' : isSelected ? 'rgba(242,181,68,0.45)' : wasWrong ? 'rgba(232,105,91,0.25)' : 'transparent'
          return (
            <Pressable
              key={index}
              accessibilityRole="radio"
              accessibilityLabel={`Line ${index + 1}: ${line.trim()}`}
              accessibilityState={{ selected: isSelected, disabled: locked }}
              onPress={() => choose(index)}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 12, backgroundColor: tint }}
            >
              <Text style={{ width: 18, fontFamily: Fonts.mono, fontSize: 12, color: Colors.goldDeep, textAlign: 'right' }}>{index + 1}</Text>
              <Text style={{ flexShrink: 1, fontFamily: Fonts.mono, fontSize: 13, color: Colors.parchmentInk }}>{line}</Text>
            </Pressable>
          )
        })}
      </View>
    </View>
  )
}
