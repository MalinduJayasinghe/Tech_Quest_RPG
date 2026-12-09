import { Platform } from 'react-native'
import Constants, { ExecutionEnvironment } from 'expo-constants'

type NotificationsModule = typeof import('expo-notifications')

const CHANNEL_ID = 'daily-reminder'

/** Expo Go on Android does not ship the native code expo-notifications needs. */
const isExpoGoAndroid = Platform.OS === 'android' && Constants.executionEnvironment === ExecutionEnvironment.StoreClient

let cached: NotificationsModule | null | undefined

/**
 * Loads expo-notifications only when the device can run it, so the rest of the app keeps
 * working in Expo Go, on the web, or anywhere the native module is missing.
 * Reminders work in the installed app (APK or development build).
 */
function getNotifications(): NotificationsModule | null {
  if (cached !== undefined) return cached
  cached = null
  if (Platform.OS === 'web' || isExpoGoAndroid) return cached
  try {
    const module = require('expo-notifications') as NotificationsModule
    module.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: false,
        shouldSetBadge: false
      })
    })
    cached = module
  } catch {
    cached = null // native module missing: reminders are simply unavailable
  }
  return cached
}

getNotifications() // register the foreground handler as early as possible

function requireNotifications(): NotificationsModule {
  const Notifications = getNotifications()
  if (!Notifications) {
    throw new Error(
        Platform.OS === 'web'
            ? 'Reminders are only available in the mobile app.'
            : 'Reminders are not available in Expo Go. Install the APK (or a development build) to use them.'
    )
  }
  return Notifications
}

/** Asks for permission if needed, then schedules one repeating local notification. */
export async function scheduleDailyReminder(hour: number, minute: number): Promise<void> {
  const Notifications = requireNotifications()

  const current = await Notifications.getPermissionsAsync()
  const permission = current.granted ? current : await Notifications.requestPermissionsAsync()
  if (!permission.granted) {
    throw new Error('Notifications are turned off for Tech Quest RPG. Allow them in your phone settings to get reminders.')
  }

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: 'Daily reminder',
      importance: Notifications.AndroidImportance.DEFAULT
    })
  }

  await Notifications.cancelAllScheduledNotificationsAsync()
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Your quests are waiting',
      body: 'A few minutes of Java today keeps your streak alive.'
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour,
      minute,
      ...(Platform.OS === 'android' ? { channelId: CHANNEL_ID } : {})
    }
  })
}

export async function cancelDailyReminder(): Promise<void> {
  const Notifications = getNotifications()
  if (!Notifications) return
  await Notifications.cancelAllScheduledNotificationsAsync()
}