import { View } from 'react-native'
import { AppText } from '@/components/ui/AppText'
import { Card } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { LevelBadge } from './LevelBadge'
import { WeekStrip } from './WeekStrip'
import { Colors } from '@/constants/theme'
import type { Player } from '@/types'

export function PlayerHero({ player }: { player: Player }) {
  return (
    <Card style={{ gap: 16, borderColor: Colors.goldDeep }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <LevelBadge level={player.level} />
        <View style={{ flex: 1 }}>
          <AppText variant="heading" numberOfLines={1}>
            {player.name}
          </AppText>
          <AppText variant="caption" color={Colors.gold}>
            {player.title}
          </AppText>
        </View>
        <View style={{ alignItems: 'center' }}>
          <AppText style={{ fontSize: 26 }}>🔥</AppText>
          <AppText variant="caption" color={Colors.text} style={{ fontWeight: '700' }}>
            {player.streak.current} {player.streak.current === 1 ? 'day' : 'days'}
          </AppText>
        </View>
      </View>

      <View style={{ gap: 6 }}>
        <ProgressBar value={player.xpIntoLevel / player.xpForNextLevel} />
        <AppText variant="caption">
          {player.xpIntoLevel} / {player.xpForNextLevel} XP to level {player.level + 1}
        </AppText>
      </View>

      <WeekStrip week={player.week} />
    </Card>
  )
}
