// app/dashboard.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Colors } from '@/constants/Colors';
import { SvgProps } from 'react-native-svg';
import Home from '../components/icons/Home';
import Academic from '../components/icons/Academic';
import Today from '../components/icons/Today';
import Exams from '../components/icons/Exams';
import Profile from '../components/icons/Profile';

const { width } = Dimensions.get('window');

// Weekly performance data
const WEEKLY_DATA = [
  { week: 'W1', value: 60, color: '#F5C76A' },
  { week: 'W2', value: 90, color: '#4ADE80' },
  { week: 'W3', value: 70, color: '#F5C76A' },
  { week: 'W4', value: 30, color: '#FCA5A5' },
  { week: 'W5', value: 60, color: '#F5C76A' },
  { week: 'W6', value: 60, color: '#F5C76A' },
  { week: 'W7', value: 80, color: '#4ADE80' },
];

const MAX_BAR_HEIGHT = 100;

type TabName = 'Home' | 'Academic' | 'Today' | 'Exams' | 'Profile';

const NAV_ITEMS: TabName[] = ['Home', 'Academic', 'Today', 'Exams', 'Profile'];



const NAV_ICONS: Record<
  TabName,
  React.ComponentType<SvgProps>
> = {
  Home: Home,
  Academic: Academic,
  Today: Today,
  Exams: Exams,
  Profile: Profile,
};

export default function DashboardScreen() {
  const [activeTab, setActiveTab] = useState<TabName>('Home');

  return (
    <SafeAreaView style={styles.safe}>
      {/* Top Action Bar */}
      <View style={styles.topBar}>
        <View style={styles.topIcons}>
          <ActionIcon emoji="🏛️" label="School" color="#E53E3E" />
          <ActionIcon emoji="💳" label="Fee Pay" color={Colors.primary} />
          <ActionIcon emoji="🟣" label="Tutox Learn" color={Colors.primary} iconBg="#7C3AED" />
          <ActionIcon emoji="🛒" label="Store" color="#F59E0B" />
        </View>

        {/* User Selector */}
        <View style={styles.userSelector}>
          <TouchableOpacity style={styles.menuBtn}>
            <Text style={styles.menuIcon}>☰</Text>
          </TouchableOpacity>
          <View style={styles.userDropdown}>
            <Text style={styles.userIcon}>👤</Text>
            <Text style={styles.userName}>John Doe - 10 A</Text>
            <Text style={styles.dropArrow}>▾</Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Info Cards Grid */}
        <View style={styles.cardsGrid}>
          {/* English Class Test */}
          <View style={[styles.infoCard, styles.cardPurple]}>
            <Text style={styles.cardIconEmoji}>💬</Text>
            <Text style={styles.cardTitleLight}>English Class Test</Text>
            <Text style={styles.cardSubLight}>Mon 21 January</Text>
            <Text style={styles.cardBadgeYellow}>Scheduled</Text>
          </View>

          {/* Transportation */}
          <View style={[styles.infoCard, styles.cardYellow]}>
            <Text style={styles.cardIconEmoji}>🚌</Text>
            <Text style={styles.cardTitleDark}>Transportation</Text>
            <Text style={styles.cardSubDark}>At C4 by 7:20 AM</Text>
            <Text style={styles.cardBadgePurple}>Bus No. 29</Text>
          </View>

          {/* Attendance */}
          <View style={[styles.infoCard, styles.cardYellow]}>
            <Text style={styles.cardIconEmoji}>👆</Text>
            <Text style={styles.cardTitleDark}>Attendance</Text>
            <Text style={styles.cardSubDark}>89/100 Days</Text>
            <Text style={styles.cardBadgePurpleSolid}>Present</Text>
          </View>

          {/* Upcoming Fee */}
          <View style={[styles.infoCard, styles.cardPurple]}>
            <Text style={styles.cardIconEmoji}>₹</Text>
            <Text style={styles.cardTitleLight}>Upcoming Fee</Text>
            <Text style={styles.cardSubLight}>28 January 2025</Text>
            <Text style={styles.cardBadgeYellow}>₹3850</Text>
          </View>
        </View>

        {/* Weekly Performance */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Weekly Performance</Text>
          <View style={styles.chartContainer}>
            {WEEKLY_DATA.map((item, index) => {
              const barH = (item.value / 100) * MAX_BAR_HEIGHT;
              return (
                <View key={index} style={styles.barGroup}>
                  <Text style={styles.barLabel}>{item.value}%</Text>
                  <View
                    style={[
                      styles.bar,
                      { height: barH, backgroundColor: item.color },
                    ]}
                  />
                  <Text style={styles.weekLabel}>{item.week}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Free Courses */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Free Courses</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>›</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.coursesRow}
          >
            <CourseCard title="Let's Math Together course" />
            <CourseCard title="Let's Math Together course" />
          </ScrollView>
        </View>

        {/* Now Playing */}
        <View style={styles.nowPlaying}>
          <View style={styles.nowPlayingInfo}>
            <Text style={styles.nowPlayingTitle}>Lets Math Together</Text>
            <Text style={styles.nowPlayingChapter}>Chapter 1</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '30%' }]} />
            </View>
          </View>
          <TouchableOpacity style={styles.playButton}>
            <Text style={styles.playIcon}>▶</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>

      {/* Bottom Nav */}
<View style={styles.bottomNav}>
  {NAV_ITEMS.map((tab) => {
    const Icon = NAV_ICONS[tab];

    return (
      <TouchableOpacity
        key={tab}
        style={styles.navItem}
        onPress={() => setActiveTab(tab)}
      >
        <Icon
          width={24}
          height={24}
          fill={activeTab === tab ? Colors.primary : Colors.textMuted}
        />

        <Text
          style={[
            styles.navLabel,
            activeTab === tab && styles.navLabelActive,
          ]}
        >
          {tab}
        </Text>
      </TouchableOpacity>
    );
  })}
</View>
    </SafeAreaView>
  );
}

