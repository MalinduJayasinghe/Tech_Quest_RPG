import { memo } from 'react'
import { ActivityIndicator, Pressable, View } from 'react-native'
import { AppText } from '@/components/ui/AppText'
import { Card } from '@/components/ui/Card'
import { HabitDots } from './HabitDots'
import { Colors, Radius } from '@/constants/theme'
import type { Quest } from '@/types'

interface Props {
  quest: Quest
  busy: boolean
  onComplete: (id: string) => void
  onOpen: (id: string) => void
}

function QuestCardBase({ quest, busy, onComplete, onOpen }: Props) {
  const done = quest.completedToday
  const canComplete = quest.dueToday && !done && !busy

  return (
    <Card style={{ gap: 12 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Edit quest ${quest.title}`}
        onPress={() => onOpen(quest.id)}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}
      >
        <View style={{ flex: 1, gap: 4 }}>
          <AppText variant="subheading" numberOfLines={2} style={done ? { opacity: 0.6 } : undefined}>
            {quest.title}
          </AppText>
          <AppText variant="caption">
            +{quest.xp} XP · {quest.streak > 0 ? `🔥 ${quest.streak} day streak` : 'No streak yet'}
            {quest.lessonTitle ? ` · 📜 ${quest.lessonTitle}` : ''}
          </AppText>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={done ? 'Completed today' : `Complete ${quest.title}`}
          accessibilityState={{ disabled: !canComplete, checked: done }}
          disabled={!canComplete}
          onPress={() => onComplete(quest.id)}
          hitSlop={8}
          style={{
            width: 48,
            height: 48,
            borderRadius: Radius.md,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 2,
            borderColor: done ? Colors.mint : quest.dueToday ? Colors.gold : Colors.line,
            backgroundColor: done ? 'rgba(111,211,168,0.16)' : 'transparent',
            opacity: !quest.dueToday && !done ? 0.5 : 1
          }}
        >
          {busy ? (
            <ActivityIndicator color={Colors.gold} />
          ) : (
            <AppText style={{ fontSize: 22, color: done ? Colors.mint : Colors.gold }}>{done ? '✓' : quest.dueToday ? '⚔' : '–'}</AppText>
          )}
        </Pressable>
      </Pressable>

      <HabitDots recent={quest.recent} />
    </Card>
  )
}

export const QuestCard = memo(QuestCardBase)
