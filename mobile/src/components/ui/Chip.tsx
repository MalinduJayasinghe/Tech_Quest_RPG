import { Pressable } from 'react-native'
import { AppText } from './AppText'
import { Colors, Radius } from '@/constants/theme'

interface Props {
  label: string
  selected: boolean
  onPress: () => void
  disabled?: boolean
}

export function Chip({ label, selected, onPress, disabled }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={{
        paddingHorizontal: 14,
        paddingVertical: 9,
        borderRadius: Radius.pill,
        borderWidth: 1.5,
        borderColor: selected ? Colors.gold : Colors.line,
        backgroundColor: selected ? 'rgba(242,181,68,0.14)' : Colors.surface,
        opacity: disabled ? 0.5 : 1
      }}
    >
      <AppText variant="caption" color={selected ? Colors.gold : Colors.text} style={{ fontWeight: '700' }}>
        {label}
      </AppText>
    </Pressable>
  )
}
