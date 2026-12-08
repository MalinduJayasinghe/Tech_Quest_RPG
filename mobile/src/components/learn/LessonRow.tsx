import { memo } from 'react'
import { Pressable, View } from 'react-native'
import { AppText } from '@/components/ui/AppText'
import { Colors, Radius } from '@/constants/theme'
import type { LessonSummary } from '@/types'

interface Props {
  lesson: LessonSummary
  onOpen: (lesson: LessonSummary) => void
}

function LessonRowBase({ lesson, onOpen }: Props) {
  const locked = lesson.status === 'locked'
  const completed = lesson.status === 'completed'

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: locked }}
      accessibilityLabel={`${lesson.title}, ${locked ? 'locked' : completed ? `completed with ${lesson.stars} stars` : 'available'}`}
      onPress={() => onOpen(lesson)}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        padding: 14,
        borderRadius: Radius.lg,
        borderWidth: 1.5,
        borderColor: completed ? Colors.mint : locked ? Colors.line : Colors.gold,
        backgroundColor: Colors.surface,
        opacity: locked ? 0.55 : pressed ? 0.85 : 1
      })}
    >
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: 22,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: Colors.raised
        }}
      >
        <AppText style={{ fontSize: 20 }}>{locked ? '🔒' : completed ? '✅' : lesson.order}</AppText>
      </View>

      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="subheading">{lesson.title}</AppText>
        <AppText variant="caption" numberOfLines={2}>
          {lesson.summary}
        </AppText>
        {!locked && !completed && lesson.solvedCount > 0 ? (
          <AppText variant="caption" color={Colors.gold}>
            {lesson.solvedCount} of {lesson.challengeCount} challenges solved
          </AppText>
        ) : null}
      </View>

      {completed ? (
        <AppText style={{ fontSize: 14 }}>{'⭐'.repeat(lesson.stars)}</AppText>
      ) : locked ? null : (
        <AppText variant="caption" color={Colors.gold} style={{ fontWeight: '700' }}>
          +{lesson.xpBonus} XP
        </AppText>
      )}
    </Pressable>
  )
}

export const LessonRow = memo(LessonRowBase)
