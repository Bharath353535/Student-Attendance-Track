import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

// Parent Screens
import ParentDashboard from '../screens/parent/ParentDashboard';
import ParentAttendanceScreen from '../screens/parent/ParentAttendanceScreen';
import ParentFeesScreen from '../screens/parent/ParentFeesScreen';
import ParentNotificationsScreen from '../screens/parent/ParentNotificationsScreen';

const Tab = createBottomTabNavigator();

export default function ParentTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarIcon: ({ color, size }) => {
          let iconName;

          switch (route.name) {
            case 'Dashboard':
              iconName = 'home';
              break;
            case 'Attendance':
              iconName = 'calendar';
              break;
            case 'Fees':
              iconName = 'card';
              break;
            case 'Notifications':
              iconName = 'notifications';
              break;
            default:
              iconName = 'ellipse';
          }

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
        },
      })}
    >

      <Tab.Screen name="Dashboard" component={ParentDashboard} />

      <Tab.Screen name="Attendance" component={ParentAttendanceScreen} />

      <Tab.Screen name="Fees" component={ParentFeesScreen} />

      <Tab.Screen name="Notifications" component={ParentNotificationsScreen} />

    </Tab.Navigator>
  );
}