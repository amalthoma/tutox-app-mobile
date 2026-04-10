import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/Colors';

export default function FeePayScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Fee Pay</Text>
      </View>
      <View style={styles.body}>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Amount Due</Text>
          <Text style={styles.balanceAmount}>₹3,850</Text>
          <Text style={styles.balanceDue}>Due: 28 January 2025</Text>
          <TouchableOpacity style={styles.payBtn}>
            <Text style={styles.payBtnText}>Pay Now</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Payment History</Text>
        <HistoryRow label="Term 2 Fee" date="Oct 2024" amount="₹3,850" status="Paid" />
        <HistoryRow label="Term 1 Fee" date="Jun 2024" amount="₹3,850" status="Paid" />
        <HistoryRow label="Admission Fee" date="Jan 2024" amount="₹5,000" status="Paid" />
      </View>
    </SafeAreaView>
  );
}

function HistoryRow({ label, date, amount, status }: { label: string; date: string; amount: string; status: string }) {
  return (
    <View style={styles.historyRow}>
      <View style={{ flex: 1 }}>
        <Text style={styles.historyLabel}>{label}</Text>
        <Text style={styles.historyDate}>{date}</Text>
      </View>
      <Text style={styles.historyAmount}>{amount}</Text>
      <View style={styles.paidBadge}>
        <Text style={styles.paidBadgeText}>{status}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8F8F8' },
  header: {
    backgroundColor: '#E53E3E',
    paddingTop: 48, paddingBottom: 16, paddingHorizontal: 16,
    flexDirection: 'row', alignItems: 'center', gap: 12,
  },
  backBtn: { width: 36, height: 36, justifyContent: 'center', alignItems: 'center' },
  backIcon: { fontSize: 28, color: '#fff', lineHeight: 32 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#fff' },
  body: { flex: 1, padding: 20 },
  balanceCard: {
    backgroundColor: '#3B1F8C', borderRadius: 16,
    padding: 24, alignItems: 'center', marginBottom: 28,
  },
  balanceLabel: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 6 },
  balanceAmount: { fontSize: 36, fontWeight: '800', color: '#F5C518', marginBottom: 4 },
  balanceDue: { fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 20 },
  payBtn: {
    backgroundColor: '#F5C518', borderRadius: 10,
    paddingHorizontal: 36, paddingVertical: 12,
  },
  payBtnText: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginBottom: 14 },
  historyRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', borderRadius: 12,
    padding: 14, marginBottom: 10, gap: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  historyLabel: { fontSize: 13, fontWeight: '600', color: '#1A1A1A', marginBottom: 2 },
  historyDate: { fontSize: 11, color: '#888' },
  historyAmount: { fontSize: 14, fontWeight: '700', color: '#1A1A1A', marginRight: 8 },
  paidBadge: { backgroundColor: '#D1FAE5', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  paidBadgeText: { fontSize: 11, fontWeight: '700', color: '#065F46' },
});