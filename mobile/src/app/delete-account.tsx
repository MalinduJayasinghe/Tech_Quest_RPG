import { useEffect, useState } from 'react'
import { Alert, KeyboardAvoidingView, View } from 'react-native'
import { useRouter } from 'expo-router'
import { AppText } from '@/components/ui/AppText'
import { Banner } from '@/components/ui/Banner'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Screen } from '@/components/ui/Screen'
import { TextField } from '@/components/ui/TextField'
import { Colors } from '@/constants/theme'
import { useAppDispatch, useAppSelector } from '@/hooks/redux'
import { clearAuthError, deleteAccount } from '@/store/authSlice'
import { showNotice } from '@/store/uiSlice'

/**
 * Two confirmations: the player types their password, then confirms in a final dialog.
 * Deleting the account removes the player, quests, lesson progress and review pile for good.
 */
export default function DeleteAccountScreen() {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const player = useAppSelector((s) => s.player.data)
  const { submitting, error } = useAppSelector((s) => s.auth)
  const [password, setPassword] = useState('')
  const [localError, setLocalError] = useState<string | null>(null)

  useEffect(() => () => void dispatch(clearAuthError()), [dispatch])

  const runDelete = async () => {
    const result = await dispatch(deleteAccount(password))
    if (deleteAccount.fulfilled.match(result)) {
      dispatch(showNotice({ kind: 'xp', title: 'Account deleted', body: 'Your data has been removed' }))
      router.replace('/login')
    }
  }

  const submit = () => {
    if (!password) {
      setLocalError('Enter your password to confirm')
      return
    }
    setLocalError(null)
    Alert.alert(
      'Delete your account?',
      'Your hero, XP, quests, lesson progress and badges will be erased forever. This cannot be undone.',
      [
        { text: 'Keep my account', style: 'cancel' },
        { text: 'Delete forever', style: 'destructive', onPress: runDelete }
      ]
    )
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: Colors.ink }} behavior="padding">
      <Screen>
        <View style={{ gap: 6 }}>
          <AppText variant="title">Delete account</AppText>
          <AppText variant="body" color={Colors.textMuted}>
            {player ? `${player.name}, this ` : 'This '}
            permanently removes your account and everything in it.
          </AppText>
        </View>

        <Card style={{ gap: 6, borderColor: Colors.ember }}>
          <AppText variant="subheading" color={Colors.ember}>
            What will be deleted
          </AppText>
          <AppText variant="body">• Your hero, level, XP and streak</AppText>
          <AppText variant="body">• Every quest on your board</AppText>
          <AppText variant="body">• Lesson progress, stars and badges</AppText>
          <AppText variant="body">• Your Mistake Review pile</AppText>
        </Card>

        {error && !error.fieldErrors ? <Banner message={error.message} /> : null}

        <TextField
          label="Confirm with your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoComplete="current-password"
          onSubmitEditing={submit}
          error={localError ?? error?.fieldErrors?.password}
        />

        <Button title="Delete my account" variant="danger" onPress={submit} loading={submitting} />
        <Button title="Cancel" variant="secondary" onPress={() => router.back()} disabled={submitting} />
      </Screen>
    </KeyboardAvoidingView>
  )
}
