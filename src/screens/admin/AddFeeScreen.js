import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import api from '../../utils/api';
import colors from '../../theme/colors';

const toNumber = (value) => Number(String(value || '').replace(/,/g, '').trim());
const formatCurrency = (value) => `₹${Number(value || 0).toLocaleString('en-IN')}`;

export default function AddFeeScreen({ route, navigation }) {
  const studentId = route?.params?.studentId;
  const studentName = route?.params?.studentName || 'Student';
  const [totalAmount, setTotalAmount] = useState(
    String(route?.params?.totalAmount ?? 10000)
  );
  const [paidAmount, setPaidAmount] = useState(
    String(route?.params?.paidAmount ?? 0)
  );
  const [saving, setSaving] = useState(false);

  const duePreview = useMemo(() => {
    const total = toNumber(totalAmount);
    const paid = toNumber(paidAmount);
    if (Number.isNaN(total) || Number.isNaN(paid)) return 0;
    return Math.max(total - paid, 0);
  }, [totalAmount, paidAmount]);

  const handleSaveFee = async () => {
    if (!studentId) {
      alert('Student not selected');
      return;
    }

    const total = toNumber(totalAmount);
    const paid = toNumber(paidAmount);

    if (Number.isNaN(total) || total < 0) {
      alert('Enter valid total amount');
      return;
    }

    if (Number.isNaN(paid) || paid < 0) {
      alert('Enter valid paid amount');
      return;
    }

    if (paid > total) {
      alert('Paid amount cannot be greater than total amount');
      return;
    }

    try {
      setSaving(true);
      await api.post('/api/admin/fees', {
        studentId,
        totalAmount: total,
        paidAmount: paid
      });

      alert('Fee updated');
      navigation.goBack();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update fee');
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Edit Fee</Text>
      <Text style={styles.subtitle}>{studentName}</Text>

      <InputField
        placeholder="Total Amount"
        value={totalAmount}
        onChangeText={setTotalAmount}
        keyboardType="numeric"
      />

      <InputField
        placeholder="Paid Amount"
        value={paidAmount}
        onChangeText={setPaidAmount}
        keyboardType="numeric"
      />

      <View style={styles.previewCard}>
        <Text style={styles.previewLabel}>Pending Fees</Text>
        <Text style={styles.previewValue}>{formatCurrency(duePreview)}</Text>
      </View>

      <PrimaryButton
        title={saving ? 'Saving...' : 'Save Fee'}
        onPress={handleSaveFee}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: colors.background
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 6,
    color: colors.text
  },
  subtitle: {
    fontSize: 16,
    color: colors.textLight,
    marginBottom: 18
  },
  previewCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16
  },
  previewLabel: {
    fontSize: 14,
    color: colors.textLight
  },
  previewValue: {
    marginTop: 4,
    fontSize: 22,
    fontWeight: '800',
    color: colors.danger
  }
});
