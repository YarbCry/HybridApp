import { Text, View } from 'react-native';

export function TopicRow({ title }: { title: string }) {
  return (
    <View className="flex-row items-center justify-between gap-3 px-4 py-3">
      <Text className="flex-1 text-lg text-slate-900">{title}</Text>
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        className="h-3 w-5 items-center justify-center rounded-[50%] border-2 border-pink-700">
        <View className="size-1.5 rounded-full bg-pink-700" />
      </View>
    </View>
  );
}
