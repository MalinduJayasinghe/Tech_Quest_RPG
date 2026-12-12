import { Text, View, type TextStyle } from 'react-native'
import { AppText } from './AppText'
import { Colors, Fonts } from '@/constants/theme'

const TOKEN = /(\*\*[^*]+\*\*|`[^`]+`)/g
const NBSP = '\u00A0' // a space that never breaks across lines, so a code chip stays in one piece

const codeStyle: TextStyle = {
  fontFamily: Fonts.mono,
  fontSize: 14.5,
  color: Colors.gold,
  backgroundColor: Colors.raised
}

/** Padding around a code chip is skipped next to punctuation, so "`+`, `-`" does not get gaps. */
const NO_PAD_BEFORE = /[(\["']$/
const NO_PAD_AFTER = /^[,.;:!?)\]"']/

function renderParts(text: string) {
  const parts = text.split(TOKEN).filter(Boolean)
  return parts.map((part, i) => {
    if (part.startsWith('**')) {
      return (
        <Text key={i} style={{ fontWeight: '800', color: Colors.text }}>
          {part.slice(2, -2)}
        </Text>
      )
    }
    if (part.startsWith('`')) {
      const before = i > 0 && !NO_PAD_BEFORE.test(parts[i - 1]) ? NBSP : ''
      const after = parts[i + 1] === undefined || !NO_PAD_AFTER.test(parts[i + 1]) ? NBSP : ''
      return (
        <Text key={i} style={codeStyle}>
          {`${before}${part.slice(1, -1)}${after}`}
        </Text>
      )
    }
    return <Text key={i}>{part}</Text>
  })
}

/**
 * Text with **bold** and `code`. A blank line starts a new paragraph, and paragraphs are spaced
 * apart so longer explanations stay easy to read.
 */
export function RichText({ children, color }: { children: string; color?: string }) {
  const paragraphs = children.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean)
  return (
    <View style={{ gap: 12 }}>
      {paragraphs.map((paragraph, i) => (
        <AppText key={i} color={color} style={{ lineHeight: 27 }}>
          {renderParts(paragraph)}
        </AppText>
      ))}
    </View>
  )
}
