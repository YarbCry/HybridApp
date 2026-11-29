import { router } from 'expo-router';
import { Button, FlatList, ScrollView, Text, View } from 'react-native';

import { showAlert } from './alert';
import ImportCard, { ImportNote } from './lesson-07-import-card';
import { TopicRow } from './topic-row';
import type { Lesson } from './types';

const topics = ['Data Structures', 'STL', 'C++', 'Java', 'Python', 'ReactJS', 'Angular', 'NodeJS'];
const basicItems = ['Item 1', 'Item 2', 'Item 3'];

function ImportingComponentsExample() {
  return (
    <View className="gap-4">
      <ImportCard>
        <ImportNote label="Import View and Text" code="import { View, Text } from 'react-native';" />
        <View className="h-32 items-center justify-center bg-green-700">
          <Text className="text-lg text-white">GeeksforGeeks</Text>
        </View>
      </ImportCard>
      <ImportCard>
        <ImportNote label="Import Button and Alert" code="import { Alert, Button } from 'react-native';" />
        <Button title="Press Me" color="green" onPress={() => showAlert('Welcome to GeeksforGeeks!')} />
      </ImportCard>
      <ImportCard>
        <ImportNote label="Default import" code="import ImportCard from './lesson-07-import-card';" />
        <ImportNote label="Combined import" code="import ImportCard, { ImportNote } from './lesson-07-import-card';" />
      </ImportCard>
    </View>
  );
}

const orderItems = Array.from({ length: 15 }, (_, i) => ({ id: i + 1, name: `Item ${i + 1}`, price: (i + 1) * 10 }));

function ScrollItemsExample() {
  return (
    <ScrollView
      nestedScrollEnabled
      style={{ height: 420 }}
      contentContainerStyle={{ gap: 12, padding: 4 }}>
      {orderItems.map((it) => (
        <View
          key={it.id}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 12,
            borderRadius: 10,
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: '#e2e8f0',
          }}>
          <Text style={{ fontSize: 18 }}>
            {it.name} <Text style={{ color: '#C2185B' }}>${it.price}</Text>
          </Text>
          <Button title="Order" color="#FFC107" onPress={() => showAlert(`Ordered ${it.name}`)} />
        </View>
      ))}
    </ScrollView>
  );
}

function ListViewMigrationExample() {
  return (
    <View className="gap-4">
      <ImportCard>
        <ImportNote label="Legacy ListView API" code={'const source = new ListView.DataSource({\n  rowHasChanged: (previous, next) => previous !== next,\n}).cloneWithRows(items);\n<ListView dataSource={source} renderRow={drawRow} />'} />
        <ImportNote label="Current React Native API" code="<FlatList data={items} renderItem={({ item }) => drawRow(item)} />" />
      </ImportCard>
      <ImportCard>
        <Text className="font-semibold text-slate-900">Three-item list</Text>
        <FlatList
          data={basicItems}
          keyExtractor={(item) => item}
          scrollEnabled={false}
          renderItem={({ item }) => <Text className="p-2 text-base text-slate-900">{item}</Text>}
        />
      </ImportCard>
      <ImportCard>
        <Text className="font-semibold text-slate-900">Topic list with custom rows</Text>
        <FlatList
          data={topics}
          keyExtractor={(topic) => topic}
          scrollEnabled={false}
          renderItem={({ item }) => <TopicRow title={item} />}
        />
      </ImportCard>
    </View>
  );
}

function TabsExample() {
  return (
    <Button title="Open bottom tabs" color="#047857" onPress={() => router.push('/tabs-demo')} />
  );
}

function DrawerExample() {
  return (
    <Button title="Open drawer demo" color="#047857" onPress={() => router.push('/drawer-demo')} />
  );
}

export const lesson07: Lesson = {
  id: 7,
  title: 'React Native components',
  examples: [
    { id: 'component-imports', title: 'Importing a Component', description: 'Try the green View and Text example, then press the Button to show an alert.', Component: ImportingComponentsExample, article: 'how-to-import-components-in-react-native' },
    { id: 'flatlist', title: 'ListView', description: 'Compare the legacy API with FlatList and run both list exercises.', Component: ListViewMigrationExample, article: 'react-native-listview-component' },
    { id: 'scroll-items', title: 'ScrollView', description: 'Scroll through fifteen products with prices and Order buttons.', Component: ScrollItemsExample, article: 'react-native-scrollview-component' },
    { id: 'tabs', title: 'Tab Navigation', description: 'Switch between Home, Notifications, and Settings with the bottom bar.', Component: TabsExample, article: 'react-native-tab-navigation-component' },
    { id: 'drawer', title: 'Drawer Navigation', description: 'Use the side menu to open Home, Notifications, or About.', Component: DrawerExample, article: 'react-native-drawer-navigation-component' },
  ],
};
