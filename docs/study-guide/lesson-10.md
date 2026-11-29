# Lesson 10: Switch and Alert API

## Switch (10)
A two-state toggle (ON/OFF), common in settings screens. It is a **controlled component**: you own the value.
The exercise starts with a basic gray/green switch and then shows a custom switch that also changes the text color.
[Switch article](https://www.geeksforgeeks.org/react-native/react-native-switch-api/)

```tsx
const [enabled, setEnabled] = useState(false);
<Switch value={enabled} onValueChange={setEnabled}
  trackColor={{ false: '#43f746', true: '#63dff2' }} thumbColor={enabled ? '#faf68c' : '#e243f7'} />
```
Props: `value`, `onValueChange` (receives the new boolean), `disabled`, `trackColor`, `thumbColor`, `ios_backgroundColor`, `style`, `testID`.

## Alert API (10.1)
Try **Show Alert** for the one-button dialog and **Click me** for the Cancel/OK example. The page shows which button callback ran.
[Alert article](https://www.geeksforgeeks.org/react-native/react-native-alert-api/)

```tsx
Alert.alert('GeeksforGeeks', 'How are you!', [
  { text: 'Cancel', style: 'cancel', onPress: () => ... },
  { text: 'OK', onPress: () => ... },
], { cancelable: true });
```
Parameters: `title`, `message`, `buttons` (array of `{ text, onPress, style }`), `options`.

| Method | Notes |
|---|---|
| `Alert.alert()` | main one |
| `Alert.prompt()` | dialog with a text field, **iOS only** |

`Alert.prompt(title, message, callbackOrButtons, type, defaultValue, keyboardType)`; `type` is `plain-text`, `secure-text` or `login-password`.

## Gotchas
- On web, Lesson 10 uses the browser’s `window.alert`, `window.confirm`, and `window.prompt` for the three dialogs.
- Button `onPress` callbacks are how you react to the user's choice (confirm a delete, cancel, etc.).

## Check yourself
1. Why is Switch called a controlled component?
2. How do you react to the OK button in `Alert.alert`?
3. Which platform supports `Alert.prompt`?
