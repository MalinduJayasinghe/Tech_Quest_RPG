import { useEffect, useState } from 'react'
import { Alert, KeyboardAvoidingView, View } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { AppText } from '@/components/ui/AppText'
import { Banner } from '@/components/ui/Banner'
import { Button } from '@/components/ui/Button'
import { Chip } from '@/components/ui/Chip'
import { Screen } from '@/components/ui/Screen'
import { ErrorState, LoadingView } from '@/components/ui/States'
import { TextField } from '@/components/ui/TextField'
import { DIFFICULTIES } from '@/constants/quests'
import { Colors } from '@/constants/theme'
import { useAppDispatch, useAppSelector } from '@/hooks/redux'
import { haptics } from '@/service/haptics'
import { fetchLearnMap, selectAllLessons } from '@/store/learnSlice'
import { clearSaveError, createQuest, deleteQuest, fetchQuests, selectQuestById, updateQuest } from '@/store/questsSlice'
import type { Difficulty, QuestInput } from '@/types'
import { WEEKDAYS } from '@/utils/date'

const EVERY_DAY = [0, 1, 2, 3, 4, 5, 6]

export default function QuestFormScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>()
  const dispatch = useAppDispatch()
  const router = useRouter()

  const editing = Boolean(id)
  const quest = useAppSelector(selectQuestById(id))
  const questsLoaded = useAppSelector((s) => s.quests.loaded)
  const { saving, saveError } = useAppSelector((s) => s.quests)
  const lessons = useAppSelector(selectAllLessons)
  const lessonsLoaded = useAppSelector((s) => s.learn.loaded)

  const [title, setTitle] = useState(quest?.title ?? '')
  const [notes, setNotes] = useState(quest?.notes ?? '')
  const [difficulty, setDifficulty] = useState<Difficulty>(quest?.difficulty ?? 'easy')
  const [repeatDays, setRepeatDays] = useState<number[]>(quest?.repeatDays ?? EVERY_DAY)
  const [lessonId, setLessonId] = useState<string | null>(quest?.lessonId ?? null)
  const [localErrors, setLocalErrors] = useState<{ title?: string; repeatDays?: string }>({})

  useEffect(() => {
    if (!lessonsLoaded) dispatch(fetchLearnMap())
    if (editing && !questsLoaded) dispatch(fetchQuests())
    return () => {
      dispatch(clearSaveError())
    }
  }, [dispatch, lessonsLoaded, editing, questsLoaded])

  if (editing && !quest) {
    return questsLoaded ? (
        <Screen>
          <ErrorState message="This quest no longer exists." onRetry={() => router.back()} />
        </Screen>
    ) : (
        <LoadingView />
    )
  }

  const toggleDay = (day: number) => {
    haptics.tap()
    setRepeatDays((days) => (days.includes(day) ? days.filter((d) => d !== day) : [...days, day].sort()))
  }

  const save = async () => {
    const errors: typeof localErrors = {}
    if (title.trim().length < 2) errors.title = 'Give your quest a name (at least 2 characters)'
    if (repeatDays.length === 0) errors.repeatDays = 'Pick at least one day'
    setLocalErrors(errors)
    if (Object.keys(errors).length) return

    const input: QuestInput = { title: title.trim(), notes: notes.trim(), difficulty, repeatDays, lessonId }
    const result = editing && id ? await dispatch(updateQuest({ id, input })) : await dispatch(createQuest(input))
    if (result.meta.requestStatus === 'fulfilled') {
      haptics.success()
      router.back()
    }
  }

  const confirmDelete = () => {
    if (!id) return
    Alert.alert('Delete this quest?', 'Its check-in history and streak will be lost.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const result = await dispatch(deleteQuest(id))
          if (deleteQuest.fulfilled.match(result)) router.back()
        }
      }
    ])
  }

  const fieldErrors = saveError?.fieldErrors

  return (
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        <Screen>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <AppText variant="title">{editing ? 'Edit quest' : 'New quest'}</AppText>
            <Button title="Cancel" variant="ghost" onPress={() => router.back()} />
          </View>

          {saveError && !fieldErrors ? <Banner message={saveError.message} /> : null}

          <TextField
              label="Quest name"
              value={title}
              onChangeText={setTitle}
              placeholder="e.g. Solve one loop challenge"
              maxLength={80}
              error={localErrors.title ?? fieldErrors?.title}
          />
          <TextField
              label="Notes (optional)"
              value={notes}
              onChangeText={setNotes}
              placeholder="Why it matters, or how you will do it"
              multiline
              maxLength={300}
              style={{ minHeight: 84, textAlignVertical: 'top' }}
              error={fieldErrors?.notes}
          />

          <View style={{ gap: 8 }}>
            <AppText variant="caption">Difficulty</AppText>
            <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
              {DIFFICULTIES.map((d) => (
                  <Chip key={d.value} label={`${d.label} · ${d.xp} XP`} selected={difficulty === d.value} onPress={() => setDifficulty(d.value)} />
              ))}
            </View>
          </View>

          <View style={{ gap: 8 }}>
            <AppText variant="caption">Repeat on</AppText>
            <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
              {WEEKDAYS.map((d) => (
                  <Chip key={d.value} label={d.label} selected={repeatDays.includes(d.value)} onPress={() => toggleDay(d.value)} />
              ))}
            </View>
            {localErrors.repeatDays ?? fieldErrors?.repeatDays ? (
                <AppText variant="caption" color={Colors.ember}>
                  {localErrors.repeatDays ?? fieldErrors?.repeatDays}
                </AppText>
            ) : null}
          </View>

          <View style={{ gap: 8 }}>
            <AppText variant="caption">Link a lesson (optional)</AppText>
            <AppText variant="caption">Finishing the lesson checks this quest in for the day.</AppText>
            <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
              <Chip label="None" selected={lessonId === null} onPress={() => setLessonId(null)} />
              {lessons.map((lesson) => (
                  <Chip key={lesson.id} label={`${lesson.order}. ${lesson.title}`} selected={lessonId === lesson.id} onPress={() => setLessonId(lesson.id)} />
              ))}
            </View>
          </View>

          <Button title={editing ? 'Save changes' : 'Create quest'} variant="gold" onPress={save} loading={saving} />
          {editing ? <Button title="Delete quest" variant="danger" onPress={confirmDelete} disabled={saving} /> : null}
        </Screen>
      </KeyboardAvoidingView>
  )
}