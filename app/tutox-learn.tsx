import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function TutoxLearnScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tutox Learn</Text>
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.sectionTitle}>Continue Learning</Text>
        <CourseRow emoji="📐" title="Let's Math Together" progress={0.3} chapter="Chapter 3" color="#3B1F8C" />
        <CourseRow emoji="🔬" title="Science Basics" progress={0.65} chapter="Chapter 7" color="#E53E3E" />
        <CourseRow emoji="📖" title="English Grammar" progress={0.1} chapter="Chapter 1" color="#F5A623" />

        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Recommended</Text>
        <CourseRow emoji="🌍" title="Social Studies" progress={0} chapter="Not started" color="#2563EB" />
        <CourseRow emoji="💻" title="Computer Science" progress={0} chapter="Not started" color="#7C3AED" />
      </ScrollView>
    </SafeAreaView>
  );
}

function CourseRow({ emoji, title, progress, chapter, color }: {
  emoji: string; title: string; progress: number; chapter: string; color: string;
}) {
  return (
    <View style={styles.courseCard}>
      <View style={[styles.courseIcon, { backgroundColor: color + '15' }]}>
        <Text style={{ fontSize: 24 }}>{emoji}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.courseTitle}>{title}</Text>
        <Text style={styles.courseChapter}>{chapter}</Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` as any, backgroundColor: color }]} />
        </View>
      </View>
      <Text style={[styles.progressPct, { color }]}>{Math.round(progress * 100)}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8F8F8' },
  header: {
    backgroundColor: '#7C3AED',
    paddingTop: 48, paddingBottom: 16, paddingHorizontal: 16,
    flexDirection: 'row', alignItems: 'center', gap: 12,
  },
  backBtn: { width: 36, height: 36, justifyContent: 'center', alignItems: 'center' },
  backIcon: { fontSize: 28, color: '#fff', lineHeight: 32 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#fff' },
  body: { padding: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginBottom: 14 },
  courseCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  courseIcon: {
    width: 52, height: 52, borderRadius: 12,
    justifyContent: 'center', alignItems: 'center',
  },
  courseTitle: { fontSize: 14, fontWeight: '600', color: '#1A1A1A', marginBottom: 2 },
  courseChapter: { fontSize: 11, color: '#888', marginBottom: 8 },
  progressTrack: {
    height: 4, backgroundColor: '#F0F0F0',
    borderRadius: 2, overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: 2 },
  progressPct: { fontSize: 13, fontWeight: '700', minWidth: 36, textAlign: 'right' },
});