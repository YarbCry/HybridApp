# Lesson 9: AsyncStorage, Button, TextInput, Pressable

## AsyncStorage (9, 9.1)
Saves small key-value strings on the device. Data survives closing the app. All methods are **asynchronous** (return Promises), so use `await`.

```tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
await AsyncStorage.setItem('username', 'Rahul');
const value = await AsyncStorage.getItem('username'); // string | null
```
| Method | Does |
|---|---|
| `setItem(key, value)` | save |
| `getItem(key)` | read (null if missing) |
| `removeItem(key)` | delete one |
| `clear()` | remove all AsyncStorage keys for the app |
| `getAllKeys()` | list keys |
| `multiSet / multiGet / multiRemove` | several at once |

Install with `npx expo install @react-native-async-storage/async-storage`. Use `JSON.stringify` and `JSON.parse` for objects. Use AsyncStorage for small, non-sensitive values such as settings and wrap calls in `try/catch`. The name and add/get examples each save, read, and remove a separate key.

## Button (9.2)
`<Button title="Click Me" onPress={fn} color="..." disabled />`. The first button in the exercise opens an alert. The second updates a counter.

```tsx
const [count, setCount] = useState(0);
<Button title="Click Me" onPress={() => setCount((current) => current + 1)} />
```

## TextInput (9.3)
A controlled input: the value lives in state.

```tsx
const [name, setName] = useState('');
<TextInput value={name} onChangeText={setName} placeholder="Enter Name" />
```
Useful props: `placeholder`, `secureTextEntry` (password), `keyboardType` (`numeric`, `email-address`), `maxLength`, `multiline`, `autoCapitalize`, `editable`. Events: `onChangeText`, `onSubmitEditing`, `onFocus`, `onBlur`.

## Pressable (9.4)
The flexible, modern press handler. Wrap any element.

```tsx
<Pressable onPress={...} onLongPress={...} onPressIn={...} onPressOut={...}>
  <Text>Press Me</Text>
</Pressable>
```
Its `style` can be a function of `{ pressed }` to change appearance while pressed. Compare: `Button` (fixed look), `TouchableHighlight` (older), `Pressable` (most control).

## Check yourself
1. Why must AsyncStorage calls use `await`?
2. What does "controlled input" mean?
3. When pick `Pressable` over `Button`?
