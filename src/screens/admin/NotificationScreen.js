import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, FlatList, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import HeaderBar from '../../components/HeaderBar';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import colors from '../../theme/colors';

// ✅ IMPORT MOCK DATA
import { notifications as mockNotifications } from '../../mock/data';

export default function NotificationScreen() {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  // ✅ STATE FOR HISTORY
  const [notifications, setNotifications] = useState(mockNotifications);

  // ✅ SEND FUNCTION
  const handleSend = () => {
    if (!title || !message) {
      alert("Enter title & message");
      return;
    }

    const newNotification = {
      id: Date.now().toString(),
      title,
      message,
      date: new Date().toLocaleDateString()
    };

    setNotifications(prev => [newNotification, ...prev]);

    setTitle('');
    setMessage('');

    alert("Notification Sent!");
  };

  return (
    <SafeAreaView style={styles.container}>
      <HeaderBar title="Send Notification" />

      <View style={styles.content}>

        {/* ✍️ INPUT */}
        <InputField 
          placeholder="Title" 
          value={title} 
          onChangeText={setTitle} 
        />

        <InputField 
          placeholder="Message" 
          value={message} 
          onChangeText={setMessage} 
          multiline 
          numberOfLines={4}
        />

        {/* 🚀 SEND BUTTON */}
        <View style={styles.sendBtnWrapper}>
          <PrimaryButton 
            title="Send" 
            onPress={handleSend} 
            style={styles.sendBtn} 
          />
        </View>

        {/* 📜 HISTORY */}
        <Text style={styles.historyTitle}>Notification History</Text>

        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.historyItem}>
              
              <View style={styles.historyLeft}>
                <Ionicons name="notifications" size={22} color={colors.primary} />
                <View style={{ marginLeft: 8 }}>
                  <Text style={styles.historyText}>{item.title}</Text>
                  <Text style={styles.messageText}>{item.message}</Text>
                </View>
              </View>

              <Text style={styles.historyDate}>{item.date}</Text>
            </View>
          )}
          showsVerticalScrollIndicator={false}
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
    padding: 16, 
    flex: 1 
  },

  sendBtnWrapper: { 
    alignItems: 'flex-end', 
    marginBottom: 24 
  },

  sendBtn: { 
    width: 120 
  },

  historyTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: colors.text, 
    marginBottom: 12 
  },

  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border
  },

  historyLeft: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    flex: 1 
  },

  historyText: { 
    fontSize: 16, 
    color: colors.text,
    fontWeight: '600'
  },

  messageText: {
    fontSize: 13,
    color: colors.textLight
  },

  historyDate: { 
    fontSize: 12, 
    color: colors.textLight 
  }
});