import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { Alert, KeyboardAvoidingView, Pressable, ScrollView, View } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { getChallengeRenderer } from '@/components/challenges/registry'
import { CodeScroll } from '@/components/lesson/CodeScroll'
import { SectionView } from '@/components/lesson/SectionView'
import { AppText } from '@/components/ui/AppText'
import { Banner } from '@/components/ui/Banner'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { RichText } from '@/components/ui/RichText'
import { ErrorState, LoadingView } from '@/components/ui/States'
import { Colors, Spacing } from '@/constants/theme'
import { useAppDispatch, useAppSelector } from '@/hooks/redux'
import { haptics } from '@/service/haptics'
import { clearCurrentLesson, fetchLesson, submitAnswer } from '@/store/learnSlice'
import type { Answer, LevelUp } from '@/types'

type Phase = 'learn' | 'challenge' | 'done'

interface Feedback {
  correct: boolean
  explanation: string | null
  xpGained: number
}

interface Summary {
  xp: number
  bonus: number
  mistakes: number
  stars: number | null
  levelUp: LevelUp | null
}

const emptySummary: Summary = { xp: 0, bonus: 0, mistakes: 0, stars: null, levelUp: null }

function Frame({ title, progress, onClose, footer, children }: { title: string; progress?: number; onClose: () => void; footer: ReactNode; children: ReactNode }) {
  const insets = useSafeAreaInsets()
  return (
      <KeyboardAvoidingView style={{ flex: 1, backgroundColor: Colors.ink }} behavior="padding">
        <View style={{ paddingTop: insets.top + Spacing.sm, paddingHorizontal: Spacing.lg, gap: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Pressable accessibilityRole="button" accessibilityLabel="Leave lesson" onPress={onClose} hitSlop={12}>
              <AppText style={{ fontSize: 22 }} color={Colors.textMuted}>
                ✕
              </AppText>
            </Pressable>
            <AppText variant="subheading" numberOfLines={1} style={{ flex: 1 }}>
              {title}
            </AppText>
          </View>
          {progress !== undefined ? <ProgressBar value={progress} color={Colors.mint} height={8} /> : null}
        </View>

        <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ padding: Spacing.lg, gap: Spacing.lg }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>

        <View style={{ padding: Spacing.lg, paddingBottom: insets.bottom + Spacing.lg, gap: 10, borderTopWidth: 1, borderTopColor: Colors.line, backgroundColor: Colors.surface }}>
          {footer}
        </View>
      </KeyboardAvoidingView>
  )
}

export default function LessonRoute() {
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>()
  return <LessonScreen key={lessonId} lessonId={lessonId} />
}

function LessonScreen({ lessonId }: { lessonId: string }) {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const { current, currentStatus, currentError, realms } = useAppSelector((s) => s.learn)

  const [phase, setPhase] = useState<Phase>('learn')
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState<Answer | null>(null)
  const [lastWrong, setLastWrong] = useState<Answer | null>(null)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [summary, setSummary] = useState<Summary>(emptySummary)

  const load = useCallback(() => {
    if (lessonId) dispatch(fetchLesson(lessonId))
  }, [dispatch, lessonId])

  useEffect(() => {
    load()
    return () => {
      dispatch(clearCurrentLesson())
    }
  }, [load, dispatch])

  const leave = () => router.back()

  const confirmLeave = () => {
    if (phase !== 'challenge') return leave()
    Alert.alert('Leave this lesson?', 'Challenges you already solved are saved.', [
      { text: 'Keep going', style: 'cancel' },
      { text: 'Leave', style: 'destructive', onPress: leave }
    ])
  }

  if (currentStatus === 'failed') {
    return (
        <Frame title="Lesson" onClose={leave} footer={<Button title="Back to the map" variant="secondary" onPress={leave} />}>
          <ErrorState message={currentError?.message ?? 'Could not open this lesson'} onRetry={load} />
        </Frame>
    )
  }
  if (!current) return <LoadingView label="Opening the scroll…" />

  const { lesson, progress } = current
  const total = lesson.challenges.length
  const challenge = lesson.challenges[index]
  const realmIndex = realms.findIndex((r) => r.id === lesson.realmId)
  const nextLessonId = realms[realmIndex]?.lessons[lesson.order]?.id ?? realms[realmIndex + 1]?.lessons[0]?.id

  const startChallenges = () => {
    const firstUnsolved = lesson.challenges.findIndex((c) => !progress.solved.includes(c.id))
    setIndex(progress.completed || firstUnsolved < 0 ? 0 : firstUnsolved)
    setPhase('challenge')
  }

  const check = async () => {
    if (answer === null || submitting) return
    setSubmitting(true)
    setSubmitError(null)
    const result = await dispatch(submitAnswer({ lessonId: lesson.id, challengeId: challenge.id, answer }))
    setSubmitting(false)

    if (submitAnswer.rejected.match(result)) {
      setSubmitError(result.payload?.message ?? 'Could not check your answer')
      return
    }

    const r = result.payload
    if (r.correct) {
      haptics.success()
      setFeedback({ correct: true, explanation: r.explanation, xpGained: r.xpGained })
      setSummary((prev) => ({
        ...prev,
        xp: prev.xp + r.xpGained,
        bonus: prev.bonus + r.bonusXp,
        stars: r.stars ?? prev.stars,
        levelUp: r.levelUp ?? prev.levelUp
      }))
    } else {
      haptics.error()
      setLastWrong(answer)
      setFeedback({ correct: false, explanation: null, xpGained: 0 })
      setSummary((prev) => ({ ...prev, mistakes: prev.mistakes + 1 }))
    }
  }

  const next = () => {
    setFeedback(null)
    setLastWrong(null)
    setAnswer(null)
    if (index + 1 < total) setIndex(index + 1)
    else setPhase('done')
  }

  if (phase === 'learn') {
    return (
        <Frame title={lesson.title} onClose={leave} footer={<Button title="Start challenges" variant="gold" onPress={startChallenges} />}>
          <View style={{ gap: 6 }}>
            <AppText variant="title">{lesson.title}</AppText>
            <AppText variant="body" color={Colors.textMuted}>
              {lesson.summary}
            </AppText>
          </View>
          {lesson.sections.map((section, i) => (
              <SectionView key={i} section={section} />
          ))}
          <AppText variant="caption">
            {total} challenges · +{lesson.xpBonus} XP bonus for finishing
          </AppText>
        </Frame>
    )
  }

  if (phase === 'done') {
    const practice = summary.xp === 0 && summary.bonus === 0
    const stars = summary.stars ?? (progress.completed ? progress.stars : 0)
    return (
        <Frame
            title={lesson.title}
            onClose={leave}
            footer={
              <>
                {nextLessonId ? (
                    <Button
                        title="Next lesson"
                        variant="gold"
                        onPress={() => router.replace({ pathname: '/lesson/[lessonId]', params: { lessonId: nextLessonId } })}
                    />
                ) : null}
                <Button title="Back to the map" variant="secondary" onPress={leave} />
              </>
            }
        >
          <View style={{ alignItems: 'center', gap: 10, paddingVertical: Spacing.xl }}>
            <AppText style={{ fontSize: 56 }}>{stars > 0 ? '⭐'.repeat(stars) : '🏁'}</AppText>
            <AppText variant="title" style={{ textAlign: 'center' }}>
              {practice ? 'Practice complete' : 'Lesson complete!'}
            </AppText>
            <AppText variant="body" color={Colors.textMuted} style={{ textAlign: 'center' }}>
              {practice
                  ? 'You already earned the XP for this lesson, so replays are just for practice.'
                  : summary.mistakes === 0
                      ? 'A flawless run.'
                      : `${summary.mistakes} ${summary.mistakes === 1 ? 'mistake' : 'mistakes'} along the way.`}
            </AppText>
          </View>

          {!practice ? (
              <Card style={{ gap: 8, borderColor: Colors.goldDeep }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <AppText variant="body">Challenges</AppText>
                  <AppText variant="body" color={Colors.gold}>
                    +{summary.xp} XP
                  </AppText>
                </View>
                {summary.bonus > 0 ? (
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                      <AppText variant="body">Lesson bonus</AppText>
                      <AppText variant="body" color={Colors.gold}>
                        +{summary.bonus} XP
                      </AppText>
                    </View>
                ) : null}
              </Card>
          ) : null}

          {summary.levelUp ? (
              <Card style={{ gap: 4, borderColor: Colors.gold }}>
                <AppText variant="heading" color={Colors.gold}>
                  Level {summary.levelUp.to}!
                </AppText>
                <AppText variant="body">You are now a {summary.levelUp.title}.</AppText>
              </Card>
          ) : null}
        </Frame>
    )
  }

  const Renderer = getChallengeRenderer(challenge.type)
  const solved = feedback?.correct === true

  return (
      <Frame
          title={lesson.title}
          progress={(index + (solved ? 1 : 0)) / total}
          onClose={confirmLeave}
          footer={
            <>
              {submitError ? <Banner message={submitError} /> : null}

              {feedback ? (
                  <View
                      accessibilityLiveRegion="polite"
                      style={{
                        gap: 6,
                        padding: 14,
                        borderRadius: 12,
                        borderWidth: 1.5,
                        borderColor: feedback.correct ? Colors.mint : Colors.ember,
                        backgroundColor: feedback.correct ? 'rgba(111,211,168,0.10)' : 'rgba(232,105,91,0.10)'
                      }}
                  >
                    <AppText variant="subheading" color={feedback.correct ? Colors.mint : Colors.ember}>
                      {feedback.correct ? (feedback.xpGained > 0 ? `Correct! +${feedback.xpGained} XP` : 'Correct!') : 'Not quite'}
                    </AppText>
                    {feedback.correct && feedback.explanation ? <RichText>{feedback.explanation}</RichText> : null}
                    {!feedback.correct ? (
                        <AppText variant="body" color={Colors.textMuted}>
                          {challenge.hint ?? 'Look at the code again and try another answer.'}
                        </AppText>
                    ) : null}
                  </View>
              ) : null}

              {feedback?.correct ? (
                  <Button title={index + 1 < total ? 'Continue' : 'Finish lesson'} variant="gold" onPress={next} />
              ) : feedback ? (
                  <Button title="Try again" variant="secondary" onPress={() => setFeedback(null)} />
              ) : (
                  <Button title="Check answer" variant="primary" onPress={check} loading={submitting} disabled={answer === null} />
              )}
            </>
          }
      >
        <AppText variant="caption">
          Challenge {index + 1} of {total}
        </AppText>
        <AppText variant="heading">{challenge.prompt}</AppText>
        {challenge.code ? <CodeScroll code={challenge.code} /> : null}
        <Renderer key={challenge.id} challenge={challenge} locked={solved} onChange={setAnswer} lastWrong={lastWrong} />
      </Frame>
  )
}