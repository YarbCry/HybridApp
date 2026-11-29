import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  FlatList,
  Text,
  TouchableHighlight,
  View,
} from 'react-native';

import type { Lesson } from './types';
import { showAlert } from './alert';
import { TopicRow } from './topic-row';

const card = {
  backgroundColor: '#fff',
  borderWidth: 1,
  borderColor: '#e2e8f0',
  borderRadius: 16,
  padding: 20,
} as const;

/* 8.1 ActivityIndicator: spinner for 3 seconds, then content (book p.116) */
function LoadingCard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={{ ...card, height: 200, alignItems: 'center', justifyContent: 'center', gap: 12 }}>
      {loading ? (
        <>
          <ActivityIndicator size="large" color="blue" />
          <Text className="text-slate-500">Loading for 3 seconds…</Text>
        </>
      ) : (
        <Text className="text-lg font-semibold text-slate-900">Content Loaded Successfully!</Text>
      )}
    </View>
  );
}

function ActivityIndicatorExample() {
  const [run, setRun] = useState(0);

  return (
    <View style={{ gap: 16 }}>
      <View className="gap-2">
        <Text className="font-semibold text-slate-900">Timed loading</Text>
        <LoadingCard key={run} />
        <Button title="Restart timer" onPress={() => setRun((current) => current + 1)} />
      </View>
      <View className="gap-2">
        <Text className="font-semibold text-slate-900">Always-running spinner</Text>
        <View style={{ ...card, alignItems: 'center', gap: 12 }}>
          <ActivityIndicator size="large" color="lightgreen" />
          <Text className="text-base text-slate-700">Loading...</Text>
        </View>
      </View>
    </View>
  );
}

/* 8.3 Dumb components: UI only, data comes in through props */
function Greeting({ name }: { name: string }) {
  return (
    <View>
      <Text className="text-lg text-slate-900">Hello, {name}</Text>
    </View>
  );
}

function GFG() {
  return (
    <View style={{ backgroundColor: 'green', alignItems: 'center', padding: 4 }}>
      <Text style={{ fontSize: 25, color: 'white', margin: 10 }}>Geeksforgeeks</Text>
    </View>
  );
}

function DumbComponentExample() {
  return (
    <View style={{ gap: 16 }}>
      <View style={card}>
        <Text className="mb-2 text-xs font-bold uppercase text-slate-400">Greeting (props)</Text>
        <Greeting name="Rahul" />
      </View>
      <View style={{ ...card, gap: 8 }}>
        <Text className="mb-1 text-xs font-bold uppercase text-slate-400">GFG used 3 times</Text>
        <GFG />
        <GFG />
        <GFG />
      </View>
    </View>
  );
}

/* 8.4 TouchableHighlight */
function TouchableHighlightExample() {
  return (
    <View style={{ ...card, alignItems: 'center', gap: 24 }}>
      <TouchableHighlight
        accessibilityRole="button"
        onPress={() => showAlert('Button Pressed')}
        underlayColor="lightgray"
        className="rounded-lg px-5 py-3">
        <Text className="text-lg text-slate-900">Click Me</Text>
      </TouchableHighlight>
      <TouchableHighlight
        accessibilityRole="button"
        onPress={() => showAlert('Touchable Highlight pressed.')}
        activeOpacity={0.5}
        underlayColor="#67c904"
        style={{
          height: 50,
          width: 200,
          borderRadius: 10,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#4287f5',
        }}>
        <Text style={{ color: '#fff', fontSize: 18 }}>Click Me!</Text>
      </TouchableHighlight>
    </View>
  );
}

/* 8.5 FlatList: simple array of strings */
const fruits = ['Apple', 'Banana', 'Mango', 'Orange'];

function FlatListFruitsExample() {
  return (
    <View style={card}>
      <FlatList
        data={fruits}
        scrollEnabled={false}
        renderItem={({ item }) => <Text style={{ fontSize: 18, paddingVertical: 6 }}>{item}</Text>}
        keyExtractor={(item) => item}
      />
    </View>
  );
}

/* 8.5 FlatList: rows with separator, header and empty component */
const topics = [
  'Data Structures', 'STL', 'C++', 'Java', 'Python', 'ReactJS', 'Angular', 'NodeJs',
  'PHP', 'MongoDb', 'MySql', 'Android', 'iOS', 'Hadoop', 'Ajax', 'Ruby', 'Rails', '.Net', 'Perl',
];

function FlatListTopicsExample() {
  const [data, setData] = useState(topics);
  return (
    <View style={{ flex: 1, gap: 12 }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        <Button title="Show empty list" color="#475569" onPress={() => setData([])} />
        <Button title="Restore topics" color="#047857" onPress={() => setData(topics)} />
      </View>
      <View style={{ ...card, flex: 1, padding: 0, overflow: 'hidden' }}>
        <FlatList
          data={data}
          keyExtractor={(item) => item}
          ListHeaderComponent={
            <Text style={{ padding: 16, fontWeight: '700', color: '#0f172a' }}>FlatList in React Native</Text>
          }
          ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: '#f1f5f9' }} />}
          ListEmptyComponent={<Text style={{ padding: 16, color: '#94a3b8' }}>No data</Text>}
          renderItem={({ item }) => <TopicRow title={item} />}
        />
      </View>
    </View>
  );
}

export const lesson08: Lesson = {
  id: 8,
  title: 'ActivityIndicator, Dumb Components, TouchableHighlight, FlatList',
  examples: [
    { id: 'activity-indicator', title: 'ActivityIndicator', description: 'Try a three-second spinner and a spinner that keeps running.', Component: ActivityIndicatorExample, article: 'react-native-activityindicator-component' },
    { id: 'dumb-components', title: 'Dumb Components', description: 'Render a greeting from props and reuse the same banner three times.', Component: DumbComponentExample, article: 'dumb-components-in-react-native' },
    { id: 'touchable-highlight', title: 'TouchableHighlight', description: 'Press the basic or styled control to see its underlay and alert.', Component: TouchableHighlightExample, article: 'what-is-the-touchablehighlight-in-react-native' },
    { id: 'flatlist-basic', title: 'FlatList: fruit list', description: 'Render the article’s four fruits with renderItem.', Component: FlatListFruitsExample, article: 'react-native-flatlist-component' },
    { id: 'flatlist-rows', title: 'FlatList: topic rows', description: 'Scroll through the topic rows and try the empty state.', Component: FlatListTopicsExample, article: 'react-native-flatlist-component', ownsScroll: true },
  ],
};
