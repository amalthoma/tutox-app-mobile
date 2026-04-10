import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function LibraryScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Library</Text>
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <Text style={styles.searchPlaceholder}>Search books...</Text>
        </View>

        <Text style={styles.sectionTitle}>Currently Borrowed</Text>
        <BookRow emoji="📘" title="Mathematics Vol. 2" due="Due: 15 Jan" status="due" />
        <BookRow emoji="📗" title="General Science" due="Due: 22 Jan" status="ok" />

        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Available Books</Text>
        <BookRow emoji="📙" title="World History" due="Available" status="ok" />
        <BookRow emoji="📕" title="English Literature" due="Available" status="ok" />
        <BookRow emoji="📓" title="Computer Fundamentals" due="Available" status="ok" />
        <BookRow emoji="📒" title="Environmental Science" due="Available" status="ok" />
      </ScrollView>
    </SafeAreaView>
  );
}

function BookRow({ emoji, title, due, status }: {
  emoji: string; title: string; due: string; status: 'ok' | 'due';
}) {
  return (
    <View style={styles.bookRow}>
      <View style={styles.bookIcon}>
        <Text style={{ fontSize: 24 }}>{emoji}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.bookTitle}>{title}</Text>
        <Text style={[styles.bookDue, status === 'due' && { color: '#E53E3E' }]}>{due}</Text>
      </View>
      <TouchableOpacity style={[styles.actionBtn, status === 'due' ? styles.returnBtn : styles.borrowBtn]}>
        <Text style={styles.actionBtnText}>{status === 'due' ? 'Return' : 'Borrow'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8F8F8' },
  header: {
    backgroundColor: '#2563EB',
    paddingTop: 48, paddingBottom: 16, paddingHorizontal: 16,
    flexDirection: 'row', alignItems: 'center', gap: 12,
  },
  backBtn: { width: 36, height: 36, justifyContent: 'center', alignItems: 'center' },
  backIcon: { fontSize: 28, color: '#fff', lineHeight: 32 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#fff' },
  body: { padding: 20 },
  searchBox: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 24,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  searchIcon: { fontSize: 16 },
  searchPlaceholder: { fontSize: 14, color: '#aaa' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginBottom: 14 },
  bookRow: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  bookIcon: {
    width: 48, height: 48, borderRadius: 10,
    backgroundColor: '#EFF6FF', justifyContent: 'center', alignItems: 'center',
  },
  bookTitle: { fontSize: 13, fontWeight: '600', color: '#1A1A1A', marginBottom: 2 },
  bookDue: { fontSize: 11, color: '#888' },
  actionBtn: { borderRadius: 8, paddingHorizontal: 14, paddingVertical: 7 },
  borrowBtn: { backgroundColor: '#EFF6FF' },
  returnBtn: { backgroundColor: '#FEE2E2' },
  actionBtnText: { fontSize: 12, fontWeight: '700', color: '#1A1A1A' },
});