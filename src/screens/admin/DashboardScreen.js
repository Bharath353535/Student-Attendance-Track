import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import HeaderBar from '../../components/HeaderBar';
import AppCard from '../../components/AppCard';
import PrimaryButton from '../../components/PrimaryButton';
import colors from '../../theme/colors';
import { getDashboardData } from "../../mock/data";

export default function DashboardScreen({ navigation }) {
  const handleLogout = () => {
  // clear auth (later we can remove token also)
  navigation.reset({
    index: 0,
    routes: [{ name: 'Login' }],
  });
};

  // ✅ Get mock data
  const data = getDashboardData();

  return (
    <SafeAreaView style={styles.container}>
      <HeaderBar title="Admin Dashboard" />

      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* 📊 STATS GRID */}
        <View style={styles.statsGrid}>

          <AppCard style={styles.statCard}>
            <Text style={styles.statValue}>{data.totalStudents}</Text>
            <Text style={styles.statLabel}>Students</Text>
          </AppCard>

          <AppCard style={styles.statCard}>
            <Text style={styles.statValue}>{data.present}</Text>
            <Text style={[styles.statLabel, { color: colors.success }]}>
              Present Today
            </Text>
          </AppCard>

          <AppCard style={styles.statCard}>
            <Text style={styles.statValue}>{data.pendingFees}</Text>
            <Text style={[styles.statLabel, { color: colors.danger }]}>
              Pending Fees
            </Text>
          </AppCard>

          <AppCard style={styles.statCard}>
            <Text style={styles.statValue}>₹{data.totalFees}</Text>
            <Text style={[styles.statLabel, { color: colors.warning }]}>
              Total Fees
            </Text>
          </AppCard>

        </View>

        {/* 🔘 ACTION BUTTONS */}
        <View style={styles.actionSection}>
          <PrimaryButton 
            title="Manage Students" 
            onPress={() => navigation.navigate('Students')} 
          />

          <PrimaryButton 
            title="Take Attendance" 
            onPress={() => navigation.navigate('Attendance')} 
          />
        </View>
        <View style={{ alignItems: 'flex-end', padding: 10 }}>
  <PrimaryButton title="Logout" onPress={handleLogout} />
</View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    width: '47%',
    alignItems: 'center',
    paddingVertical: 28,
    marginBottom: 16,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 6,
  },
  statLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.textLight,
  },
  logoutContainer: {
  position: 'absolute',
  top: 15,
  right: 16,
  zIndex: 10
},
  actionSection: {
    paddingHorizontal: 8,
    marginTop: 8,
  }
  
});