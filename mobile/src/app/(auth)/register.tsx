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
import { clearAuthError, register } from '@/store/authSlice'

type Errors = { name?: string; email?: string; password?: string; confirm?: string }

export default function RegisterScreen() {
  const dispatch = useAppDispatch()
  const { submitting, error } = useAppSelector((s) => s.auth)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [localErrors, setLocalErrors] = useState<Errors>({})

  useEffect(() => () => void dispatch(clearAuthError()), [dispatch])

  const submit = () => {
    const errors: Errors = {}
    if (name.trim().length < 2) errors.name = 'Name must be at least 2 characters'
    if (!email.includes('@')) errors.email = 'Enter a valid email address'
    if (password.length < 8) errors.password = 'Password must be at least 8 characters'
    if (confirm !== password) errors.confirm = 'Passwords do not match'
    setLocalErrors(errors)
    if (Object.keys(errors).length) return
    dispatch(register({ name: name.trim(), email: email.trim(), password }))
  }

  const server = error?.fieldErrors

  return (
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        <Screen contentStyle={{ justifyContent: 'center', flexGrow: 1 }}>
          <AuthHeader subtitle="Create your hero and start your streak" />

          {error && !error.fieldErrors ? <Banner message={error.message} /> : null}

          <TextField label="Hero name" value={name} onChangeText={setName} autoComplete="name" error={localErrors.name ?? server?.name} />
          <TextField
              label="Email"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              error={localErrors.email ?? server?.email}
          />
          <TextField
              label="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoComplete="new-password"
              error={localErrors.password ?? server?.password}
          />
          <TextField
              label="Confirm password"
              value={confirm}
              onChangeText={setConfirm}
              secureTextEntry
              autoComplete="new-password"
              onSubmitEditing={submit}
              error={localErrors.confirm}
          />

          <Button title="Create account" onPress={submit} loading={submitting} variant="gold" />

          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6 }}>
            <AppText variant="caption">Already have a hero?</AppText>
            <Link href="/login" replace>
              <AppText variant="caption" color={Colors.violetSoft} style={{ fontWeight: '700' }}>
                Sign in
              </AppText>
            </Link>
          </View>
        </Screen>
      </KeyboardAvoidingView>
  )
}