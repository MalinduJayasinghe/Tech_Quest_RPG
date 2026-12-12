import { ScrollView, Text, View } from 'react-native'
import { AppText } from '@/components/ui/AppText'
import { Colors, Fonts, Radius } from '@/constants/theme'

/** A code example. When `output` is given, the text the program prints is shown under it. */
export function CodeScroll({ code, output }: { code: string; output?: string }) {
  return (
    <View style={{ gap: 8 }}>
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

      {output !== undefined ? (
        <View
          accessibilityLabel={`Output: ${output}`}
          style={{
            gap: 4,
            backgroundColor: Colors.surface,
            borderRadius: Radius.md,
            borderWidth: 1,
            borderColor: Colors.line,
            paddingVertical: 10,
            paddingHorizontal: 14
          }}
        >
          <AppText variant="caption" color={Colors.textMuted} style={{ fontWeight: '700' }}>
            OUTPUT
          </AppText>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <Text selectable style={{ fontFamily: Fonts.mono, fontSize: 14, lineHeight: 21, color: Colors.mint }}>
              {output}
            </Text>
          </ScrollView>
        </View>
      ) : null}
    </View>
  )
}
