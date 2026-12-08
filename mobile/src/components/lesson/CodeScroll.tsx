import { ScrollView, Text, View } from 'react-native'
import { Colors, Fonts, Radius } from '@/constants/theme'

export function CodeScroll({ code }: { code: string }) {
  return (
    <View
      style={{
        backgroundColor: Colors.parchment,
        borderRadius: Radius.md,
        borderLeftWidth: 5,
        borderLeftColor: Colors.goldDeep,
        paddingVertical: 12,
        paddingHorizontal: 14
      }}
    >
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <Text selectable style={{ fontFamily: Fonts.mono, fontSize: 14, lineHeight: 21, color: Colors.parchmentInk }}>
          {code}
        </Text>
      </ScrollView>
    </View>
  )
}
