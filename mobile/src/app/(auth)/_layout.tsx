import { Redirect, Stack } from 'expo-router'
import { Colors } from '@/constants/theme'
import { useAppSelector } from '@/hooks/redux'

export default function AuthLayout() {
  const status = useAppSelector((s) => s.auth.status)
  if (status === 'authenticated') return <Redirect href="/home" />

  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.ink } }} />
}
