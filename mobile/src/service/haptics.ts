import { Platform } from 'react-native'
import * as Haptics from 'expo-haptics'

const run = (action: () => Promise<void>) => {
  if (Platform.OS === 'web') return
  action().catch(() => {})
}

export const haptics = {
  tap: () => run(() => Haptics.selectionAsync()),
  success: () => run(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
  warning: () => run(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)),
  error: () => run(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error))
}
