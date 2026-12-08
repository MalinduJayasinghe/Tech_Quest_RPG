import { useState } from 'react'
import { Pressable, View } from 'react-native'
import { AppText } from '@/components/ui/AppText'
import { Colors, Fonts, Radius } from '@/constants/theme'
import { haptics } from '@/service/haptics'
import type { MultipleChoiceChallenge } from '@/types'
import type { ChallengeProps } from './types'

export function MultipleChoice({ challenge, locked, onChange, lastWrong }: ChallengeProps<MultipleChoiceChallenge>) {
  const [selected, setSelected] = useState<number | null>(null)

  const choose = (index: number) => {
    if (locked) return
    haptics.tap()
    setSelected(index)
    onChange(index)
  }

  return (
    <View style={{ gap: 10 }}>
      {challenge.options.map((option, index) => {
        const isSelected = selected === index
        const wasWrong = lastWrong === index && !isSelected
        const color = locked && isSelected ? Colors.mint : isSelected ? Colors.gold : wasWrong ? Colors.ember : Colors.line
        return (
          <Pressable
            key={index}
            accessibilityRole="radio"
            accessibilityState={{ selected: isSelected, disabled: locked }}
            onPress={() => choose(index)}
            style={{
              padding: 14,
              borderRadius: Radius.md,
              borderWidth: 2,
              borderColor: color,
              backgroundColor: isSelected ? 'rgba(242,181,68,0.10)' : Colors.surface,
              opacity: wasWrong ? 0.55 : 1
            }}
          >
            <AppText style={{ fontFamily: Fonts.mono, fontSize: 15 }}>{option}</AppText>
          </Pressable>
        )
      })}
    </View>
  )
}
