import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import HeaderBar from '../../components/HeaderBar';
import colors from '../../theme/colors';

// ✅ MOCK DATA
import { students, attendance, fees } from '../../mock/data';

export default function ParentDashboard({ navigation }) {

  const student = students[0];

  const studentAttendance = attendance.filter(a => a.studentId === student.id);
  const presentCount = studentAttendance.filter(a => a.status === "present").length;

  const studentFee = fees.find(f => f.studentId === student.id);
  const dueAmount = studentFee?.dueAmount || 0;

  const handleLogout = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <HeaderBar title="Parent Dashboard" />

      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* 👤 STUDENT INFO */}
        <View style={styles.profileCard}>
          <Ionicons name="person-circle" size={60} color={colors.primary} />
          <View>
            <Text style={styles.name}>{student.name}</Text>
            <Text style={styles.class}>Class {student.className}</Text>
          </View>
        </View>

        {/* 📊 STATS */}
        <View style={styles.statsRow}>

          <View style={[styles.card, styles.blueCard]}>
            <Ionicons name="calendar" size={28} color="#fff" />
            <Text style={styles.cardValue}>{presentCount}</Text>
            <Text style={styles.cardLabel}>Attendance</Text>
          </View>

          <View style={[styles.card, styles.orangeCard]}>
            <Ionicons name="card" size={28} color="#fff" />
            <Text style={styles.cardValue}>₹{dueAmount}</Text>
            <Text style={styles.cardLabel}>Fees Due</Text>
          </View>

        </View>

        {/* 📢 NOTICES */}
        <Text style={styles.sectionTitle}>School Notices</Text>

        <View style={styles.noticeCard}>
          <Ionicons name="megaphone" size={24} color={colors.primary} />
          <View style={{ marginLeft: 10 }}>
            <Text style={styles.noticeTitle}>
              School picnic this Friday!
            </Text>
            <Text style={styles.noticeDesc}>
              Remember to pack a lunch for your child.
            </Text>
          </View>
        </View>

        {/* 🔘 LOGOUT */}
        <View style={styles.logoutWrapper}>
          <Text style={styles.logoutBtn} onPress={handleLogout}>
            Logout
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB' },

  scrollContent: { padding: 16 },

  // 👤 PROFILE
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
    elevation: 3,
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  class: {
    fontSize: 14,
    color: '#6B7280',
  },

  // 📊 STATS
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },

  card: {
    width: '48%',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 4,
  },

  blueCard: {
    backgroundColor: '#4F6EF7',
  },

  orangeCard: {
    backgroundColor: '#F59E0B',
  },

  cardValue: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 10,
  },

  cardLabel: {
    color: '#fff',
    marginTop: 5,
    fontSize: 14,
  },

  // 📢 NOTICE
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  noticeCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 14,
    elevation: 2,
  },

  noticeTitle: {
    fontWeight: 'bold',
    fontSize: 15,
  },

  noticeDesc: {
    fontSize: 13,
    color: '#6B7280',
  },

  // 🔘 LOGOUT
  logoutWrapper: {
    alignItems: 'flex-end',
    marginTop: 30,
  },

  logoutBtn: {
    backgroundColor: '#4F6EF7',
    color: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    fontWeight: '600',
  },
});