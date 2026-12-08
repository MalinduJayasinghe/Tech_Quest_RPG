import { Text, type TextStyle } from 'react-native'
import { AppText } from './AppText'
import { Colors, Fonts } from '@/constants/theme'


const TOKEN = /(\*\*[^*]+\*\*|`[^`]+`)/g

const codeStyle: TextStyle = {
  fontFamily: Fonts.mono,
  color: Colors.gold,
  backgroundColor: Colors.raised
}

export function RichText({ children, color }: { children: string; color?: string }) {
  const parts = children.split(TOKEN).filter(Boolean)
  return (
    <AppText color={color}>
      {parts.map((part, i) => {
        if (part.startsWith('**')) {
          return (
            <Text key={i} style={{ fontWeight: '800' }}>
              {part.slice(2, -2)}
            </Text>
          )
        }
        if (part.startsWith('`')) {
          return (
            <Text key={i} style={codeStyle}>
              {` ${part.slice(1, -1)} `}
            </Text>
          )
        }
        return <Text key={i}>{part}</Text>
      })}
    </AppText>
  )
}
