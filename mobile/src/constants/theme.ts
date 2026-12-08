import { Platform } from 'react-native'

export const Colors = {
  ink: '#14121F',
  surface: '#1F1B30',
  raised: '#2A2540',
  line: '#3A3454',
  text: '#EFE6D2',
  textMuted: '#A59FB8',
  gold: '#F2B544',
  goldDeep: '#B9822A',
  violet: '#6B5CE7',
  violetSoft: '#A89CFF',
  mint: '#6FD3A8',
  ember: '#E8695B',
  parchment: '#F1E6CC',
  parchmentInk: '#2B2437',
  onAccent: '#FFFFFF',
  onGold: '#2B1B05'
} as const

export const Spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const
export const Radius = { sm: 8, md: 12, lg: 18, pill: 999 } as const

export const Fonts = {
  mono: Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' }) as string
}

export const TAB_BAR_HEIGHT = Platform.select({ ios: 84, default: 68 }) as number
