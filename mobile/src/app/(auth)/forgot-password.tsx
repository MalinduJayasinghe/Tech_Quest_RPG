import { useEffect, useState } from 'react'
import { KeyboardAvoidingView, View } from 'react-native'
import { Link, useRouter } from 'expo-router'
import { AuthHeader } from '@/components/ui/AuthHeader'
import { Banner } from '@/components/ui/Banner'
import { Button } from '@/components/ui/Button'
import { AppText } from '@/components/ui/AppText'
import { Screen } from '@/components/ui/Screen'
import { TextField } from '@/components/ui/TextField'
import { Colors } from '@/constants/theme'
import { useAppDispatch, useAppSelector } from '@/hooks/redux'
import { clearAuthError, requestPasswordReset } from '@/store/authSlice'

export default function ForgotPasswordScreen() {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const { submitting, error } = useAppSelector((s) => s.auth)
  const [email, setEmail] = useState('')
  const [localError, setLocalError] = useState<string | null>(null)

  useEffect(() => () => void dispatch(clearAuthError()), [dispatch])

  const submit = async () => {
    const address = email.trim()
    if (!address.includes('@')) {
      setLocalError('Enter the email address of your account')
      return
    }
    setLocalError(null)
    const result = await dispatch(requestPasswordReset(address))
    if (requestPasswordReset.fulfilled.match(result)) {
      router.push({ pathname: '/reset-password', params: { email: address } })
    }
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <Screen contentStyle={{ justifyContent: 'center', flexGrow: 1 }}>
        <AuthHeader subtitle="We will email you a 6-digit code to reset your password" />

        {error && !error.fieldErrors ? <Banner message={error.message} /> : null}

        <TextField
          label="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          onSubmitEditing={submit}
          error={localError ?? error?.fieldErrors?.email}
        />

        <Button title="Send reset code" onPress={submit} loading={submitting} variant="gold" />

        <View style={{ gap: 10, alignItems: 'center' }}>
          <Link href="/reset-password">
            <AppText variant="caption" color={Colors.violetSoft} style={{ fontWeight: '700' }}>
              I already have a code
            </AppText>
          </Link>
          <Link href="/login" replace>
            <AppText variant="caption" color={Colors.textMuted}>
              Back to sign in
            </AppText>
          </Link>
        </View>
      </Screen>
    </KeyboardAvoidingView>
  )
}
