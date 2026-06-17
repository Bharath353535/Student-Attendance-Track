import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import HeaderBar from '../../components/HeaderBar';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import api from '../../utils/api';
import colors from '../../theme/colors';

const normalizeClassName = (className) =>
  String(className || '').replace(/^class\s*/i, '').trim();

export default function EditStudentScreen({ route, navigation }) {
  const { student } = route.params;

  const [name, setName] = useState(student.name || '');
  const [className, setClassName] = useState(normalizeClassName(student.className));

  const handleUpdate = async () => {
    try {
      await api.put(`/api/admin/students/${student._id}`, {
        name: name.trim(),
        className: className.trim()
      });

      alert('Student updated');
      navigation.goBack();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update student');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <HeaderBar title="Edit Student" />
      <View style={styles.content}>
        <InputField placeholder="Student Name" value={name} onChangeText={setName} />
        <InputField placeholder="Class" value={className} onChangeText={setClassName} />
        <PrimaryButton title="Update" onPress={handleUpdate} />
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
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text
  }
});
