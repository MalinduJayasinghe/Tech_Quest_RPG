import { useCallback } from 'react'
import { Alert, Switch, View } from 'react-native'
import { useFocusEffect } from 'expo-router'
import { AchievementCard } from '@/components/game/AchievementCard'
import { LevelBadge } from '@/components/game/LevelBadge'
import { AppText } from '@/components/ui/AppText'
import { Banner } from '@/components/ui/Banner'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Chip } from '@/components/ui/Chip'
import { Screen } from '@/components/ui/Screen'
import { LoadingView } from '@/components/ui/States'
import { Colors } from '@/constants/theme'
import { useAppDispatch, useAppSelector } from '@/hooks/redux'
import { fetchAchievements } from '@/store/achievementsSlice'
import { logout } from '@/store/authSlice'
import { fetchPlayer } from '@/store/playerSlice'
import { fetchQuests } from '@/store/questsSlice'
import { saveReminder } from '@/store/settingsSlice'
import { formatTime } from '@/utils/date'

const REMINDER_TIMES = [
  { hour: 8, minute: 0 },
  { hour: 12, minute: 30 },
  { hour: 18, minute: 0 },
  { hour: 20, minute: 0 },
  { hour: 21, minute: 30 }
]

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <Card style={{ flex: 1, minWidth: '45%', gap: 2 }}>
      <AppText variant="heading" color={Colors.gold}>
        {value}
      </AppText>
      <AppText variant="caption">{label}</AppText>
    </Card>
  )
}

export default function ProfileScreen() {
  const dispatch = useAppDispatch()
  const player = useAppSelector((s) => s.player.data)
  const quests = useAppSelector((s) => s.quests.items)
  const { reminder, saving, error } = useAppSelector((s) => s.settings)
  const badges = useAppSelector((s) => s.achievements)

  useFocusEffect(
    useCallback(() => {
      dispatch(fetchPlayer())
      dispatch(fetchQuests())
      dispatch(fetchAchievements())
    }, [dispatch])
  )

  if (!player) return <LoadingView />

  const totalCheckIns = quests.reduce((sum, q) => sum + q.totalCompletions, 0)
  const unlockedBadges = badges.items.filter((a) => a.unlocked).length

  const confirmLogout = () =>
    Alert.alert('Sign out?', 'Your progress is saved to your account.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: () => dispatch(logout()) }
    ])

  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <LevelBadge level={player.level} size={72} />
        <View style={{ flex: 1 }}>
          <AppText variant="title" numberOfLines={1}>
            {player.name}
          </AppText>
          <AppText variant="body" color={Colors.gold}>
            {player.title}
          </AppText>
          <AppText variant="caption">{player.email}</AppText>
        </View>
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        <Stat label="Total XP" value={player.xp} />
        <Stat label="Current streak" value={`${player.streak.current} days`} />
        <Stat label="Longest streak" value={`${player.streak.longest} days`} />
        <Stat label="Quest check-ins" value={totalCheckIns} />
      </View>

      <View style={{ gap: 10 }}>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <AppText variant="heading">Achievements</AppText>
          {badges.items.length ? (
            <AppText variant="caption">
              {unlockedBadges} / {badges.items.length} unlocked
            </AppText>
          ) : null}
        </View>
        {badges.status === 'failed' && !badges.loaded ? <Banner message={badges.error?.message ?? 'Could not load your badges'} /> : null}
        {badges.status === 'loading' && !badges.loaded ? <AppText variant="caption">Polishing the trophies…</AppText> : null}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          {badges.items.map((achievement) => (
            <AchievementCard key={achievement.id} achievement={achievement} />
          ))}
        </View>
      </View>

      <Card style={{ gap: 14 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <View style={{ flex: 1, gap: 2 }}>
            <AppText variant="subheading">Daily reminder</AppText>
            <AppText variant="caption">
              {reminder.enabled ? `Every day at ${formatTime(reminder.hour, reminder.minute)}` : 'Get a nudge to keep your streak alive'}
            </AppText>
          </View>
          <Switch
            accessibilityLabel="Daily reminder"
            value={reminder.enabled}
            disabled={saving}
            onValueChange={(enabled) => {
              dispatch(saveReminder({ ...reminder, enabled }))
            }}
            trackColor={{ false: Colors.raised, true: Colors.goldDeep }}
            thumbColor={reminder.enabled ? Colors.gold : Colors.textMuted}
          />
        </View>

        {reminder.enabled ? (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {REMINDER_TIMES.map((t) => (
              <Chip
                key={`${t.hour}:${t.minute}`}
                label={formatTime(t.hour, t.minute)}
                selected={reminder.hour === t.hour && reminder.minute === t.minute}
                disabled={saving}
                onPress={() => dispatch(saveReminder({ enabled: true, hour: t.hour, minute: t.minute }))}
              />
            ))}
          </View>
        ) : null}

        {error ? <Banner message={error} /> : null}
      </Card>

      <Button title="Sign out" variant="danger" onPress={confirmLogout} />
    </Screen>
  )
}
