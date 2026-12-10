import { useCallback } from 'react'
import { Alert, FlatList, View } from 'react-native'
import { useFocusEffect } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { QuestCard } from '@/components/quest/QuestCard'
import { AppText } from '@/components/ui/AppText'
import { Button } from '@/components/ui/Button'
import { EmptyState, ErrorState, LoadingView } from '@/components/ui/States'
import { Colors, Spacing } from '@/constants/theme'
import { useAppDispatch, useAppSelector } from '@/hooks/redux'
import { haptics } from '@/service/haptics'
import { abandonQuest, completeQuest, fetchQuests, rollQuest } from '@/store/questsSlice'
import type { Quest } from '@/types'

export default function QuestsScreen() {
  const dispatch = useAppDispatch()
  const insets = useSafeAreaInsets()
  const { items, meta, status, loaded, error, busyId, rolling } = useAppSelector((s) => s.quests)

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

  const handleAbandon = useCallback(
    (quest: Quest) => {
      Alert.alert('Abandon this quest?', 'It leaves your board for good, and the roll you used for it is not given back.', [
        { text: 'Keep it', style: 'cancel' },
        {
          text: 'Abandon',
          style: 'destructive',
          onPress: async () => {
            const result = await dispatch(abandonQuest(quest.id))
            if (abandonQuest.fulfilled.match(result)) haptics.tap()
            else haptics.error()
          }
        }
      ])
    },
    [dispatch]
  )

  const handleRoll = useCallback(async () => {
    haptics.tap()
    const result = await dispatch(rollQuest())
    if (rollQuest.fulfilled.match(result)) haptics.success()
    else haptics.error()
  }, [dispatch])

  const renderItem = useCallback(
    ({ item }: { item: Quest }) => <QuestCard quest={item} busy={busyId === item.id} onComplete={handleComplete} onAbandon={handleAbandon} />,
    [busyId, handleComplete, handleAbandon]
  )

  if (!loaded && status === 'loading') return <LoadingView label="Gathering your quests…" />

  const boardFull = meta ? meta.activeCount >= meta.maxActive : false
  const noRolls = meta ? meta.rollsLeftToday <= 0 : false
  const canRoll = Boolean(meta) && !boardFull && !noRolls

  const rollNote = !meta
    ? ''
    : boardFull
      ? 'Your board is full. Finish or abandon a quest to roll a new one.'
      : noRolls
        ? 'No rolls left today. Come back tomorrow.'
        : `${meta.rollsLeftToday} of ${meta.rollsPerDay} rolls left today · ${meta.activeCount} of ${meta.maxActive} quests on your board`

  const header = (
    <View style={{ gap: 14, marginBottom: Spacing.lg }}>
      <View style={{ gap: 4 }}>
        <AppText variant="title">Quest Board</AppText>
        <AppText variant="body" color={Colors.textMuted}>
          Quests are rolled for you, so every one is a fair challenge. Finish them on the days they are due to build streaks.
        </AppText>
      </View>
      <Button title={rolling ? 'Rolling…' : '🎲 Roll a quest'} variant="gold" onPress={handleRoll} loading={rolling} disabled={!canRoll} />
      {rollNote ? <AppText variant="caption">{rollNote}</AppText> : null}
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
          <EmptyState glyph="🎲" title="No quests yet" body="Tap Roll a quest and the dice will hand you your first one." />
        )
      }
      refreshing={status === 'loading' && loaded}
      onRefresh={load}
      initialNumToRender={8}
      windowSize={7}
      removeClippedSubviews
      showsVerticalScrollIndicator={false}
    />
  )
}
