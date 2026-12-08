import { View, type ViewProps } from 'react-native'
import { Colors, Radius } from '@/constants/theme'

export function Card({ style, ...rest }: ViewProps) {
  return (
    <View
      {...rest}
      style={[
        { backgroundColor: Colors.surface, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.line, padding: 16 },
        style
      ]}
    />
  )
}
