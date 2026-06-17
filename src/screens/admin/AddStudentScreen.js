import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import api from '../../utils/api';

export default function AddStudentScreen({ navigation }) {

  const [name, setName] = useState('');
  const [className, setClassName] = useState('');

  const handleAdd = async () => {
  try {
    if (!name || !className) {
      return alert("Enter all fields");
    }

    await api.post("/api/admin/students", {
      name,
      className,
    });

    alert("✅ Student Added");
    navigation.goBack();

  } catch (err) {
    console.log("ADD ERROR:", err.response?.data || err.message);
    alert(err.response?.data?.message || "Failed ❌");
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Add Student</Text>

      <InputField
        placeholder="Student Name"
        value={name}
        onChangeText={setName}
      />

      <InputField
        placeholder="Class"
        value={className}
        onChangeText={setClassName}
      />

      <PrimaryButton title="Save" onPress={handleAdd} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 }
});
