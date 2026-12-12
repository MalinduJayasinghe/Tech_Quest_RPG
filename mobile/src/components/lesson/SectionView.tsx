import { View } from 'react-native'
import { AppText } from '@/components/ui/AppText'
import { RichText } from '@/components/ui/RichText'
import { CodeScroll } from './CodeScroll'
import { Colors, Radius } from '@/constants/theme'
import type { LessonSection } from '@/types'

/** A tinted box with an emoji, used for tips and warnings. */
function Callout({ emoji, label, border, tint, children }: { emoji: string; label: string; border: string; tint: string; children: string }) {
  return (
    <View
      style={{
        gap: 6,
        padding: 14,
        borderRadius: Radius.md,
        borderWidth: 1.5,
        borderColor: border,
        backgroundColor: tint
      }}
    >
      <AppText variant="caption" color={border} style={{ fontWeight: '800', letterSpacing: 0.4 }}>
        {emoji} {label}
      </AppText>
      <RichText>{children}</RichText>
    </View>
  )
}

export function SectionView({ section }: { section: LessonSection }) {
  switch (section.type) {
    case 'heading':
      return (
        <View accessibilityRole="header" style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 }}>
          <View style={{ width: 4, alignSelf: 'stretch', borderRadius: 2, backgroundColor: Colors.gold }} />
          <AppText variant="heading" style={{ flex: 1 }}>
            {section.body}
          </AppText>
        </View>
      )
    case 'list':
      return (
        <View style={{ gap: 10 }}>
          {section.items.map((item, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: 10 }}>
              <AppText color={Colors.gold} style={{ width: 14, lineHeight: 27 }}>
                •
              </AppText>
              <View style={{ flex: 1 }}>
                <RichText>{item}</RichText>
              </View>
            </View>
          ))}
        </View>
      )
    case 'code':
      return <CodeScroll code={section.body} output={section.output} />
    case 'tip':
      return (
        <Callout emoji="💡" label="TIP" border={Colors.violetSoft} tint="rgba(107,92,231,0.12)">
          {section.body}
        </Callout>
      )
    case 'warning':
      return (
        <Callout emoji="⚠️" label="WATCH OUT" border={Colors.ember} tint="rgba(232,105,91,0.10)">
          {section.body}
        </Callout>
      )
    default:
      return <RichText>{section.body}</RichText>
  }
}
