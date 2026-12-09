import { Redirect, Tabs } from 'expo-router'
import { Platform, Text } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { LoadingView } from '@/components/ui/States'
import { Colors, TAB_BAR_HEIGHT } from '@/constants/theme'
import { useAppSelector } from '@/hooks/redux'

function TabIcon({ glyph, focused }: { glyph: string; focused: boolean }) {
    return <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.5 }}>{glyph}</Text>
}

export default function DashboardLayout() {
    const status = useAppSelector((s) => s.auth.status)
    const insets = useSafeAreaInsets()
    const bottomInset = Platform.OS === 'android' ? insets.bottom : 0
    if (status === 'unauthenticated') return <Redirect href="/login" />
    if (status !== 'authenticated') return <LoadingView />

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: Colors.gold,
                tabBarInactiveTintColor: Colors.textMuted,
                tabBarStyle: {
                    backgroundColor: Colors.surface,
                    borderTopColor: Colors.line,
                    height: TAB_BAR_HEIGHT + bottomInset,
                    ...(bottomInset ? { paddingBottom: bottomInset } : null)
                },
                tabBarLabelStyle: { fontSize: 12, fontWeight: '700' },
                sceneStyle: { backgroundColor: Colors.ink }
            }}
        >
            <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: ({ focused }) => <TabIcon glyph="🏰" focused={focused} /> }} />
            <Tabs.Screen name="learn" options={{ title: 'Learn', tabBarIcon: ({ focused }) => <TabIcon glyph="📜" focused={focused} /> }} />
            <Tabs.Screen name="quests" options={{ title: 'Quests', tabBarIcon: ({ focused }) => <TabIcon glyph="⚔️" focused={focused} /> }} />
            <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ focused }) => <TabIcon glyph="🧙" focused={focused} /> }} />
        </Tabs>
    )
}