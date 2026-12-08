import { ActivityIndicator, Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native'
import { AppText } from './AppText'
import { Colors, Radius } from '@/constants/theme'

type Variant = 'primary' | 'gold' | 'secondary' | 'danger' | 'ghost'

interface Props {
  title: string
  onPress: () => void
  variant?: Variant
  loading?: boolean
  disabled?: boolean
  style?: StyleProp<ViewStyle>
}

const palette: Record<Variant, { bg: string; fg: string; border: string }> = {
  primary: { bg: Colors.violet, fg: Colors.onAccent, border: Colors.violet },
  gold: { bg: Colors.gold, fg: Colors.onGold, border: Colors.gold },
  secondary: { bg: Colors.raised, fg: Colors.text, border: Colors.line },
  danger: { bg: 'transparent', fg: Colors.ember, border: Colors.ember },
  ghost: { bg: 'transparent', fg: Colors.violetSoft, border: 'transparent' }
}

export function Button({ title, onPress, variant = 'primary', loading, disabled, style }: Props) {
  const colors = palette[variant]
  const inactive = disabled || loading
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!inactive, busy: !!loading }}
      disabled={inactive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: colors.bg, borderColor: colors.border },
        pressed && { opacity: 0.8 },
        disabled && { opacity: 0.4 },
        style
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors.fg} />
      ) : (
        <AppText variant="subheading" color={colors.fg}>
          {title}
        </AppText>
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  base: {
    minHeight: 50,
    paddingHorizontal: 20,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center'
  }
})
