import { router } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import { Pressable, Text } from 'react-native';

export default function TabsDemoLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#047857',
        headerRight: () => (
          <Pressable
            accessibilityRole="button"
            onPress={() => router.dismissTo('/')}
            className="mr-4 px-2 py-3">
            <Text className="font-semibold text-emerald-700 dark:text-emerald-300">Back to Lessons</Text>
          </Pressable>
        ),
      }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="notifications" options={{ title: 'Notifications' }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
    </Tabs>
  );
}
