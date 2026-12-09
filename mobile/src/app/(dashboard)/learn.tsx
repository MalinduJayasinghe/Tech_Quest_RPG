import { useCallback } from 'react'
import { View } from 'react-native'
import { useFocusEffect, useRouter } from 'expo-router'
import { LessonRow } from '@/components/learn/LessonRow'
import { AppText } from '@/components/ui/AppText'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { Screen } from '@/components/ui/Screen'
import { EmptyState, ErrorState, LoadingView } from '@/components/ui/States'
import { Colors } from '@/constants/theme'
import { useAppDispatch, useAppSelector } from '@/hooks/redux'
import { haptics } from '@/service/haptics'
import { fetchLearnMap } from '@/store/learnSlice'
import { showNotice } from '@/store/uiSlice'
import type { LessonSummary } from '@/types'

export default function LearnScreen() {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const { realms, status, loaded, error } = useAppSelector((s) => s.learn)

  const load = useCallback(() => {
    dispatch(fetchLearnMap())
  }, [dispatch])

  useFocusEffect(load)

  const openLesson = useCallback(
      (lesson: LessonSummary) => {
        if (lesson.status === 'locked') {
          haptics.warning()
          dispatch(showNotice({ kind: 'error', title: 'Lesson locked', body: 'Finish the earlier lessons to unlock this one.' }))
          return
        }
        router.push({ pathname: '/lesson/[lessonId]', params: { lessonId: lesson.id } })
      },
      [dispatch, router]
  )

  if (!loaded && status === 'loading') return <LoadingView label="Unrolling the map…" />
  if (!loaded && error) {
    return (
        <Screen>
          <ErrorState message={error.message} onRetry={load} />
        </Screen>
    )
  }

  return (
      <Screen onRefresh={load} refreshing={status === 'loading' && loaded}>
        <View style={{ gap: 4 }}>
          <AppText variant="title">Learn</AppText>
          <AppText variant="body" color={Colors.textMuted}>
            Finish a lesson to unlock the next one.
          </AppText>
        </View>

        {realms.length === 0 ? (
            <EmptyState glyph="🗺️" title="No realms yet" body="New lessons will appear here as they are added." />
        ) : (
            realms.map((realm) => {
              const completed = realm.lessons.filter((l) => l.status === 'completed').length
              return (
                  <View key={realm.id} style={{ gap: 12 }}>
                    <View style={{ gap: 6 }}>
                      <AppText variant="heading">
                        {realm.icon} {realm.title}
                      </AppText>
                      <AppText variant="caption">{realm.tagline}</AppText>
                      <ProgressBar value={realm.lessons.length ? completed / realm.lessons.length : 0} color={Colors.mint} height={8} />
                      <AppText variant="caption">
                        {completed} of {realm.lessons.length} lessons complete
                      </AppText>
                    </View>
                    {realm.lessons.map((lesson) => (
                        <LessonRow key={lesson.id} lesson={lesson} onOpen={openLesson} />
                    ))}
                  </View>
              )
            })
        )}
      </Screen>
  )
}
