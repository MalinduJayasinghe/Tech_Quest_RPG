import { memo } from 'react'
import { View } from 'react-native'
import { AppText } from '@/components/ui/AppText'
import { Card } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { Colors } from '@/constants/theme'
import type { Achievement } from '@/types'

function AchievementCardBase({ achievement }: { achievement: Achievement }) {
  const { icon, title, description, current, target, unlocked } = achievement
  return (
    <Card
      accessible
      accessibilityLabel={`${title}. ${description}. ${unlocked ? 'Unlocked' : `${current} of ${target}`}`}
      style={{ flex: 1, minWidth: '45%', gap: 6, borderColor: unlocked ? Colors.goldDeep : Colors.line, opacity: unlocked ? 1 : 0.7 }}
    >
      <AppText style={{ fontSize: 28, opacity: unlocked ? 1 : 0.35 }}>{icon}</AppText>
      <AppText variant="subheading" color={unlocked ? Colors.gold : Colors.text} numberOfLines={1}>
        {title}
      </AppText>
      <AppText variant="caption" numberOfLines={2}>
        {description}
      </AppText>
      {!unlocked ? (
        <View style={{ gap: 4 }}>
          <ProgressBar value={current / target} color={Colors.violetSoft} height={6} />
          <AppText variant="caption">
            {current} / {target}
          </AppText>
        </View>
      ) : null}
    </Card>
  )
}

export const AchievementCard = memo(AchievementCardBase)
