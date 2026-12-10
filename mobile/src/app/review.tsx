import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { Alert, KeyboardAvoidingView, Pressable, ScrollView, View } from 'react-native'
import { useRouter } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { getChallengeRenderer } from '@/components/challenges/registry'
import { CodeScroll } from '@/components/lesson/CodeScroll'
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
import { answerReview, clearReviewSession, fetchReviewSession, fetchReviewSummary } from '@/store/reviewSlice'
import type { Answer, ReviewResult } from '@/types'

interface Totals {
  correct: number
  wrong: number
  xp: number
  mastered: number
}

const emptyTotals: Totals = { correct: 0, wrong: 0, xp: 0, mastered: 0 }

function Frame({ title, progress, onClose, footer, children }: { title: string; progress?: number; onClose: () => void; footer: ReactNode; children: ReactNode }) {
  const insets = useSafeAreaInsets()
  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: Colors.ink }} behavior="padding">
      <View style={{ paddingTop: insets.top + Spacing.sm, paddingHorizontal: Spacing.lg, gap: 10 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Pressable accessibilityRole="button" accessibilityLabel="Leave review" onPress={onClose} hitSlop={12}>
            <AppText style={{ fontSize: 22 }} color={Colors.textMuted}>
              ✕
            </AppText>
          </Pressable>
          <AppText variant="subheading" numberOfLines={1} style={{ flex: 1 }}>
            {title}
          </AppText>
        </View>
        {progress !== undefined ? <ProgressBar value={progress} color={Colors.ember} height={8} /> : null}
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

/**
 * Mistake Review: challenges the player got wrong earlier come back to check the lesson stuck.
 * There is no retry: each question is answered once, then the explanation is shown.
 */
export default function ReviewScreen() {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const { items, sessionStatus, sessionError } = useAppSelector((s) => s.review)

  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState<Answer | null>(null)
  const [lastWrong, setLastWrong] = useState<Answer | null>(null)
  const [result, setResult] = useState<ReviewResult | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [totals, setTotals] = useState<Totals>(emptyTotals)
  const [finished, setFinished] = useState(false)

  const load = useCallback(() => {
    dispatch(fetchReviewSession())
  }, [dispatch])

  useEffect(() => {
    load()
    return () => {
      dispatch(clearReviewSession())
      dispatch(fetchReviewSummary())
    }
  }, [load, dispatch])

  const leave = () => router.back()

  const confirmLeave = () => {
    if (finished || items.length === 0 || (index === 0 && !result)) return leave()
    Alert.alert('Leave the review?', 'Questions you already answered are saved.', [
      { text: 'Keep going', style: 'cancel' },
      { text: 'Leave', style: 'destructive', onPress: leave }
    ])
  }

  if (sessionStatus === 'failed') {
    return (
      <Frame title="Mistake Review" onClose={leave} footer={<Button title="Back" variant="secondary" onPress={leave} />}>
        <ErrorState message={sessionError?.message ?? 'Could not open your review'} onRetry={load} />
      </Frame>
    )
  }
  if (sessionStatus !== 'succeeded') return <LoadingView label="Dusting off old scrolls…" />

  if (items.length === 0) {
    return (
      <Frame title="Mistake Review" onClose={leave} footer={<Button title="Back to Home" variant="gold" onPress={leave} />}>
        <View style={{ alignItems: 'center', gap: 10, paddingVertical: Spacing.xl }}>
          <AppText style={{ fontSize: 56 }}>🛡️</AppText>
          <AppText variant="title" style={{ textAlign: 'center' }}>
            Nothing to review
          </AppText>
          <AppText variant="body" color={Colors.textMuted} style={{ textAlign: 'center' }}>
            Challenges you get wrong in lessons are saved here and come back on different days until you have mastered them.
          </AppText>
        </View>
      </Frame>
    )
  }

  if (finished) {
    return (
      <Frame title="Mistake Review" onClose={leave} footer={<Button title="Back to Home" variant="gold" onPress={leave} />}>
        <View style={{ alignItems: 'center', gap: 10, paddingVertical: Spacing.xl }}>
          <AppText style={{ fontSize: 56 }}>{totals.mastered > 0 ? '🏆' : '📜'}</AppText>
          <AppText variant="title" style={{ textAlign: 'center' }}>
            Review complete
          </AppText>
          <AppText variant="body" color={Colors.textMuted} style={{ textAlign: 'center' }}>
            {totals.correct} correct, {totals.wrong} to try again another day.
          </AppText>
        </View>
        <Card style={{ gap: 8, borderColor: Colors.goldDeep }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <AppText variant="body">XP earned</AppText>
            <AppText variant="body" color={Colors.gold}>
              +{totals.xp} XP
            </AppText>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <AppText variant="body">Mistakes mastered</AppText>
            <AppText variant="body" color={Colors.mint}>
              {totals.mastered}
            </AppText>
          </View>
        </Card>
        <AppText variant="caption" style={{ textAlign: 'center' }}>
          A challenge you answered correctly comes back tomorrow. Get it right again to master it.
        </AppText>
      </Frame>
    )
  }

  const item = items[index]
  const challenge = item.challenge
  const Renderer = getChallengeRenderer(challenge.type)
  const answered = result !== null

  const check = async () => {
    if (answer === null || submitting) return
    setSubmitting(true)
    setSubmitError(null)
    const outcome = await dispatch(answerReview({ lessonId: item.lessonId, challengeId: challenge.id, answer }))
    setSubmitting(false)

    if (answerReview.rejected.match(outcome)) {
      setSubmitError(outcome.payload?.message ?? 'Could not check your answer')
      return
    }

    const r = outcome.payload
    if (r.correct) haptics.success()
    else {
      haptics.error()
      setLastWrong(answer)
    }
    setResult(r)
    setTotals((prev) => ({
      correct: prev.correct + (r.correct ? 1 : 0),
      wrong: prev.wrong + (r.correct ? 0 : 1),
      xp: prev.xp + r.xpGained,
      mastered: prev.mastered + (r.mastered ? 1 : 0)
    }))
  }

  const next = () => {
    setResult(null)
    setLastWrong(null)
    setAnswer(null)
    if (index + 1 < items.length) setIndex(index + 1)
    else setFinished(true)
  }

  return (
    <Frame
      title="Mistake Review"
      progress={(index + (answered ? 1 : 0)) / items.length}
      onClose={confirmLeave}
      footer={
        <>
          {submitError ? <Banner message={submitError} /> : null}

          {result ? (
            <View
              accessibilityLiveRegion="polite"
              style={{
                gap: 6,
                padding: 14,
                borderRadius: 12,
                borderWidth: 1.5,
                borderColor: result.correct ? Colors.mint : Colors.ember,
                backgroundColor: result.correct ? 'rgba(111,211,168,0.10)' : 'rgba(232,105,91,0.10)'
              }}
            >
              <AppText variant="subheading" color={result.correct ? Colors.mint : Colors.ember}>
                {result.mastered ? `Mastered! +${result.xpGained} XP` : result.correct ? `Correct! +${result.xpGained} XP` : 'Not this time'}
              </AppText>
              <RichText>{result.explanation}</RichText>
              <AppText variant="caption">
                {result.mastered
                  ? 'This mistake is cleared for good.'
                  : result.correct
                    ? 'It comes back tomorrow. Get it right once more to master it.'
                    : 'It stays in your pile, so you will see it again.'}
              </AppText>
            </View>
          ) : null}

          {result ? (
            <Button title={index + 1 < items.length ? 'Next' : 'Finish review'} variant="gold" onPress={next} />
          ) : (
            <Button title="Check answer" variant="primary" onPress={check} loading={submitting} disabled={answer === null} />
          )}
        </>
      }
    >
      <AppText variant="caption">
        Question {index + 1} of {items.length} · from {item.lessonTitle}
      </AppText>
      <AppText variant="heading">{challenge.prompt}</AppText>
      {challenge.code ? <CodeScroll code={challenge.code} /> : null}
      <Renderer key={challenge.id} challenge={challenge} locked={answered} onChange={setAnswer} lastWrong={lastWrong} />
    </Frame>
  )
}
