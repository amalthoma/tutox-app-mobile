import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/Colors';

export default function SchoolScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>School</Text>
      </View>
      <View style={styles.body}>
        <View style={styles.iconCircle}>
          <Text style={styles.iconEmoji}>🏛️</Text>
        </View>
        <Text style={styles.title}>School</Text>
        <Text style={styles.subtitle}>School details, notices and announcements will appear here.</Text>

        <View style={styles.cardRow}>
          <MinimalCard label="Notices" value="3 New" color="#E53E3E" />
          <MinimalCard label="Events" value="2 Upcoming" color="#3B1F8C" />
        </View>
        <View style={styles.cardRow}>
          <MinimalCard label="Circulars" value="View All" color="#F5A623" />
          <MinimalCard label="Staff" value="Directory" color="#2563EB" />
        </View>
      </View>
    </SafeAreaView>
  );
}

function MinimalCard({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <View style={[styles.card, { borderLeftColor: color }]}>
      <Text style={styles.cardLabel}>{label}</Text>
      <Text style={[styles.cardValue, { color }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8F8F8' },
  header: {
    backgroundColor: '#E53E3E',
    paddingTop: 48,
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: { width: 36, height: 36, justifyContent: 'center', alignItems: 'center' },
  backIcon: { fontSize: 28, color: '#fff', lineHeight: 32 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#fff' },
  body: { flex: 1, padding: 20, alignItems: 'center' },
  iconCircle: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: '#fff', justifyContent: 'center',
    alignItems: 'center', marginTop: 24, marginBottom: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, shadowRadius: 8, elevation: 4,
  },
  iconEmoji: { fontSize: 36 },
  title: { fontSize: 22, fontWeight: '700', color: '#1A1A1A', marginBottom: 8 },
  subtitle: { fontSize: 13, color: '#666', textAlign: 'center', marginBottom: 28, lineHeight: 20 },
  cardRow: { flexDirection: 'row', gap: 12, marginBottom: 12, width: '100%' },
  card: {
    flex: 1, backgroundColor: '#fff', borderRadius: 12,
    padding: 16, borderLeftWidth: 4,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  cardLabel: { fontSize: 12, color: '#888', marginBottom: 4 },
  cardValue: { fontSize: 15, fontWeight: '700' },
});