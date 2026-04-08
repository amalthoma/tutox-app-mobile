// app/select-school.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/Colors';

interface School {
  id: string;
  name: string;
  schoolId: string;
  address: string;
}

const SCHOOLS: School[] = [
  {
    id: '1',
    name: 'School Name',
    schoolId: '123456',
    address: '842 Gulf Street Rosedale, NY 11422',
  },
  {
    id: '2',
    name: 'School Name',
    schoolId: '123456',
    address: '842 Gulf Street Rosedale, NY 11422',
  },
];

export default function SelectSchoolScreen() {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string>(SCHOOLS[0].id);

  const handleContinue = () => {
    if (selectedId) {
      router.push('/dashboard');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Card */}
        <View style={styles.card}>
          <Text style={styles.title}>Select School</Text>
          <Text style={styles.subtitle}>Choose a school to proceed</Text>

          {/* School List */}
          <View style={styles.schoolList}>
            {SCHOOLS.map((school) => {
              const isSelected = school.id === selectedId;
              return (
                <TouchableOpacity
                  key={school.id}
                  style={[
                    styles.schoolCard,
                    isSelected && styles.schoolCardSelected,
                  ]}
                  onPress={() => setSelectedId(school.id)}
                  activeOpacity={0.8}
                >
                  {/* Radio Button */}
                  <View style={styles.radioWrap}>
                    <View
                      style={[
                        styles.radioOuter,
                        isSelected && styles.radioOuterSelected,
                      ]}
                    >
                      {isSelected && <View style={styles.radioInner} />}
                    </View>
                  </View>

                  {/* Info */}
                  <View style={styles.schoolInfo}>
                    <Text style={styles.schoolName}>{school.name}</Text>
                    <Text style={styles.schoolMeta}>
                      School ID: {school.schoolId}
                    </Text>
                    <Text style={styles.schoolAddress}>{school.address}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Continue Button */}
          <TouchableOpacity
            style={[
              styles.continueButton,
              !selectedId && styles.continueButtonDisabled,
            ]}
            onPress={handleContinue}
            activeOpacity={0.85}
            disabled={!selectedId}
          >
            <Text style={styles.continueButtonText}>CONTINUE</Text>
          </TouchableOpacity>

          {/* Support */}
          <View style={styles.supportRow}>
            <Text style={styles.supportText}>Having issues? </Text>
            <TouchableOpacity>
              <Text style={styles.supportLink}>Contact Support</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },

  // Card
  card: {
    width: '100%',
    backgroundColor: Colors.white,
    borderRadius: 20,
    paddingHorizontal: 24,
    paddingTop: 36,
    paddingBottom: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 28,
  },

  // School List
  schoolList: {
    gap: 12,
    marginBottom: 28,
  },
  schoolCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: 12,
    padding: 14,
    backgroundColor: Colors.white,
  },
  schoolCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.white,
  },

  // Radio
  radioWrap: {
    marginRight: 12,
    paddingTop: 2,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: Colors.inputBorder,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioOuterSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary,
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.white,
  },

  // School Info
  schoolInfo: {
    flex: 1,
  },
  schoolName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 3,
  },
  schoolMeta: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  schoolAddress: {
    fontSize: 13,
    color: Colors.textPrimary,
  },

  // Continue Button
  continueButton: {
    backgroundColor: Colors.primary,
    borderRadius: 30,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  continueButtonDisabled: {
    opacity: 0.5,
  },
  continueButtonText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 1.5,
  },

  // Support
  supportRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  supportText: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  supportLink: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '600',
  },
});
