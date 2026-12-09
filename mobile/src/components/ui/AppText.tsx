import { StyleSheet, Text, type TextProps, type TextStyle } from 'react-native'
import { Colors, Fonts } from '@/constants/theme'

type Variant = 'title' | 'heading' | 'subheading' | 'body' | 'caption' | 'mono'

const variants: Record<Variant, TextStyle> = {
  title: { fontSize: 30, fontWeight: '800', letterSpacing: -0.5, lineHeight: 36 },
  heading: { fontSize: 21, fontWeight: '700', lineHeight: 27 },
  subheading: { fontSize: 17, fontWeight: '600', lineHeight: 23 },
  body: { fontSize: 16, fontWeight: '400', lineHeight: 24 },
  caption: { fontSize: 13, fontWeight: '500', lineHeight: 18 },
  mono: { fontSize: 14, fontFamily: Fonts.mono, lineHeight: 21 }
}

interface Props extends TextProps {
  variant?: Variant
  color?: string
}

function fittedLineHeight(variant: Variant, style: TextProps['style']): number | undefined {
  const custom = StyleSheet.flatten(style) as TextStyle | undefined
  if (!custom?.fontSize || custom.lineHeight !== undefined) return undefined
  const needed = Math.ceil(custom.fontSize * 1.3)
  return needed > (variants[variant].lineHeight ?? 0) ? needed : undefined
}

export function AppText({ variant = 'body', color, style, ...rest }: Props) {
  const defaultColor = variant === 'caption' ? Colors.textMuted : Colors.text
  const lineHeight = fittedLineHeight(variant, style)
  return <Text {...rest} style={[{ color: color ?? defaultColor }, variants[variant], lineHeight ? { lineHeight } : null, style]} />
}