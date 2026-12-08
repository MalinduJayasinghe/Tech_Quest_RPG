import { ActivityIndicator, View } from 'react-native'
import { AppText } from './AppText'
import { Button } from './Button'
import { Colors } from '@/constants/theme'

export function LoadingView({ label }: { label?: string }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14, backgroundColor: Colors.ink, padding: 24 }}>
      <ActivityIndicator size="large" color={Colors.gold} />
      {label ? <AppText variant="caption">{label}</AppText> : null}
    </View>
  )
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <View style={{ alignItems: 'center', gap: 14, padding: 24 }}>
      <AppText variant="heading" style={{ textAlign: 'center' }}>
        Something went wrong
      </AppText>
      <AppText variant="body" color={Colors.textMuted} style={{ textAlign: 'center' }}>
        {message}
      </AppText>
      {onRetry ? <Button title="Try again" onPress={onRetry} variant="secondary" /> : null}
    </View>
  )
}

interface EmptyProps {
  glyph: string
  title: string
  body: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({ glyph, title, body, actionLabel, onAction }: EmptyProps) {
  return (
    <View style={{ alignItems: 'center', gap: 10, padding: 24 }}>
      <AppText style={{ fontSize: 44 }}>{glyph}</AppText>
      <AppText variant="heading" style={{ textAlign: 'center' }}>
        {title}
      </AppText>
      <AppText variant="body" color={Colors.textMuted} style={{ textAlign: 'center' }}>
        {body}
      </AppText>
      {actionLabel && onAction ? <Button title={actionLabel} onPress={onAction} variant="gold" style={{ marginTop: 6 }} /> : null}
    </View>
  )
}
