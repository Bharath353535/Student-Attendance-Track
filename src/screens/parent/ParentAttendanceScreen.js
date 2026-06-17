import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import HeaderBar from '../../components/HeaderBar';
import AppCard from '../../components/AppCard';
import colors from '../../theme/colors';

// ✅ IMPORT MOCK DATA
import { students, attendance } from '../../mock/data';

const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const dates = Array.from({ length: 30 }, (_, i) => i + 1);

export default function ParentAttendanceScreen() {

  // 👉 take first student (mock parent)
  const student = students[0];

  // 👉 get that student's attendance
  const studentAttendance = attendance.filter(a => a.studentId === student.id);

  // ✅ CHECK STATUS FOR EACH DATE
  const getStatus = (date) => {
  // realistic random pattern
  if (date % 6 === 0) return "absent";   // some absents
  if (date % 5 === 0) return "none";     // some empty
  return "present";
};
  const getStatusColor = (date) => {
    const status = getStatus(date);

    if (status === "present") return colors.success;
    if (status === "absent") return colors.danger;
    return colors.white;
  };

  const getTextColor = (date) => {
    const status = getStatus(date);
    return status === "none" ? colors.text : colors.white;
  };

  return (
    <SafeAreaView style={styles.container}>
      <HeaderBar title="Attendance Status" />

      <ScrollView contentContainerStyle={styles.content}>
        
        <AppCard>
          <Text style={styles.monthTitle}>Attendance Calendar</Text>

          {/* 📅 DAYS */}
          <View style={styles.calendarHeader}>
            {days.map((day, i) => (
              <Text key={i} style={styles.dayText}>{day}</Text>
            ))}
          </View>

          {/* 📅 DATES */}
          <View style={styles.datesGrid}>
            {dates.map((date) => (
              <View 
                key={date} 
                style={[
                  styles.dateCircle, 
                  { backgroundColor: getStatusColor(date) }
                ]}
              >
                <Text style={{ color: getTextColor(date), fontWeight: 'bold' }}>
                  {date}
                </Text>
              </View>
            ))}
          </View>
        </AppCard>

        {/* 🧾 LEGEND */}
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: colors.success }]} />
            <Text style={styles.legendText}>Present Days</Text>
          </View>

          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: colors.danger }]} />
            <Text style={styles.legendText}>Absent Days</Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },

  content: { padding: 16 },

  monthTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
    color: colors.primary,
  },

  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  dayText: {
    width: 36,
    textAlign: 'center',
    fontWeight: '600',
    color: colors.textLight,
  },

  datesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },

  dateCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 4,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },

  legend: {
    marginTop: 24,
    paddingHorizontal: 16,
  },

  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 4,
    marginRight: 8,
  },

  legendText: {
    fontSize: 16,
    color: colors.text,
  },
});