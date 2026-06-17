import React from 'react';
import { View, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import HeaderBar from '../../components/HeaderBar';
import StudentListItem from '../../components/StudentListItem';
import colors from '../../theme/colors';

// ✅ IMPORT MOCK DATA
import { students, fees } from '../../mock/data';

export default function FeesScreen() {

  // ✅ MERGE students + fees
  const feesList = students.map(student => {
    const fee = fees.find(f => f.studentId === student.id);

    return {
      id: student.id,
      name: student.name,
      avatar: student.avatar,
      dueAmount: fee?.dueAmount || 0,
      paidAmount: fee?.paidAmount || 0,
      totalAmount: fee?.totalAmount || 0
    };
  });

  return (
    <SafeAreaView style={styles.container}>
      <HeaderBar title="Fees" />

      <View style={styles.content}>

        <FlatList
          data={feesList}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <StudentListItem
              name={item.name}
              subtitle={`Paid: ₹${item.paidAmount}`}
              avatar={item.avatar}
              feeStatus={
                item.dueAmount > 0 ? `Due: ₹${item.dueAmount}` : "Paid"
              }
              feeDate="2026"
            />
          )}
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
  content: { 
    padding: 16, 
    flex: 1 
  },
});