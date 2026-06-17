import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

// Admin Screens
import DashboardScreen from '../screens/admin/DashboardScreen';
import StudentsScreen from '../screens/admin/StudentsScreen';
import AttendanceScreen from '../screens/admin/AttendanceScreen';
import FeesScreen from '../screens/admin/FeesScreen';
import NotificationScreen from '../screens/admin/NotificationScreen'; // Not in tab visually, but could be added or hidden. The wireframe has Dashboard | Students | Attendance | Fees

const Tab = createBottomTabNavigator();

export default function AdminTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Dashboard') iconName = 'home';
          else if (route.name === 'Students') iconName = 'people';
          else if (route.name === 'Attendance') iconName = 'calendar';
          else if (route.name === 'Fees') iconName = 'cash';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textLight,
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingBottom: 4,
          paddingTop: 4,
          height: 60,
        }
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Students" component={StudentsScreen} />
      <Tab.Screen name="Attendance" component={AttendanceScreen} />
      <Tab.Screen name="Fees" component={FeesScreen} />
    </Tab.Navigator>
  );
}
