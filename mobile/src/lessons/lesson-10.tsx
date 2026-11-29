import { useState } from 'react';
import { Alert, Button, Platform, Switch, Text, View } from 'react-native';

import type { Lesson } from './types';

const card = {
  backgroundColor: '#fff',
  borderWidth: 1,
  borderColor: '#e2e8f0',
  borderRadius: 16,
  padding: 20,
} as const;

function SwitchExample() {
  const [basicEnabled, setBasicEnabled] = useState(false);
  const [customEnabled, setCustomEnabled] = useState(false);

  return (
    <View style={{ gap: 12 }}>
      <View style={{ ...card, alignItems: 'center', gap: 12 }}>
        <Text className="font-semibold text-slate-900">Basic switch</Text>
        <Switch
          accessibilityLabel="Basic switch"
          trackColor={{ false: 'gray', true: 'green' }}
          thumbColor="white"
          onValueChange={setBasicEnabled}
          value={basicEnabled}
        />
      </View>
      <View style={{ ...card, alignItems: 'center', gap: 12 }}>
        <Text style={{ fontSize: 24, fontWeight: '700', color: customEnabled ? 'red' : 'green' }}>GeeksforGeeks</Text>
        <Switch
          accessibilityLabel="Custom color switch"
          trackColor={{ false: '#43f746', true: '#63dff2' }}
          thumbColor={customEnabled ? '#faf68c' : '#e243f7'}
          onValueChange={setCustomEnabled}
          value={customEnabled}
        />
        <Text style={{ color: '#64748b' }}>Switch is {customEnabled ? 'ON' : 'OFF'}</Text>
      </View>
    </View>
  );
}

/* 10.1 Alert.alert with Cancel / OK buttons and callbacks */
function AlertButtonsExample() {
  const [result, setResult] = useState('No button pressed yet');
  const [simpleResult, setSimpleResult] = useState('No button pressed yet');

  const showSimpleAlert = () => {
    const title = 'Alert Title';
    const message = 'This is a simple alert message';
    const acknowledge = () => setSimpleResult('OK Pressed');
    if (Platform.OS === 'web') {
      window.alert(`${title}\n${message}`);
      acknowledge();
    } else {
      Alert.alert(title, message, [{ text: 'OK', onPress: acknowledge }]);
    }
  };

  const showConfirmAlert = () => {
    if (Platform.OS === 'web') {
      // Alert.alert is a no-op on web, so confirm() stands in for Cancel / OK.
      setResult(window.confirm('GeeksforGeeks\nHow are you!') ? 'OK Pressed' : 'Cancel Pressed');
      return;
    }
    Alert.alert('GeeksforGeeks', 'How are you!', [
      { text: 'Cancel', style: 'cancel', onPress: () => setResult('Cancel Pressed') },
      { text: 'OK', onPress: () => setResult('OK Pressed') },
    ]);
  };

  return (
    <View style={{ gap: 12 }}>
      <View style={{ ...card, gap: 12 }}>
        <Text className="font-semibold text-slate-900">One-button alert</Text>
        <Button title="Show Alert" onPress={showSimpleAlert} />
        <Text accessibilityLiveRegion="polite" className="text-slate-700">{simpleResult}</Text>
      </View>
      <View style={{ ...card, gap: 12 }}>
        <Text className="font-semibold text-slate-900">Cancel and OK</Text>
        <Button title="Click me" onPress={showConfirmAlert} />
        <Text accessibilityLiveRegion="polite" className="text-slate-700">{result}</Text>
      </View>
    </View>
  );
}

/* 10.1.1 Alert.prompt: a dialog with a text field (iOS only in React Native) */
function AlertPromptExample() {
  const [text, setText] = useState('');

  const show = () => {
    if (Platform.OS === 'ios') {
      Alert.prompt('Enter Name', 'Please enter your name', (value) => setText(value), 'plain-text', '');
    } else if (Platform.OS === 'web') {
      setText(window.prompt('Enter Name', '') ?? '');
    } else {
      Alert.alert('Not supported', 'Alert.prompt only works on iOS.');
    }
  };

  return (
    <View style={{ gap: 12 }}>
      <Button title="Open prompt" onPress={show} />
      <View style={card}>
        <Text style={{ fontSize: 18, color: '#0f172a' }}>You entered: {text || '—'}</Text>
        <Text style={{ marginTop: 8, color: '#64748b' }}>
          Alert.prompt is iOS-only. On web this uses window.prompt as a stand-in.
        </Text>
      </View>
    </View>
  );
}

export const lesson10: Lesson = {
  id: 10,
  title: 'Switch and Alert API',
  examples: [
    { id: 'switch', title: 'Switch', description: 'Try the basic toggle and the custom switch that changes the text color.', Component: SwitchExample, article: 'react-native-switch-api' },
    { id: 'alert-buttons', title: 'Alert.alert', description: 'Try a one-button alert and a Cancel/OK dialog with callbacks.', Component: AlertButtonsExample, article: 'react-native-alert-api' },
    { id: 'alert-prompt', title: 'Alert.prompt', description: 'Enter a name in the iOS prompt or its web equivalent.', Component: AlertPromptExample, article: 'react-native-alert-api' },
  ],
};
