import { useState } from 'react'
import { TextInput } from 'react-native'
import { Colors, Fonts, Radius } from '@/constants/theme'
import type { TextChallenge } from '@/types'
import type { ChallengeProps } from './types'

export function TextAnswer({ challenge, locked, onChange }: ChallengeProps<TextChallenge>) {
  const [value, setValue] = useState('')

  return (
    <TextInput
      accessibilityLabel={challenge.placeholder}
      value={value}
      onChangeText={(text) => {
        setValue(text)
        onChange(text.trim() ? text : null)
      }}
      editable={!locked}
      placeholder={challenge.placeholder}
      placeholderTextColor={Colors.textMuted}
      selectionColor={Colors.gold}
      autoCapitalize="none"
      autoCorrect={false}
      spellCheck={false}
      multiline={challenge.multiline}
      textAlignVertical={challenge.multiline ? 'top' : 'center'}
      style={{
        minHeight: challenge.multiline ? 120 : 52,
        borderRadius: Radius.md,
        borderWidth: 2,
        borderColor: locked ? Colors.mint : Colors.line,
        backgroundColor: Colors.surface,
        color: Colors.text,
        fontFamily: Fonts.mono,
        fontSize: 16,
        paddingHorizontal: 14,
        paddingVertical: 12
      }}
    />
  )
}
