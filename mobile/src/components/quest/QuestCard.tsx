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
  /** When given, an "Abandon" link is shown. The Home tab leaves it out. */
  onAbandon?: (quest: Quest) => void
}

function QuestCardBase({ quest, busy, onComplete, onAbandon }: Props) {
  const done = quest.completedToday
  const canComplete = quest.dueToday && !done && !busy && quest.status === 'active'
  const canAbandon = onAbandon && quest.status === 'active' && !busy

  return (
    <Card style={{ gap: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ flex: 1, gap: 4 }}>
          <AppText variant="subheading" numberOfLines={2} style={done ? { opacity: 0.6 } : undefined}>
            {quest.title}
          </AppText>
          {quest.notes ? (
            <AppText variant="caption" numberOfLines={3}>
              {quest.notes}
            </AppText>
          ) : null}
          <AppText variant="caption" color={Colors.goldDeep}>
            +{quest.xp} XP · {quest.streak > 0 ? `🔥 ${quest.streak} day streak` : 'No streak yet'}
            {quest.lessonTitle ? ' · 📜 Lesson quest' : ''}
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
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <HabitDots recent={quest.recent} />
        {canAbandon ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Abandon quest ${quest.title}`}
            onPress={() => onAbandon(quest)}
            hitSlop={10}
          >
            <AppText variant="caption" color={Colors.ember}>
              Abandon
            </AppText>
          </Pressable>
        ) : null}
      </View>
    </Card>
  )
}

export const QuestCard = memo(QuestCardBase)
