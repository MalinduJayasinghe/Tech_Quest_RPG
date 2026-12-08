import { View } from 'react-native'
import { AppText } from '@/components/ui/AppText'
import { Colors } from '@/constants/theme'

export function LevelBadge({ level, size = 64 }: { level: number; size?: number }) {
  return (
    <View
      accessibilityLabel={`Level ${level}`}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: 3,
        borderColor: Colors.gold,
        backgroundColor: Colors.raised,
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <AppText style={{ fontSize: size * 0.4, fontWeight: '800', color: Colors.gold, lineHeight: size * 0.5 }}>{level}</AppText>
    </View>
  )
}
