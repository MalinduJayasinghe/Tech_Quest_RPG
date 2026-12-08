import type { ReactElement } from 'react'
import { View } from 'react-native'
import { AppText } from '@/components/ui/AppText'
import { RichText } from '@/components/ui/RichText'
import { CodeScroll } from './CodeScroll'
import { Colors, Radius } from '@/constants/theme'
import type { LessonSection } from '@/types'

const renderers: Record<LessonSection['type'], (body: string) => ReactElement> = {
  text: (body) => <RichText>{body}</RichText>,
  code: (body) => <CodeScroll code={body} />,
  tip: (body) => (
    <View
      style={{
        flexDirection: 'row',
        gap: 10,
        padding: 14,
        borderRadius: Radius.md,
        borderWidth: 1.5,
        borderColor: Colors.violet,
        backgroundColor: 'rgba(107,92,231,0.12)'
      }}
    >
      <AppText>💡</AppText>
      <View style={{ flex: 1 }}>
        <RichText>{body}</RichText>
      </View>
    </View>
  )
}

export function SectionView({ section }: { section: LessonSection }) {
  return renderers[section.type](section.body)
}
