import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/auth/LoginScreen';
import AdminTabs from './AdminTabs';
import ParentTabs from './ParentTabs';

const Stack = createNativeStackNavigator();

export default function RootStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="AdminTabs" component={AdminTabs} />
      <Stack.Screen name="ParentTabs" component={ParentTabs} />
    </Stack.Navigator>
  );
}
