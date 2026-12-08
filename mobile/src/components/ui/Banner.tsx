import { View } from 'react-native'
import { AppText } from './AppText'
import { Colors, Radius } from '@/constants/theme'

export function Banner({ message, kind = 'error' }: { message: string; kind?: 'error' | 'info' }) {
  const color = kind === 'error' ? Colors.ember : Colors.violetSoft
  return (
    <View
      accessibilityRole="alert"
      style={{ borderWidth: 1.5, borderColor: color, borderRadius: Radius.md, padding: 12, backgroundColor: Colors.surface }}
    >
      <AppText variant="caption" color={color} style={{ fontWeight: '600' }}>
        {message}
      </AppText>
    </View>
  )
}
