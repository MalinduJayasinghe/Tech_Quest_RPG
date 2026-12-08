import { View } from 'react-native'
import { AppText } from './AppText'
import { Colors } from '@/constants/theme'

export function AuthHeader({ subtitle }: { subtitle: string }) {
  return (
    <View style={{ gap: 6, marginBottom: 8 }}>
      <AppText style={{ fontSize: 40 }}>⚔️</AppText>
      <AppText variant="title">
        Tech Quest RPG
      </AppText>
      <AppText variant="body" color={Colors.textMuted}>
        {subtitle}
      </AppText>
    </View>
  )
}
