import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, FlatList, Text } from 'react-native';
import HeaderBar from '../../components/HeaderBar';
import StudentListItem from '../../components/StudentListItem';
import PrimaryButton from '../../components/PrimaryButton';
import colors from '../../theme/colors';

// ✅ IMPORT MOCK DATA
import { students as mockStudents, attendance as mockAttendance } from '../../mock/data';

export default function AttendanceScreen() {

  // ✅ MERGE students + attendance
  const initialData = mockStudents.map(student => {
    const record = mockAttendance.find(a => a.studentId === student.id);
    return {
      ...student,
      status: record?.status === "present" ? "Present" : "Absent"
    };
  });

  const [students, setStudents] = useState(initialData);

  // ✅ TOGGLE FUNCTION
  const toggleAttendance = (id) => {
    setStudents(prev =>
      prev.map(s =>
        s.id === id
          ? { ...s, status: s.status === 'Present' ? 'Absent' : 'Present' }
          : s
      )
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <HeaderBar title="Attendance Screen" />

      <View style={styles.content}>
        
        {/* 📘 CLASS DROPDOWN (UI ONLY) */}
        <Text style={styles.dropdownInfo}>Class 5A ▾</Text>

        {/* 📋 STUDENT LIST */}
        <FlatList
          style={{ flex: 1, marginTop: 16 }}
          data={students}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <StudentListItem
              name={item.name}
              subtitle={item.className}     // ✅ FIXED
              avatar={item.avatar}         // ✅ SHOW IMAGE
              attendanceStatus={item.status}
              onToggleAttendance={() => toggleAttendance(item.id)}
            />
          )}
          showsVerticalScrollIndicator={false}
        />

        {/* 🔘 SAVE BUTTON */}
        <View style={styles.footer}>
          <PrimaryButton 
            title="Save Attendance" 
            onPress={() => alert('Attendance Saved!')} 
          />
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: colors.background 
  },
  content: { 
    padding: 16, 
    flex: 1 
  },
  dropdownInfo: {
    padding: 14,
    backgroundColor: colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    fontSize: 16,
    fontWeight: '500',
  },
  footer: {
    paddingVertical: 12,
  }
});