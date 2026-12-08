import { useCallback } from 'react'
import { View } from 'react-native'
import { useFocusEffect, useRouter } from 'expo-router'
import { PlayerHero } from '@/components/game/PlayerHero'
import { QuestCard } from '@/components/quest/QuestCard'
import { AppText } from '@/components/ui/AppText'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Screen } from '@/components/ui/Screen'
import { ErrorState, LoadingView } from '@/components/ui/States'
import { Colors } from '@/constants/theme'
import { useAppDispatch, useAppSelector } from '@/hooks/redux'
import { haptics } from '@/service/haptics'
import { fetchLearnMap, selectNextLesson } from '@/store/learnSlice'
import { fetchPlayer } from '@/store/playerSlice'
import { completeQuest, fetchQuests, selectDueQuests } from '@/store/questsSlice'

export default function HomeScreen() {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const player = useAppSelector((s) => s.player.data)
  const playerError = useAppSelector((s) => s.player.error)
  const dueQuests = useAppSelector(selectDueQuests)
  const quests = useAppSelector((s) => s.quests)
  const learnLoaded = useAppSelector((s) => s.learn.loaded)
  const nextLesson = useAppSelector(selectNextLesson)

  const load = useCallback(() => {
    dispatch(fetchPlayer())
    dispatch(fetchQuests())
    dispatch(fetchLearnMap())
  }, [dispatch])

  useFocusEffect(load)

  const handleComplete = useCallback(
    async (id: string) => {
      haptics.tap()
      const result = await dispatch(completeQuest(id))
      if (completeQuest.fulfilled.match(result)) haptics.success()
      else haptics.error()
    },
    [dispatch]
  )

  const openQuest = useCallback(
    (id: string) => router.push({ pathname: '/quest-form', params: { id } }),
    [router]
  )

  if (!player) {
    return playerError ? (
      <Screen>
        <ErrorState message={playerError.message} onRetry={load} />
      </Screen>
    ) : (
      <LoadingView />
    )
  }

  const doneToday = dueQuests.filter((q) => q.completedToday).length
  const refreshing = quests.status === 'loading' && quests.loaded

  return (
    <Screen onRefresh={load} refreshing={refreshing}>
      <PlayerHero player={player} />

      <View style={{ gap: 12 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <AppText variant="heading">Today's quests</AppText>
          {dueQuests.length > 0 ? (
            <AppText variant="caption" color={Colors.gold}>
              {doneToday} of {dueQuests.length} done
            </AppText>
          ) : null}
        </View>

        {!quests.loaded && quests.status === 'loading' ? (
          <LoadingView />
        ) : quests.error && !quests.loaded ? (
          <ErrorState message={quests.error.message} onRetry={load} />
        ) : dueQuests.length === 0 ? (
          <Card style={{ gap: 12, alignItems: 'flex-start' }}>
            <AppText variant="body" color={Colors.textMuted}>
              Nothing is scheduled for today. Add a quest to build a habit, like "Review yesterday's lesson".
            </AppText>
            <Button title="Add a quest" variant="secondary" onPress={() => router.push('/quest-form')} />
          </Card>
        ) : (
          dueQuests.map((quest) => (
            <QuestCard key={quest.id} quest={quest} busy={quests.busyId === quest.id} onComplete={handleComplete} onOpen={openQuest} />
          ))
        )}
      </View>

      {learnLoaded ? (
        <Card style={{ gap: 10, borderColor: nextLesson ? Colors.gold : Colors.line }}>
          {nextLesson ? (
            <>
              <AppText variant="caption" color={Colors.gold} style={{ fontWeight: '700' }}>
                Next lesson
              </AppText>
              <AppText variant="heading">{nextLesson.title}</AppText>
              <AppText variant="body" color={Colors.textMuted}>
                {nextLesson.summary}
              </AppText>
              <Button
                title={nextLesson.solvedCount > 0 ? 'Continue lesson' : 'Start lesson'}
                variant="gold"
                onPress={() => router.push({ pathname: '/lesson/[lessonId]', params: { lessonId: nextLesson.id } })}
              />
            </>
          ) : (
            <>
              <AppText variant="heading">Every lesson cleared</AppText>
              <AppText variant="body" color={Colors.textMuted}>
                You finished everything available. Replay a lesson any time from the Learn tab.
              </AppText>
            </>
          )}
        </Card>
      ) : null}
    </Screen>
  )
}
