import { useState } from 'react'
import { Pressable, StyleSheet, TextInput, View, type TextInputProps } from 'react-native'
import { AppText } from './AppText'
import { Colors, Radius } from '@/constants/theme'

interface Props extends TextInputProps {
  label: string
  error?: string | null
}

/** A labelled input. Password fields (secureTextEntry) get a Show / Hide button. */
export function TextField({ label, error, style, secureTextEntry, ...rest }: Props) {
  const isPassword = Boolean(secureTextEntry)
  const [hidden, setHidden] = useState(true)

  return (
    <View style={{ gap: 6 }}>
      <AppText variant="caption">{label}</AppText>
      <View>
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor={Colors.textMuted}
          selectionColor={Colors.gold}
          {...rest}
          secureTextEntry={isPassword && hidden}
          style={[styles.input, isPassword ? { paddingRight: 72 } : null, error ? { borderColor: Colors.ember } : null, style]}
        />
        {isPassword ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={hidden ? `Show ${label.toLowerCase()}` : `Hide ${label.toLowerCase()}`}
            onPress={() => setHidden((h) => !h)}
            hitSlop={8}
            style={styles.toggle}
          >
            <AppText variant="caption" color={Colors.violetSoft} style={{ fontWeight: '700' }}>
              {hidden ? 'Show' : 'Hide'}
            </AppText>
          </Pressable>
        ) : null}
      </View>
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
  },
  toggle: {
    position: 'absolute',
    right: 14,
    top: 0,
    bottom: 0,
    justifyContent: 'center'
  }
})
