import { Redirect } from 'expo-router'
import { LoadingView } from '@/components/ui/States'
import { useAppSelector } from '@/hooks/redux'

export default function IndexScreen() {
  const status = useAppSelector((s) => s.auth.status)

  if (status === 'authenticated') return <Redirect href="/home" />
  if (status === 'unauthenticated') return <Redirect href="/login" />
  return <LoadingView label="Preparing your adventure…" />
}
