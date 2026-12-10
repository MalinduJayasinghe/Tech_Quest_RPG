import { useEffect, useState } from 'react'
import { KeyboardAvoidingView, View } from 'react-native'
import { Link } from 'expo-router'
import { AuthHeader } from '@/components/ui/AuthHeader'
import { Banner } from '@/components/ui/Banner'
import { Button } from '@/components/ui/Button'
import { AppText } from '@/components/ui/AppText'
import { Screen } from '@/components/ui/Screen'
import { TextField } from '@/components/ui/TextField'
import { Colors } from '@/constants/theme'
import { useAppDispatch, useAppSelector } from '@/hooks/redux'
import { clearAuthError, login } from '@/store/authSlice'

export default function LoginScreen() {
  const dispatch = useAppDispatch()
  const { submitting, error } = useAppSelector((s) => s.auth)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [localErrors, setLocalErrors] = useState<{ email?: string; password?: string }>({})

  useEffect(() => () => void dispatch(clearAuthError()), [dispatch])

  const submit = () => {
    const errors: { email?: string; password?: string } = {}
    if (!email.includes('@')) errors.email = 'Enter your email address'
    if (!password) errors.password = 'Enter your password'
    setLocalErrors(errors)
    if (Object.keys(errors).length) return
    dispatch(login({ email: email.trim(), password }))
  }

  return (
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        <Screen contentStyle={{ justifyContent: 'center', flexGrow: 1 }}>
          <AuthHeader subtitle="Sign in to continue your quest" />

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
              label="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoComplete="current-password"
              onSubmitEditing={submit}
              error={localErrors.password ?? error?.fieldErrors?.password}
          />

          <View style={{ alignItems: 'flex-end' }}>
            <Link href="/forgot-password">
              <AppText variant="caption" color={Colors.violetSoft} style={{ fontWeight: '700' }}>
                Forgot password?
              </AppText>
            </Link>
          </View>

          <Button title="Sign in" onPress={submit} loading={submitting} variant="gold" />

          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6 }}>
            <AppText variant="caption">New adventurer?</AppText>
            <Link href="/register" replace>
              <AppText variant="caption" color={Colors.violetSoft} style={{ fontWeight: '700' }}>
                Create an account
              </AppText>
            </Link>
          </View>
        </Screen>
      </KeyboardAvoidingView>
  )
}