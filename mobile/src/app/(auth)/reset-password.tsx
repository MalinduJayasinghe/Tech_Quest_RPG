import { useEffect, useState } from 'react'
import { KeyboardAvoidingView, View } from 'react-native'
import { Link, useLocalSearchParams, useRouter } from 'expo-router'
import { AuthHeader } from '@/components/ui/AuthHeader'
import { Banner } from '@/components/ui/Banner'
import { Button } from '@/components/ui/Button'
import { AppText } from '@/components/ui/AppText'
import { Screen } from '@/components/ui/Screen'
import { TextField } from '@/components/ui/TextField'
import { Colors } from '@/constants/theme'
import { useAppDispatch, useAppSelector } from '@/hooks/redux'
import { clearAuthError, resetPassword } from '@/store/authSlice'
import { showNotice } from '@/store/uiSlice'

type Errors = { email?: string; code?: string; password?: string; confirm?: string }

export default function ResetPasswordScreen() {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const params = useLocalSearchParams<{ email?: string }>()
  const { submitting, error } = useAppSelector((s) => s.auth)
  const [email, setEmail] = useState(params.email ?? '')
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [localErrors, setLocalErrors] = useState<Errors>({})

  useEffect(() => () => void dispatch(clearAuthError()), [dispatch])

  const submit = async () => {
    const errors: Errors = {}
    if (!email.includes('@')) errors.email = 'Enter the email address of your account'
    if (!/^\d{6}$/.test(code.trim())) errors.code = 'The code is 6 digits'
    if (password.length < 8) errors.password = 'Password must be at least 8 characters'
    if (confirm !== password) errors.confirm = 'Passwords do not match'
    setLocalErrors(errors)
    if (Object.keys(errors).length) return

    const result = await dispatch(resetPassword({ email: email.trim(), code: code.trim(), password }))
    if (resetPassword.fulfilled.match(result)) {
      dispatch(showNotice({ kind: 'xp', title: 'Password updated', body: 'Sign in with your new password' }))
      router.replace('/login')
    }
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <Screen contentStyle={{ justifyContent: 'center', flexGrow: 1 }}>
        <AuthHeader subtitle="Enter the code from your email and choose a new password" />

        {error && !error.fieldErrors ? <Banner message={error.message} /> : null}

        <TextField
          label="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          error={localErrors.email ?? error?.fieldErrors?.email}
        />
        <TextField
          label="6-digit code"
          value={code}
          onChangeText={(text) => setCode(text.replace(/\D/g, '').slice(0, 6))}
          keyboardType="number-pad"
          maxLength={6}
          error={localErrors.code ?? error?.fieldErrors?.code}
        />
        <TextField
          label="New password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoComplete="new-password"
          error={localErrors.password ?? error?.fieldErrors?.password}
        />
        <TextField
          label="Confirm new password"
          value={confirm}
          onChangeText={setConfirm}
          secureTextEntry
          autoComplete="new-password"
          onSubmitEditing={submit}
          error={localErrors.confirm}
        />

        <Button title="Reset password" onPress={submit} loading={submitting} variant="gold" />

        <View style={{ gap: 10, alignItems: 'center' }}>
          <Link href="/forgot-password" replace>
            <AppText variant="caption" color={Colors.violetSoft} style={{ fontWeight: '700' }}>
              Send me a new code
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
