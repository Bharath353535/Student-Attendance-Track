import React, { useCallback, useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

import HeaderBar from '../../components/HeaderBar';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import colors from '../../theme/colors';
import api from '../../utils/api';

const getStatusStyle = (status) => {
  if (status === 'replied') {
    return { bg: '#E7F8F1', color: colors.success, label: 'Replied' };
  }
  return { bg: '#FFF7E8', color: colors.warning, label: 'Waiting Reply' };
};

const formatDateTime = (date) =>
  date
    ? new Date(date).toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    : '-';

export default function ParentCommunicationScreen({ navigation }) {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [communications, setCommunications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const fetchCommunications = async () => {
    try {
      const res = await api.get('/api/parent/communications');
      setCommunications(res.data.data || []);
    } catch (err) {
      console.log('COMM FETCH ERROR:', err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      fetchCommunications();
    }, [])
  );

  const sortedCommunications = useMemo(
    () =>
      [...communications].sort(
        (a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0)
      ),
    [communications]
  );

  const handleSend = async () => {
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedSubject || !trimmedMessage) {
      alert('Please enter subject and message');
      return;
    }

    try {
      setSending(true);
      await api.post('/api/parent/communications', {
        subject: trimmedSubject,
        message: trimmedMessage
      });

      setSubject('');
      setMessage('');
      alert('Message sent to admin');
      fetchCommunications();
    } catch (err) {
      console.log('COMM SEND ERROR:', err.response?.data || err.message);
      alert(err.response?.data?.message || 'Unable to send message');
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loader}>
        <Text>Loading...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <HeaderBar
        title="Support"
        onNotificationPress={() => navigation.navigate('Notifications')}
      />

      <View style={styles.content}>
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Message Admin</Text>

          <InputField
            placeholder="Subject"
            value={subject}
            onChangeText={setSubject}
            style={styles.input}
          />

          <InputField
            placeholder="Describe your concern"
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={4}
            style={styles.input}
          />

          <PrimaryButton
            title={sending ? 'Sending...' : 'Send Message'}
            onPress={handleSend}
            style={styles.sendBtn}
          />
        </View>

        <Text style={styles.sectionTitle}>Conversation History</Text>

        <FlatList
          data={sortedCommunications}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => {
            const statusStyle = getStatusStyle(item.status);
            return (
              <View style={styles.card}>
                <View style={styles.cardTopRow}>
                  <Text style={styles.subject}>{item.subject}</Text>
                  <View style={[styles.statusChip, { backgroundColor: statusStyle.bg }]}>
                    <Text style={[styles.statusText, { color: statusStyle.color }]}>
                      {statusStyle.label}
                    </Text>
                  </View>
                </View>

                <Text style={styles.metaText}>
                  Sent: {formatDateTime(item.createdAt)}
                </Text>
                <Text style={styles.parentMessage}>{item.parentMessage}</Text>

                {item.adminReply ? (
                  <View style={styles.replyWrap}>
                    <Text style={styles.replyLabel}>Admin Reply</Text>
                    <Text style={styles.replyText}>{item.adminReply}</Text>
                    <Text style={styles.replyTime}>
                      Replied: {formatDateTime(item.repliedAt)}
                    </Text>
                  </View>
                ) : (
                  <Text style={styles.pendingNote}>
                    Admin target reply time: within 24 hours.
                  </Text>
                )}
              </View>
            );
          }}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No messages yet</Text>
              <Text style={styles.emptyText}>
                Send your first message to admin from the form above.
              </Text>
            </View>
          }
          contentContainerStyle={{ paddingBottom: 20 }}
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
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  content: {
    flex: 1,
    padding: 16
  },
  formCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    marginBottom: 14
  },
  formTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8
  },
  input: {
    marginBottom: 10
  },
  sendBtn: {
    alignSelf: 'flex-end',
    width: 160,
    marginBottom: 0
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8
  },
  card: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8
  },
  subject: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
    flex: 1
  },
  statusChip: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700'
  },
  metaText: {
    marginTop: 6,
    fontSize: 12,
    color: colors.textLight
  },
  parentMessage: {
    marginTop: 6,
    fontSize: 14,
    color: colors.text,
    lineHeight: 20
  },
  replyWrap: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 10
  },
  replyLabel: {
    fontSize: 12,
    color: colors.textLight,
    fontWeight: '700'
  },
  replyText: {
    marginTop: 4,
    color: colors.text,
    lineHeight: 20
  },
  replyTime: {
    marginTop: 6,
    fontSize: 12,
    color: colors.textLight
  },
  pendingNote: {
    marginTop: 10,
    color: colors.warning,
    fontSize: 12,
    fontWeight: '600'
  },
  emptyState: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 18,
    alignItems: 'center'
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text
  },
  emptyText: {
    marginTop: 6,
    color: colors.textLight,
    textAlign: 'center'
  }
});
