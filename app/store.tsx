import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function StoreScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Store</Text>
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.sectionTitle}>Stationery</Text>
        <View style={styles.grid}>
          <StoreItem emoji="📓" name="Notebook" price="₹45" />
          <StoreItem emoji="✏️" name="Pencil Set" price="₹30" />
          <StoreItem emoji="📏" name="Geometry Box" price="₹120" />
          <StoreItem emoji="🎒" name="School Bag" price="₹850" />
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Books</Text>
        <View style={styles.grid}>
          <StoreItem emoji="📘" name="Math Textbook" price="₹220" />
          <StoreItem emoji="📗" name="Science Book" price="₹195" />
          <StoreItem emoji="📙" name="English Reader" price="₹175" />
          <StoreItem emoji="📕" name="History Book" price="₹160" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function StoreItem({ emoji, name, price }: { emoji: string; name: string; price: string }) {
  return (
    <View style={styles.itemCard}>
      <View style={styles.itemThumb}>
        <Text style={{ fontSize: 32 }}>{emoji}</Text>
      </View>
      <Text style={styles.itemName}>{name}</Text>
      <View style={styles.itemFooter}>
        <Text style={styles.itemPrice}>{price}</Text>
        <TouchableOpacity style={styles.addBtn}>
          <Text style={styles.addBtnText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8F8F8' },
  header: {
    backgroundColor: '#F59E0B',
    paddingTop: 48, paddingBottom: 16, paddingHorizontal: 16,
    flexDirection: 'row', alignItems: 'center', gap: 12,
  },
  backBtn: { width: 36, height: 36, justifyContent: 'center', alignItems: 'center' },
  backIcon: { fontSize: 28, color: '#fff', lineHeight: 32 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#fff' },
  body: { padding: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginBottom: 14 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  itemCard: {
    width: '47%', backgroundColor: '#fff', borderRadius: 14,
    padding: 14, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  itemThumb: {
    width: '100%', height: 80, borderRadius: 10,
    backgroundColor: '#FEF3C7', justifyContent: 'center',
    alignItems: 'center', marginBottom: 10,
  },
  itemName: { fontSize: 13, fontWeight: '600', color: '#1A1A1A', marginBottom: 8 },
  itemFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemPrice: { fontSize: 14, fontWeight: '700', color: '#F59E0B' },
  addBtn: {
    width: 28, height: 28, borderRadius: 8,
    backgroundColor: '#F59E0B', justifyContent: 'center', alignItems: 'center',
  },
  addBtnText: { fontSize: 18, color: '#fff', lineHeight: 22 },
});