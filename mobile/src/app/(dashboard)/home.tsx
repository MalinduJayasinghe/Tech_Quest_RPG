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
import { fetchReviewSummary } from '@/store/reviewSlice'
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
  const reviewSummary = useAppSelector((s) => s.review.summary)

  const load = useCallback(() => {
    dispatch(fetchPlayer())
    dispatch(fetchQuests())
    dispatch(fetchLearnMap())
    dispatch(fetchReviewSummary())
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
              Nothing is scheduled for today. Roll a quest on the Quest Board to get a new challenge.
            </AppText>
            <Button title="Roll a quest" variant="secondary" onPress={() => router.push('/quests')} />
          </Card>
        ) : (
          dueQuests.map((quest) => (
            <QuestCard key={quest.id} quest={quest} busy={quests.busyId === quest.id} onComplete={handleComplete} />
          ))
        )}
      </View>

      {reviewSummary && reviewSummary.due > 0 ? (
        <Card style={{ gap: 10, borderColor: Colors.ember }}>
          <AppText variant="caption" color={Colors.ember} style={{ fontWeight: '700' }}>
            Mistake Review
          </AppText>
          <AppText variant="heading">
            {reviewSummary.due} {reviewSummary.due === 1 ? 'challenge' : 'challenges'} to face again
          </AppText>
          <AppText variant="body" color={Colors.textMuted}>
            Answer each one correctly on two different days to master it and earn bonus XP.
          </AppText>
          <Button title="Start review" variant="gold" onPress={() => router.push('/review')} />
        </Card>
      ) : null}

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
