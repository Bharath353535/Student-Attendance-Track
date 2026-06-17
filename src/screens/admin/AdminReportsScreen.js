import React, { useCallback, useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

import HeaderBar from '../../components/HeaderBar';
import colors from '../../theme/colors';
import api from '../../utils/api';

const formatCurrency = (amount) => `Rs.${Number(amount || 0).toLocaleString('en-IN')}`;

const getFeeStatusStyle = (status) => {
  if (status === 'paid') return { bg: '#E7F8F1', color: colors.success, label: 'Paid' };
  if (status === 'partial') {
    return { bg: '#FFF7E8', color: colors.warning, label: 'Partial' };
  }
  return { bg: '#FDECEC', color: colors.danger, label: 'Unpaid' };
};

export default function AdminReportsScreen({ navigation }) {
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchReports = async () => {
    try {
      const res = await api.get('/api/admin/reports');
      setReportData(res.data.data || null);
    } catch (err) {
      console.log('REPORT FETCH ERROR:', err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      fetchReports();
    }, [])
  );

  const students = useMemo(() => {
    const list = reportData?.students || [];
    return [...list].sort((a, b) => b.fees.dueAmount - a.fees.dueAmount);
  }, [reportData]);

  if (loading || !reportData) {
    return (
      <SafeAreaView style={styles.loader}>
        <Text>Loading...</Text>
      </SafeAreaView>
    );
  }

  const summary = reportData.summary || {};

  return (
    <SafeAreaView style={styles.container}>
      <HeaderBar
        title="Student Reports"
        onNotificationPress={() => navigation.navigate('Notification')}
      />

      <View style={styles.content}>
        <View style={styles.summaryGrid}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Students</Text>
            <Text style={styles.summaryValue}>{summary.totalStudents || 0}</Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Attendance Rate</Text>
            <Text style={styles.summaryValue}>{summary.overallAttendanceRate || 0}%</Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Absent Count</Text>
            <Text style={styles.summaryValue}>{summary.absentCount || 0}</Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Total Due</Text>
            <Text style={styles.summaryValue}>
              {formatCurrency(summary.totalDueFees || 0)}
            </Text>
          </View>
        </View>

        <FlatList
          data={students}
          keyExtractor={(item) => String(item.studentId)}
          renderItem={({ item }) => {
            const feeStatus = getFeeStatusStyle(item.fees.status);
            return (
              <View style={styles.studentCard}>
                <View style={styles.studentTopRow}>
                  <View style={styles.studentInfo}>
                    <Text style={styles.studentName}>{item.name}</Text>
                    <Text style={styles.studentClass}>{item.className}</Text>
                    <Text style={styles.parentText}>
                      Parent: {item.parent?.name || item.parent?.username || 'Not assigned'}
                    </Text>
                  </View>

                  <View style={[styles.statusChip, { backgroundColor: feeStatus.bg }]}> 
                    <Text style={[styles.statusText, { color: feeStatus.color }]}>
                      {feeStatus.label}
                    </Text>
                  </View>
                </View>

                <View style={styles.metricRow}>
                  <Text style={styles.metricLabel}>Attendance</Text>
                  <Text style={styles.metricValue}>
                    {item.attendance.presentDays}/{item.attendance.totalDays} ({item.attendance.attendanceRate}%)
                  </Text>
                </View>

                <View style={styles.metricRow}>
                  <Text style={styles.metricLabel}>Absent Days</Text>
                  <Text style={styles.metricValue}>{item.attendance.absentDays}</Text>
                </View>

                <View style={styles.metricRow}>
                  <Text style={styles.metricLabel}>Fees Due</Text>
                  <Text style={styles.metricValue}>{formatCurrency(item.fees.dueAmount)}</Text>
                </View>

                {item.attendance.latestAbsentReason ? (
                  <View style={styles.reasonWrap}>
                    <Text style={styles.reasonLabel}>Latest absent reason</Text>
                    <Text style={styles.reasonText}>{item.attendance.latestAbsentReason}</Text>
                  </View>
                ) : null}
              </View>
            );
          }}
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <Text style={styles.emptyTitle}>No report data yet</Text>
              <Text style={styles.emptyText}>
                Add attendance and fee records to generate student reports.
              </Text>
            </View>
          }
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  content: {
    flex: 1,
    padding: 16
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 12
  },
  summaryCard: {
    width: '48%',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10
  },
  summaryLabel: {
    fontSize: 12,
    color: colors.textLight
  },
  summaryValue: {
    marginTop: 6,
    fontSize: 18,
    fontWeight: '800',
    color: colors.text
  },
  studentCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10
  },
  studentTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10
  },
  studentInfo: {
    flex: 1
  },
  studentName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text
  },
  studentClass: {
    marginTop: 2,
    color: colors.textLight,
    fontSize: 13
  },
  parentText: {
    marginTop: 3,
    color: colors.textLight,
    fontSize: 12
  },
  statusChip: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700'
  },
  metricRow: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  metricLabel: {
    fontSize: 13,
    color: colors.textLight
  },
  metricValue: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text
  },
  reasonWrap: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 8
  },
  reasonLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textLight
  },
  reasonText: {
    marginTop: 4,
    color: colors.text,
    lineHeight: 18,
    fontSize: 13
  },
  emptyWrap: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 18,
    alignItems: 'center'
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text
  },
  emptyText: {
    marginTop: 6,
    textAlign: 'center',
    color: colors.textLight
  }
});
