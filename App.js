import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Pressable,
  StatusBar,
  ScrollView,
} from 'react-native';

const INITIAL_TASKS = [
  { id: '1', title: 'Plan your priorities', time: '9:00 AM', done: true, icon: '✦' },
  { id: '2', title: 'Work on your project', time: '11:00 AM', done: false, icon: '⌘' },
  { id: '3', title: 'Take a short break', time: '1:00 PM', done: false, icon: '☕' },
  { id: '4', title: 'Review today’s progress', time: '5:00 PM', done: false, icon: '✓' },
];

export default function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [activeTab, setActiveTab] = useState('Today');

  const completed = useMemo(() => tasks.filter((task) => task.done).length, [tasks]);
  const progress = tasks.length ? completed / tasks.length : 0;

  const toggleTask = (id) => {
    setTasks((current) =>
      current.map((task) => task.id === id ? { ...task, done: !task.done } : task)
    );
  };

  const resetTasks = () => setTasks((current) => current.map((task) => ({ ...task, done: false })));

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F8FC" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>SUNDAY, DECEMBER 20</Text>
            <Text style={styles.greeting}>Good evening, Sujal 👋</Text>
            <Text style={styles.subtitle}>Small steps make big progress.</Text>
          </View>
          <View style={styles.avatar}><Text style={styles.avatarText}>S</Text></View>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressTop}>
            <View>
              <Text style={styles.cardEyebrow}>YOUR DAILY PROGRESS</Text>
              <Text style={styles.progressTitle}>{completed} of {tasks.length} tasks done</Text>
            </View>
            <Text style={styles.progressPercent}>{Math.round(progress * 100)}%</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
          </View>
          <Text style={styles.progressHint}>{completed === tasks.length ? 'Amazing! You completed everything.' : 'Keep going. You’re doing great!'}</Text>
        </View>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Today’s tasks</Text>
            <Text style={styles.sectionSubtitle}>Your plan for a productive day</Text>
          </View>
          <Pressable onPress={resetTasks} style={({ pressed }) => [styles.resetButton, pressed && styles.pressed]}>
            <Text style={styles.resetText}>Reset</Text>
          </Pressable>
        </View>

        <View style={styles.taskList}>
          {tasks.map((task) => (
            <View key={task.id} style={styles.taskRow}>
              <View style={[styles.taskIcon, task.done && styles.taskIconDone]}>
                <Text style={styles.taskIconText}>{task.icon}</Text>
              </View>
              <View style={styles.taskInfo}>
                <Text style={[styles.taskTitle, task.done && styles.taskTitleDone]}>{task.title}</Text>
                <Text style={styles.taskTime}>{task.time}</Text>
              </View>
              <Pressable
                accessibilityRole="checkbox"
                accessibilityState={{ checked: task.done }}
                accessibilityLabel={`${task.done ? 'Mark incomplete' : 'Complete'} ${task.title}`}
                onPress={() => toggleTask(task.id)}
                style={({ pressed }) => [styles.checkButton, task.done && styles.checkButtonDone, pressed && styles.pressed]}
              >
                <Text style={[styles.checkText, task.done && styles.checkTextDone]}>{task.done ? '✓' : ''}</Text>
              </Pressable>
            </View>
          ))}
        </View>

        <View style={styles.tipCard}>
          <Text style={styles.tipIcon}>💡</Text>
          <View style={styles.tipCopy}>
            <Text style={styles.tipTitle}>A little reminder</Text>
            <Text style={styles.tipText}>Focus on one task at a time. Consistency is the key.</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        {['Today', 'Explore', 'Profile'].map((tab) => (
          <Pressable key={tab} onPress={() => setActiveTab(tab)} style={styles.navItem}>
            <Text style={[styles.navIcon, activeTab === tab && styles.navActive]}> {tab === 'Today' ? '▦' : tab === 'Explore' ? '⌕' : '◉'} </Text>
            <Text style={[styles.navLabel, activeTab === tab && styles.navActive]}>{tab}</Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F8FC' },
  scrollContent: { paddingHorizontal: 22, paddingTop: 22, paddingBottom: 24 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 26 },
  eyebrow: { color: '#858BA3', fontSize: 11, fontWeight: '700', letterSpacing: 1.3, marginBottom: 8 },
  greeting: { color: '#20243A', fontSize: 23, fontWeight: '800' },
  subtitle: { color: '#858BA3', fontSize: 13, marginTop: 6 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#E8E7FF', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#6558D3', fontSize: 19, fontWeight: '800' },
  progressCard: { backgroundColor: '#6256D9', borderRadius: 22, padding: 21, marginBottom: 29, shadowColor: '#6256D9', shadowOpacity: 0.18, shadowRadius: 12, shadowOffset: { width: 0, height: 7 }, elevation: 4 },
  progressTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  cardEyebrow: { color: '#D7D3FF', fontSize: 10, fontWeight: '700', letterSpacing: 1.1 },
  progressTitle: { color: '#FFFFFF', fontSize: 19, fontWeight: '800', marginTop: 7 },
  progressPercent: { color: '#FFFFFF', fontSize: 24, fontWeight: '800' },
  progressTrack: { height: 8, borderRadius: 8, backgroundColor: '#8D84E8', overflow: 'hidden' },
  progressFill: { height: 8, borderRadius: 8, backgroundColor: '#FFFFFF' },
  progressHint: { color: '#E5E2FF', fontSize: 12, marginTop: 12 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 15 },
  sectionTitle: { color: '#20243A', fontSize: 19, fontWeight: '800' },
  sectionSubtitle: { color: '#9297AA', fontSize: 12, marginTop: 5 },
  resetButton: { paddingVertical: 8, paddingHorizontal: 13, borderRadius: 12, backgroundColor: '#ECEBFF' },
  resetText: { color: '#6256D9', fontSize: 12, fontWeight: '700' },
  taskList: { gap: 11 },
  taskRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 17, padding: 14, borderWidth: 1, borderColor: '#EFF0F6' },
  taskIcon: { width: 42, height: 42, borderRadius: 14, backgroundColor: '#F0EFFF', alignItems: 'center', justifyContent: 'center' },
  taskIconDone: { backgroundColor: '#E7F7EF' },
  taskIconText: { color: '#6558D3', fontSize: 18, fontWeight: '700' },
  taskInfo: { flex: 1, marginLeft: 12 },
  taskTitle: { color: '#30344A', fontSize: 14, fontWeight: '700' },
  taskTitleDone: { color: '#9DA1B0', textDecorationLine: 'line-through' },
  taskTime: { color: '#A0A4B3', fontSize: 11, marginTop: 5 },
  checkButton: { width: 27, height: 27, borderRadius: 9, borderWidth: 1.5, borderColor: '#D7D9E5', alignItems: 'center', justifyContent: 'center' },
  checkButtonDone: { backgroundColor: '#29B777', borderColor: '#29B777' },
  checkText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  checkTextDone: { color: '#FFFFFF' },
  tipCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF7E9', borderRadius: 17, padding: 16, marginTop: 20 },
  tipIcon: { fontSize: 23, marginRight: 12 },
  tipCopy: { flex: 1 },
  tipTitle: { color: '#6D552C', fontSize: 13, fontWeight: '800', marginBottom: 4 },
  tipText: { color: '#947B53', fontSize: 12, lineHeight: 18 },
  bottomNav: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', backgroundColor: '#FFFFFF', paddingTop: 12, paddingBottom: 10, borderTopWidth: 1, borderTopColor: '#ECEEF4' },
  navItem: { alignItems: 'center', minWidth: 70, gap: 3 },
  navIcon: { color: '#A5A9B8', fontSize: 20, fontWeight: '700' },
  navLabel: { color: '#A5A9B8', fontSize: 10, fontWeight: '600' },
  navActive: { color: '#6256D9' },
  pressed: { opacity: 0.7, transform: [{ scale: 0.98 }] },
});