function ActionIcon({
  emoji,
  label,
  color,
  iconBg,
}: {
  emoji: string;
  label: string;
  color: string;
  iconBg?: string;
}) {
  return (
    <View style={actionStyles.wrap}>
      <View
        style={[
          actionStyles.iconBox,
          iconBg ? { backgroundColor: iconBg } : {},
        ]}
      >
        <Text style={actionStyles.emoji}>{emoji}</Text>
      </View>
      <Text style={[actionStyles.label, { color }]}>{label}</Text>
    </View>
  );
}

const actionStyles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    flex: 1,
  },
  iconBox: {
    width: 54,
    height: 54,
    borderRadius: 14,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  emoji: {
    fontSize: 24,
  },
  label: {
    fontSize: 11,
    fontWeight: '500',
  },
});

function CourseCard({ title }: { title: string }) {
  return (
    <View style={courseStyles.card}>
      <View style={courseStyles.thumbnail} />
      <Text style={courseStyles.title} numberOfLines={1}>
        {title}
      </Text>
      <Text style={courseStyles.desc} numberOfLines={2}>
        We have positively disrupted our own...
      </Text>
    </View>
  );
}

const courseStyles = StyleSheet.create({
  card: {
    width: 160,
    marginRight: 14,
  },
  thumbnail: {
    width: 160,
    height: 100,
    borderRadius: 10,
    backgroundColor: '#D1D5DB',
    marginBottom: 8,
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  desc: {
    fontSize: 11,
    color: Colors.textSecondary,
    lineHeight: 15,
  },
});

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },

  // Top Bar (Red background section)
  topBar: {
    backgroundColor: '#E53E3E',
    paddingTop: 48,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  topIcons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  menuBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: {
    color: Colors.white,
    fontSize: 18,
  },
  userSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  userDropdown: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  userIcon: {
    fontSize: 16,
  },
  userName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  dropArrow: {
    fontSize: 14,
    color: Colors.textSecondary,
  },

  // Scroll
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  // Cards Grid
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  infoCard: {
    width: (width - 42) / 2,
    borderRadius: 14,
    padding: 14,
    minHeight: 110,
  },
  cardPurple: {
    backgroundColor: '#3B1F8C',
  },
  cardYellow: {
    backgroundColor: '#F5A623',
  },
  cardIconEmoji: {
    fontSize: 20,
    marginBottom: 6,
  },
  cardTitleLight: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.white,
    marginBottom: 2,
  },
  cardTitleDark: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  cardSubLight: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 6,
  },
  cardSubDark: {
    fontSize: 11,
    color: 'rgba(0,0,0,0.6)',
    marginBottom: 6,
  },
  cardBadgeYellow: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F5C518',
  },
  cardBadgePurple: {
    fontSize: 13,
    fontWeight: '700',
    color: '#3B1F8C',
  },
  cardBadgePurpleSolid: {
    fontSize: 13,
    fontWeight: '700',
    color: '#3B1F8C',
  },

  // Section
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  seeAll: {
    fontSize: 22,
    color: Colors.textSecondary,
    marginBottom: 12,
  },

  // Chart
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    height: 140,
  },
  barGroup: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-end',
  },
  barLabel: {
    fontSize: 9,
    color: Colors.textSecondary,
    marginBottom: 3,
  },
  bar: {
    width: 28,
    borderRadius: 6,
    marginBottom: 6,
  },
  weekLabel: {
    fontSize: 10,
    color: Colors.textSecondary,
  },

  // Courses
  coursesRow: {
    overflow: 'visible',
  },

  // Now Playing
  nowPlaying: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    marginTop: 8,
  },
  nowPlayingInfo: {
    flex: 1,
  },
  nowPlayingTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  nowPlayingChapter: {
    fontSize: 12,
    color: Colors.primary,
    marginBottom: 8,
  },
  progressBar: {
    height: 3,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  playButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#1A1A1A',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  playIcon: {
    color: Colors.white,
    fontSize: 14,
    marginLeft: 2,
  },

  // Bottom Nav
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingBottom: 8,
    paddingTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 4,
  },
  navIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  navIconActive: {
    // emoji styling doesn't support color change easily
  },
  navLabel: {
    fontSize: 10,
    color: Colors.textMuted,
    fontWeight: '500',
  },
  navLabelActive: {
    color: Colors.primary,
    fontWeight: '700',
  },
});
