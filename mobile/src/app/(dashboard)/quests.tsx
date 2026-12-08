import { useCallback } from 'react'
import { FlatList, View } from 'react-native'
import { useFocusEffect, useRouter } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { QuestCard } from '@/components/quest/QuestCard'
import { AppText } from '@/components/ui/AppText'
import { Button } from '@/components/ui/Button'
import { EmptyState, ErrorState, LoadingView } from '@/components/ui/States'
import { Colors, Spacing } from '@/constants/theme'
import { useAppDispatch, useAppSelector } from '@/hooks/redux'
import { haptics } from '@/service/haptics'
import { completeQuest, fetchQuests } from '@/store/questsSlice'
import type { Quest } from '@/types'

export default function QuestsScreen() {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const { items, status, loaded, error, busyId } = useAppSelector((s) => s.quests)

  const load = useCallback(() => {
    dispatch(fetchQuests())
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

  const openQuest = useCallback((id: string) => router.push({ pathname: '/quest-form', params: { id } }), [router])
  const newQuest = useCallback(() => router.push('/quest-form'), [router])

  const renderItem = useCallback(
    ({ item }: { item: Quest }) => (
      <QuestCard quest={item} busy={busyId === item.id} onComplete={handleComplete} onOpen={openQuest} />
    ),
    [busyId, handleComplete, openQuest]
  )

  if (!loaded && status === 'loading') return <LoadingView label="Gathering your quests…" />

  const header = (
    <View style={{ gap: 14, marginBottom: Spacing.lg }}>
      <View style={{ gap: 4 }}>
        <AppText variant="title">Quests</AppText>
        <AppText variant="body" color={Colors.textMuted}>
          Habits you repeat on the days you choose. Link one to a lesson to finish both at once.
        </AppText>
      </View>
      <Button title="New quest" variant="gold" onPress={newQuest} />
    </View>
  )

  return (
    <FlatList
      style={{ flex: 1, backgroundColor: Colors.ink }}
      contentContainerStyle={{
        paddingTop: insets.top + Spacing.lg,
        paddingHorizontal: Spacing.lg,
        paddingBottom: Spacing.xxl,
        flexGrow: 1
      }}
      data={items}
      keyExtractor={(quest) => quest.id}
      renderItem={renderItem}
      ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      ListHeaderComponent={header}
      ListEmptyComponent={
        error ? (
          <ErrorState message={error.message} onRetry={load} />
        ) : (
          <EmptyState
            glyph="🗡️"
            title="No quests yet"
            body="Create your first quest, like 'Write one Java program' on weekdays."
          />
        )
      }
      refreshing={status === 'loading' && loaded}
      onRefresh={load}
      initialNumToRender={8}
      windowSize={7}
      removeClippedSubviews
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    />
  )
}
