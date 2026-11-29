import { router } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { Pressable, Text } from 'react-native';

export default function DrawerDemoLayout() {
  return (
    <Drawer screenOptions={{
      drawerActiveTintColor: '#047857',
      headerRight: () => (
        <Pressable accessibilityRole="button" onPress={() => router.dismissTo('/')} className="mr-4 px-2 py-3">
          <Text className="font-semibold text-emerald-700 dark:text-emerald-300">Back to Lessons</Text>
        </Pressable>
      ),
    }}>
      <Drawer.Screen name="index" options={{ title: 'Home', drawerLabel: 'Home' }} />
      <Drawer.Screen name="notifications" options={{ title: 'Notifications' }} />
      <Drawer.Screen name="about" options={{ title: 'About' }} />
    </Drawer>
  );
}
