import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

export default function ImportCard({ children }: { children: ReactNode }) {
  return <View className="gap-4 rounded-xl border border-slate-200 bg-white p-5">{children}</View>;
}

export function ImportNote({ label, code }: { label: string; code: string }) {
  return (
    <View className="gap-1">
      <Text className="font-semibold text-slate-900">{label}</Text>
      <Text selectable className="font-mono text-slate-700">{code}</Text>
    </View>
  );
}
