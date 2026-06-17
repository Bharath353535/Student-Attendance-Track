import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import colors from '../theme/colors';

export default function PaymentModal({ visible, onClose, amount, onPay }) {
  const methods = [
    { id: 'gpay', label: 'Google Pay' },
    { id: 'phonepe', label: 'PhonePe' },
    { id: 'upi', label: 'UPI' },
  ];

  function handlePay(method) {
    onPay && onPay(method);
    Alert.alert('Payment', `Starting ${method.label} for ₹${amount}`);
    onClose && onClose();
  }

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <Text style={styles.title}>Pay ₹{amount}</Text>
          <Text style={styles.subtitle}>Choose a payment method</Text>

          {methods.map(m => (
            <TouchableOpacity
              key={m.id}
              style={styles.method}
              onPress={() => handlePay(m)}
            >
              <Text style={styles.methodText}>{m.label}</Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity style={styles.cancel} onPress={onClose}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.white,
    padding: 20,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    color: colors.textLight,
    marginBottom: 12,
  },
  method: {
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    marginBottom: 10,
    alignItems: 'center',
  },
  methodText: {
    fontSize: 16,
    fontWeight: '600',
  },
  cancel: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  cancelText: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: 16,
  },
});
