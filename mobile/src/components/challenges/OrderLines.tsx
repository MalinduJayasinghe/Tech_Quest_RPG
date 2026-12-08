import { useEffect, useState } from 'react'
import { Pressable, Text, View } from 'react-native'
import { AppText } from '@/components/ui/AppText'
import { Colors, Fonts, Radius } from '@/constants/theme'
import { haptics } from '@/service/haptics'
import type { OrderLinesChallenge } from '@/types'
import type { ChallengeProps } from './types'

function LineRow({ text, badge, onPress, disabled }: { text: string; badge?: number; onPress: () => void; disabled: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={badge ? `Step ${badge}: ${text.trim()}. Tap to remove` : `${text.trim()}. Tap to add`}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: Colors.parchment,
        borderRadius: Radius.sm,
        paddingVertical: 10,
        paddingHorizontal: 12,
        opacity: pressed ? 0.8 : 1
      })}
    >
      {badge ? (
        <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: Colors.goldDeep, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: Colors.onAccent, fontSize: 12, fontWeight: '800' }}>{badge}</Text>
        </View>
      ) : null}
      <Text style={{ fontFamily: Fonts.mono, fontSize: 13, color: Colors.parchmentInk, flexShrink: 1 }}>{text}</Text>
    </Pressable>
  )
}

export function OrderLines({ challenge, locked, onChange }: ChallengeProps<OrderLinesChallenge>) {
  const [picked, setPicked] = useState<number[]>([])
  const total = challenge.lines.length
  const byId = new Map(challenge.lines.map((l) => [l.id, l.text]))
  const pool = challenge.lines.filter((l) => !picked.includes(l.id))

  useEffect(() => {
    onChange(picked.length === total ? picked : null)
  }, [picked, total, onChange])

  const add = (id: number) => {
    haptics.tap()
    setPicked((p) => [...p, id])
  }
  const remove = (id: number) => {
    haptics.tap()
    setPicked((p) => p.filter((x) => x !== id))
  }

  return (
    <View style={{ gap: 16 }}>
      <View style={{ gap: 8 }}>
        <AppText variant="caption">Your code</AppText>
        <View
          style={{
            gap: 6,
            minHeight: 64,
            padding: 8,
            borderRadius: Radius.md,
            borderWidth: 2,
            borderStyle: picked.length ? 'solid' : 'dashed',
            borderColor: locked ? Colors.mint : Colors.line
          }}
        >
          {picked.length === 0 ? (
            <AppText variant="caption" style={{ textAlign: 'center', paddingVertical: 14 }}>
              Tap the lines below in the right order
            </AppText>
          ) : (
            picked.map((id, i) => <LineRow key={id} text={byId.get(id) ?? ''} badge={i + 1} disabled={locked} onPress={() => remove(id)} />)
          )}
        </View>
      </View>

      {pool.length > 0 ? (
        <View style={{ gap: 6 }}>
          <AppText variant="caption">Lines to place</AppText>
          {pool.map((line) => (
            <LineRow key={line.id} text={line.text} disabled={locked} onPress={() => add(line.id)} />
          ))}
        </View>
      ) : null}
    </View>
  )
}
