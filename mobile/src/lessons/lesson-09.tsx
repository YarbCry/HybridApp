import { useState } from 'react';
import { Button, Image, Pressable, Text, TextInput, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { showAlert } from './alert';
import type { Lesson } from './types';

const card = {
  backgroundColor: '#fff',
  borderWidth: 1,
  borderColor: '#e2e8f0',
  borderRadius: 16,
  padding: 20,
} as const;

type StorageDemoProps = {
  heading: string;
  storageKey: string;
  valueToSave: string;
  saveLabel: string;
  readLabel: string;
};

function StorageDemo({ heading, storageKey, valueToSave, saveLabel, readLabel }: StorageDemoProps) {
  const [data, setData] = useState('');
  const [status, setStatus] = useState('Save a value, then read it back.');
  const [busy, setBusy] = useState(false);

  const runStorageAction = async (action: () => Promise<void>, successMessage: string) => {
    setBusy(true);
    try {
      await action();
      setStatus(successMessage);
    } catch {
      setStatus('Storage operation failed. Try again.');
    } finally {
      setBusy(false);
    }
  };

  const save = () => runStorageAction(async () => {
    await AsyncStorage.setItem(storageKey, valueToSave);
  }, `Saved. Reopen the app and tap ${readLabel} to check persistence.`);

  const read = () => runStorageAction(async () => {
    const value = await AsyncStorage.getItem(storageKey);
    setData(value ?? '(nothing stored)');
  }, 'Read the demo key.');

  const remove = () => runStorageAction(async () => {
    await AsyncStorage.removeItem(storageKey);
    setData('');
  }, 'Removed the demo key.');

  return (
    <View style={{ ...card, gap: 12 }}>
      <Text className="text-lg font-semibold text-slate-900">{heading}</Text>
      <Text className="text-base text-slate-900">Stored value: {data || '—'}</Text>
      <Button title={saveLabel} color="#047857" disabled={busy} onPress={save} />
      <Button title={readLabel} color="#047857" disabled={busy} onPress={read} />
      <Button title="Remove (removeItem)" color="#475569" disabled={busy} onPress={remove} />
      <Text accessibilityLiveRegion="polite" style={{ color: '#64748b' }}>{status}</Text>
    </View>
  );
}

function AsyncStorageExample() {
  return (
    <View style={{ gap: 16 }}>
      <StorageDemo heading="Save and retrieve a name" storageKey="lesson09:username" valueToSave="Rahul" saveLabel="Save Name" readLabel="Get Name" />
      <StorageDemo heading="Add and get a value" storageKey="gfg" valueToSave="GeeksforGeeks" saveLabel="Add" readLabel="Get" />
    </View>
  );
}

/* 9.2 Button + useState counter */
function ButtonExample() {
  const [count, setCount] = useState(0);
  const changeCount = () => setCount((current) => current + 1);

  return (
    <View style={{ gap: 16 }}>
      <View style={{ ...card, gap: 12 }}>
        <Text className="font-semibold text-slate-900">Button with an alert</Text>
        <Button title="Click Me" accessibilityLabel="Click Me to show an alert" onPress={() => showAlert('Button Pressed')} />
      </View>
      <View style={{ ...card, gap: 12 }}>
        <Text className="font-semibold text-slate-900">Button with a counter</Text>
        <Text className="text-4xl font-bold text-slate-900" accessibilityLiveRegion="polite">{count}</Text>
        <Button title="Click Me" accessibilityLabel="Click Me to increment the counter" color="#047857" onPress={changeCount} />
      </View>
    </View>
  );
}

/* 9.3 TextInput */
function TextInputExample() {
  const [name, setName] = useState('');
  return (
    <View style={{ ...card, gap: 16 }}>
      <TextInput
        accessibilityLabel="Name"
        value={name}
        onChangeText={setName}
        placeholder="Enter Name"
        style={{ borderWidth: 1, borderColor: 'green', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontSize: 18 }}
      />
      <Text style={{ fontSize: 18, color: 'green' }}>Your name is: {name}</Text>
    </View>
  );
}

/* 9.4 Pressable: wrap Text and Image */
function PressableExample() {
  return (
    <View style={{ ...card, alignItems: 'center', gap: 24 }}>
      <Pressable accessibilityRole="button" onPress={() => showAlert('Text Pressable Example')} style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}>
        <Text style={{ fontSize: 30, fontWeight: '700' }}>Press Me</Text>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Press the React logo" onPress={() => showAlert('Image Pressable Example')} style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}>
        <Image
          source={require('@/assets/images/react-logo.png')}
          resizeMode="contain"
          style={{ height: 200, width: 200 }}
        />
      </Pressable>
    </View>
  );
}

export const lesson09: Lesson = {
  id: 9,
  title: 'AsyncStorage, Button, TextInput, Pressable',
  examples: [
    { id: 'async-storage', title: 'AsyncStorage', description: 'Save and get a name, then try the separate add/get example.', Component: AsyncStorageExample, article: 'react-native-asyncstorage-component' },
    { id: 'button', title: 'Button', description: 'Use the built-in Button to show an alert and increment a counter.', Component: ButtonExample, article: 'react-native-button-component' },
    { id: 'text-input', title: 'TextInput', description: 'Read what the user types and show it live.', Component: TextInputExample, article: 'react-native-text-input-component' },
    { id: 'pressable', title: 'Pressable', description: 'Make a Text and an Image respond to presses.', Component: PressableExample, article: 'react-native-pressable-component' },
  ],
};
