import type { ReactNode } from 'react'
import { RefreshControl, ScrollView, View, type StyleProp, type ViewStyle } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Colors, Spacing } from '@/constants/theme'

interface Props {
  children: ReactNode
  scroll?: boolean
  onRefresh?: () => void
  refreshing?: boolean
  bottomSpace?: number
  contentStyle?: StyleProp<ViewStyle>
}

export function Screen({ children, scroll = true, onRefresh, refreshing = false, bottomSpace = 0, contentStyle }: Props) {
  const insets = useSafeAreaInsets()
  const padding = { paddingTop: insets.top + Spacing.lg, paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl + bottomSpace }

  if (!scroll) {
    return <View style={[{ flex: 1, backgroundColor: Colors.ink }, padding, contentStyle]}>{children}</View>
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: Colors.ink }}
      contentContainerStyle={[padding, { gap: Spacing.lg }, contentStyle]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.gold} colors={[Colors.gold]} />
        ) : undefined
      }
    >
      {children}
    </ScrollView>
  )
}
