# Lesson 7: React Native components

## What React Native is

React Native uses React and JavaScript to build Android and iOS apps. React DOM
renders elements such as `div` and `p` into the browser DOM. React Native uses
components such as `View` and `Text` that render to platform views on Android
and iOS. Both use JSX, props, and state.

## How the app runs (7.1–7.5, 7.9–7.11)

1. A JavaScript engine such as Hermes executes the app’s JavaScript. React calls
   components to determine which elements to show.
2. The native renderer computes the layout and updates the platform views.
3. Native events such as taps reach JavaScript handlers. When a handler changes
   state, React calculates the next update.

Native UI components provide the interface. Native modules expose platform
functionality to JavaScript, such as persistent storage in Lesson 9.
The book's bridge diagrams describe the legacy architecture, which exchanged
serialized messages between JavaScript and native code. This project uses the
New Architecture. JSI lets JavaScript interact with native code, TurboModules
provide native module access, and Fabric handles native rendering.

See [React Native’s architecture overview](https://reactnative.dev/architecture/landing-page)
and [render pipeline](https://reactnative.dev/architecture/render-pipeline).

## Run the exercises (7.8, 7.13)

You need Node.js and npm. From the repository root, run `cd mobile`, then
`npm ci` and `npm start`. Press `w` for the web preview or use a compatible
Expo Go installation to open the QR code on a phone. Pick Lesson 7 on the
Lessons screen to try the examples.

## Core components
| Component | Use |
|---|---|
| `View` | container / layout box |
| `Text` | shows text (all text must be inside it) |
| `Image` | picture |
| `ScrollView` | scrollable content |
| `FlatList` | long lists, only renders what is visible |
| `TextInput`, `Button` | input and action (lesson 9) |

```tsx
<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'green' }}>
  <Text style={{ color: 'white' }}>GeeksForGeeks</Text>
</View>
```

## Alert and Button
`Alert.alert('Title')` shows a native dialog. `<Button title="Press Me" onPress={...} color="green" />` is the simplest tappable button.

## Importing components (7.12–7.13)

A module can export one default value and multiple named values. A named
import uses braces and matches the exported name. A default import can choose
a local name. Try **Importing a Component** to see the green `View` and `Text`
example and the `Button` that opens an alert.

```tsx
// Alternatives for importing from the same module.
import ImportCard from './lesson-07-import-card';
import { ImportNote } from './lesson-07-import-card';
// Or combine them into a single import.
import ImportCard, { ImportNote } from './lesson-07-import-card';
```

## ScrollView vs FlatList
- **ScrollView** renders every child at once. Good for a short list.
- **FlatList** renders rows lazily (`data`, `renderItem`, `keyExtractor`). Use it for long lists.
- **ListView** shows the original API beside the current one and runs both the three-item list and the custom topic rows with `FlatList`. Pass an array to `data` in place of `DataSource` and use `renderItem` in place of `renderRow`.
- **ScrollView** uses the tutorial’s fifteen-item product list. Scroll to Item 15 and tap **Order** to see which item the button belongs to.
- ScrollView needs a bounded height to scroll inside a screen.

## Navigation
- **Tab navigation**: open **Tab navigation** and use the bottom bar to switch between Home, Notifications, and Settings. Files under `mobile/src/app/tabs-demo/` define the screens and Expo Router’s `Tabs` layout connects them.
- **Drawer navigation**: a side menu. Implemented with Expo Router's `Drawer` in `app/drawer-demo/`. Open it with a button or a swipe from the left edge.

## Check yourself
1. Why can't you put a bare string inside a `View`?
2. When would you pick FlatList over ScrollView?
3. What does `flex: 1` do?
