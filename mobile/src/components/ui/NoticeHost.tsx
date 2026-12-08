import { useEffect, useRef } from 'react'
import { Animated, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { AppText } from './AppText'
import { Colors, Radius } from '@/constants/theme'
import { useAppDispatch, useAppSelector } from '@/hooks/redux'
import { dismissNotice } from '@/store/uiSlice'

const VISIBLE_MS = 2800

const accent = { xp: Colors.gold, levelup: Colors.gold, error: Colors.ember } as const

export function NoticeHost() {
  const dispatch = useAppDispatch()
  const notice = useAppSelector((s) => s.ui.notice)
  const insets = useSafeAreaInsets()
  const offset = useRef(new Animated.Value(-160)).current

  useEffect(() => {
    if (!notice) return
    offset.setValue(-160)
    Animated.spring(offset, { toValue: 0, useNativeDriver: true, bounciness: 8 }).start()
    const timer = setTimeout(() => {
      Animated.timing(offset, { toValue: -160, duration: 220, useNativeDriver: true }).start(() => {
        dispatch(dismissNotice(notice.id))
      })
    }, VISIBLE_MS)
    return () => clearTimeout(timer)
  }, [notice, offset, dispatch])

  if (!notice) return null
  const color = accent[notice.kind]

  return (
    <Animated.View
      pointerEvents="none"
      accessibilityLiveRegion="polite"
      style={{ position: 'absolute', top: insets.top + 8, left: 16, right: 16, transform: [{ translateY: offset }] }}
    >
      <View
        style={{
          backgroundColor: Colors.raised,
          borderRadius: Radius.lg,
          borderWidth: 1.5,
          borderColor: color,
          paddingVertical: 12,
          paddingHorizontal: 16,
          gap: 2
        }}
      >
        <AppText variant="subheading" color={color}>
          {notice.kind === 'levelup' ? `⬆ ${notice.title}` : notice.title}
        </AppText>
        {notice.body ? <AppText variant="caption">{notice.body}</AppText> : null}
      </View>
    </Animated.View>
  )
}
