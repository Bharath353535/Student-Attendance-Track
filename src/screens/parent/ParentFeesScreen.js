import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import HeaderBar from '../../components/HeaderBar';
import AppCard from '../../components/AppCard';
import colors from '../../theme/colors';
import PrimaryButton from '../../components/PrimaryButton';
import PaymentModal from '../../components/PaymentModal';

// ✅ IMPORT MOCK DATA
import { students, fees } from '../../mock/data';

export default function ParentFeesScreen() {

  const [payVisible, setPayVisible] = useState(false);

  // 👉 take first student (mock parent)
  const student = students[0];

  // 👉 get that student's fee
  const studentFee = fees.find(f => f.studentId === student.id);

  const total = studentFee?.totalAmount || 0;
  const paid = studentFee?.paidAmount || 0;
  const due = studentFee?.dueAmount || 0;

  return (
    <SafeAreaView style={styles.container}>
      <HeaderBar title="Fees Overview" />

      <View style={styles.content}>
        
        {/* 💰 TOTAL */}
        <AppCard style={styles.card}>
          <Text style={styles.label}>Total Fees</Text>
          <Text style={styles.value}>₹{total}</Text>
        </AppCard>

        {/* 💸 PAID */}
        <AppCard style={styles.card}>
          <Text style={styles.label}>Paid Amount</Text>
          <Text style={[styles.value, { color: colors.success }]}>
            ₹{paid}
          </Text>
        </AppCard>

        {/* ⚠️ DUE */}
        <AppCard style={[styles.card, styles.dueCard]}>
          <Text style={styles.labelDark}>Due Amount</Text>
          <Text style={[styles.value, { color: colors.danger }]}>
            ₹{due}
          </Text>

          {/* Show pay button only when due > 0 */}
          {due > 0 && (
            <PrimaryButton
              title="Pay Now"
              onPress={() => setPayVisible(true)}
              style={{ marginTop: 16 }}
            />
          )}
        </AppCard>

        <PaymentModal
          visible={payVisible}
          amount={due}
          onClose={() => setPayVisible(false)}
          onPay={(method) => console.log('Pay with', method)}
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
    padding: 16 
  },

  card: { 
    paddingVertical: 28, 
    paddingHorizontal: 24, 
    borderRadius: 16,
    marginBottom: 16
  },

  dueCard: { 
    borderColor: colors.danger, 
    borderWidth: 1, 
    backgroundColor: '#FEF2F2' 
  },

  label: { 
    fontSize: 16, 
    color: colors.textLight, 
    marginBottom: 8, 
    fontWeight: '500' 
  },

  labelDark: { 
    fontSize: 16, 
    color: colors.text, 
    marginBottom: 8, 
    fontWeight: '600' 
  },

  value: { 
    fontSize: 36, 
    fontWeight: 'bold', 
    color: colors.text 
  }
});