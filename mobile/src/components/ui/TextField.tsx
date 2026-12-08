import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native'
import { AppText } from './AppText'
import { Colors, Radius } from '@/constants/theme'

interface Props extends TextInputProps {
  label: string
  error?: string | null
}

export function TextField({ label, error, style, ...rest }: Props) {
  return (
    <View style={{ gap: 6 }}>
      <AppText variant="caption">{label}</AppText>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={Colors.textMuted}
        selectionColor={Colors.gold}
        {...rest}
        style={[styles.input, error ? { borderColor: Colors.ember } : null, style]}
      />
      {error ? (
        <AppText variant="caption" color={Colors.ember}>
          {error}
        </AppText>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  input: {
    minHeight: 50,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    backgroundColor: Colors.surface,
    color: Colors.text,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16
  }
})
