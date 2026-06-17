import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { AuthContext } from '../../context/AuthContext';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import colors from '../../theme/colors';

export default function LoginScreen({ navigation }) {
  const { login } = useContext(AuthContext);
  const [roleInput, setRoleInput] = useState('');

  const handleLogin = () => {
    const role = roleInput.toLowerCase().trim();

    if (role === 'admin' || role === 'parent') {
      login(role);
      navigation.reset({
        index: 0,
        routes: [{ name: role === 'admin' ? 'AdminTabs' : 'ParentTabs' }],
      });
    } else {
      alert('Please enter "admin" or "parent"');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >

        {/* 🔵 TOP SECTION */}
        <View style={styles.topSection}>
          <Ionicons name="school" size={60} color="#fff" />
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to continue</Text>
        </View>

        {/* ⚪ CARD SECTION */}
        <View style={styles.card}>

          {/* INPUT WITH ICON */}
          <View style={styles.inputWrapper}>
            <Ionicons name="person-outline" size={20} color="#6B7280" />
            <InputField
              placeholder="Enter role (admin / parent)"
              value={roleInput}
              onChangeText={setRoleInput}
              autoCapitalize="none"
              style={{ flex: 1, marginLeft: 8 }}
            />
          </View>

          {/* LOGIN BUTTON */}
          <PrimaryButton title="Login" onPress={handleLogin} />

          {/* QUICK ROLE BUTTONS 🔥 */}
          <View style={styles.quickRow}>
            <TouchableOpacity
              style={styles.quickBtn}
              onPress={() => setRoleInput('admin')}
            >
              <Text style={styles.quickText}>Admin</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickBtn}
              onPress={() => setRoleInput('parent')}
            >
              <Text style={styles.quickText}>Parent</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.hint}>Tap role or type manually</Text>

        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4F6EF7',
  },

  topSection: {
    alignItems: 'center',
    marginTop: 80,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 10,
  },

  subtitle: {
    color: '#E5E7EB',
    marginTop: 6,
    fontSize: 15,
  },

  card: {
    backgroundColor: '#fff',
    marginTop: 40,
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    elevation: 10,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 10,
    marginBottom: 20,
  },

  quickRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },

  quickBtn: {
    flex: 1,
    backgroundColor: '#EEF2FF',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
  },

  quickText: {
    color: '#4F6EF7',
    fontWeight: '600',
  },

  hint: {
    textAlign: 'center',
    marginTop: 12,
    color: '#6B7280',
    fontSize: 13,
  },
});