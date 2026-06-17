import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

export default function StudentListItem({ 
  name, 
  subtitle, 
  onEdit, 
  attendanceStatus, 
  onToggleAttendance, 
  feeStatus,
  feeDate
}) {
  return (
    <View style={styles.container}>
      <View style={styles.leftContent}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={20} color={colors.primary} />
        </View>
        <View>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
      </View>
      
      {/* Modes */}
      {onEdit && (
        <TouchableOpacity style={styles.editButton} onPress={onEdit}>
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>
      )}

      {attendanceStatus && onToggleAttendance && (
        <TouchableOpacity 
          style={[
            styles.attendanceButton, 
            attendanceStatus === 'Present' ? styles.presentBtn : styles.absentBtn
          ]} 
          onPress={onToggleAttendance}
        >
          <Text style={styles.attendanceText}>{attendanceStatus}</Text>
        </TouchableOpacity>
      )}

      {feeStatus && (
        <View style={styles.feeContainer}>
          <Text style={styles.feeDate}>{feeDate}</Text>
          <Text style={styles.feeStatus}>{feeStatus}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E0E7FF', // Light primary tint
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  subtitle: {
    fontSize: 12,
    color: colors.textLight,
    marginTop: 2,
  },
  editButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 6,
  },
  editButtonText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 14,
  },
  attendanceButton: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 6,
  },
  presentBtn: {
    backgroundColor: colors.success,
  },
  absentBtn: {
    backgroundColor: colors.danger,
  },
  attendanceText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 14,
  },
  feeContainer: {
    alignItems: 'flex-end',
  },
  feeDate: {
    fontSize: 12,
    color: colors.textLight,
  },
  feeStatus: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '500',
    marginTop: 4,
  }
});
