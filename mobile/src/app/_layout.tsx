import { useEffect } from 'react'
import { Stack, type ErrorBoundaryProps } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { Provider } from 'react-redux'
import { Colors } from '@/constants/theme'
import { store } from '@/store'
import { bootstrapAuth } from '@/store/authSlice'
import { loadSettings } from '@/store/settingsSlice'
import { NoticeHost } from '@/components/ui/NoticeHost'
import { Button } from '@/components/ui/Button'
import { AppText } from '@/components/ui/AppText'
import { View } from 'react-native'

export function ErrorBoundary({ retry }: ErrorBoundaryProps) {
  return (
    <View style={{ flex: 1, backgroundColor: Colors.ink, justifyContent: 'center', padding: 24, gap: 14 }}>
      <AppText style={{ fontSize: 48 }}>🐉</AppText>
      <AppText variant="title">A bug escaped!</AppText>
      <AppText variant="body" color={Colors.textMuted}>
        Something went wrong on this screen. Your progress is saved on your account.
      </AppText>
      <Button title="Try again" variant="gold" onPress={retry} />
    </View>
  )
}

function Bootstrap() {
  useEffect(() => {
    store.dispatch(bootstrapAuth())
    store.dispatch(loadSettings())
  }, [])
  return null
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <StatusBar style="light" />
      <Bootstrap />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.ink } }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(dashboard)" />
        <Stack.Screen name="lesson/[lessonId]" options={{ gestureEnabled: false }} />
        <Stack.Screen name="quest-form" options={{ presentation: 'modal' }} />
      </Stack>
      <NoticeHost />
    </Provider>
  )
}
