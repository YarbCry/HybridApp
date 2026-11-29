import { Text, View } from 'react-native';

export default function DrawerHome() {
  return (
    <View className="flex-1 items-center justify-center bg-white p-6">
      <Text className="text-2xl font-bold text-slate-900">Home page</Text>
      <Text className="mt-3 text-center text-slate-600">Open the side menu to change screens.</Text>
    </View>
  );
}
