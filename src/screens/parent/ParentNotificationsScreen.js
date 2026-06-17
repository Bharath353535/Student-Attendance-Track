import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import HeaderBar from '../../components/HeaderBar';
import colors from '../../theme/colors';

// ✅ IMPORT MOCK DATA
import { notifications as mockNotifications } from '../../mock/data';

export default function ParentNotificationsScreen() {

  // ✅ ADD TYPE BASED ON MESSAGE (for icon styling)
  const getType = (item) => {
    if (item.message.toLowerCase().includes("due")) return "error";
    if (item.message.toLowerCase().includes("alert")) return "warning";
    return "info";
  };

  const getIcon = (type) => {
    switch(type) {
      case 'warning': return { name: 'warning', color: colors.warning };
      case 'error': return { name: 'alert-circle', color: colors.danger };
      default: return { name: 'information-circle', color: colors.primary };
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <HeaderBar title="Notifications" />

      <View style={styles.content}>
        <FlatList
          data={mockNotifications}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {

            const type = getType(item);
            const icon = getIcon(type);

            return (
              <View style={styles.notificationCard}>
                
                {/* 🔔 ICON */}
                <View style={styles.iconContainer}>
                  <Ionicons name={icon.name} size={28} color={icon.color} />
                </View>

                {/* 📝 TEXT */}
                <View style={styles.textContainer}>
                  <View style={styles.headerRow}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.date}>{item.date}</Text>
                  </View>

                  <Text style={styles.message}>
                    {item.message}
                  </Text>
                </View>

              </View>
            );
          }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },

  content: { padding: 16, flex: 1 },

  notificationCard: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width:0, height:2 },
    shadowOpacity:0.05,
    shadowRadius:4,
    elevation:2
  },

  iconContainer: { 
    marginRight: 16, 
    justifyContent: 'center' 
  },

  textContainer: { 
    flex: 1 
  },

  headerRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 4, 
    alignItems: 'center' 
  },

  title: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: colors.text 
  },

  date: { 
    fontSize: 12, 
    color: colors.textLight 
  },

  message: { 
    fontSize: 14, 
    color: colors.textLight, 
    marginTop: 4 
  }
});