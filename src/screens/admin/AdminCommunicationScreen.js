import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

import HeaderBar from '../../components/HeaderBar';
import colors from '../../theme/colors';
import api from '../../utils/api';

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

const getDueStatus = (communication) => {
  if (communication.status === 'replied') {
    return {
      text: `Clears on: ${formatDateTime(communication.expiresAt)}`,
      color: colors.success
    };
  }

  const dueAt = new Date(communication.replyDueAt || communication.createdAt);
  const now = new Date();

  if (dueAt.getTime() < now.getTime()) {
    return { text: 'Reply overdue', color: colors.danger };
  }

  return { text: `Reply by: ${formatDateTime(dueAt)}`, color: colors.warning };
};

export default function AdminCommunicationScreen({ navigation }) {
  const [communications, setCommunications] = useState([]);
  const [replyDrafts, setReplyDrafts] = useState({});
  const [loading, setLoading] = useState(true);
  const [replyingId, setReplyingId] = useState(null);

  const fetchCommunications = async () => {
    try {
      const res = await api.get('/api/admin/communications');
      setCommunications(res.data.data || []);
    } catch (err) {
      console.log('ADMIN COMM FETCH ERROR:', err.response?.data || err.message);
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
      [...communications].sort((a, b) => {
        if (a.status === b.status) {
          return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        }
        return a.status === 'open' ? -1 : 1;
      }),
    [communications]
  );

  const handleReply = async (communicationId) => {
    const reply = String(replyDrafts[communicationId] || '').trim();
    if (!reply) {
      alert('Enter reply message');
      return;
    }

    try {
      setReplyingId(communicationId);
      await api.post(`/api/admin/communications/${communicationId}/reply`, { reply });
      setReplyDrafts((previous) => ({ ...previous, [communicationId]: '' }));
      alert('Reply sent. It will auto-remove from admin view in 24 hours.');
      fetchCommunications();
    } catch (err) {
      console.log('ADMIN COMM REPLY ERROR:', err.response?.data || err.message);
      alert(err.response?.data?.message || 'Unable to send reply');
    } finally {
      setReplyingId(null);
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
        title="Parent Messages"
        onNotificationPress={() => navigation.navigate('Notification')}
      />

      <View style={styles.content}>
        <FlatList
          data={sortedCommunications}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => {
            const dueStatus = getDueStatus(item);
            const parentName =
              item.parentId?.name || item.parentId?.username || 'Parent user';
            const studentName = item.studentId?.name || 'Student';
            const className = item.studentId?.className || '-';

            return (
              <View style={styles.card}>
                <View style={styles.rowBetween}>
                  <Text style={styles.subject}>{item.subject}</Text>
                  <Text
                    style={[
                      styles.status,
                      item.status === 'replied' ? styles.replied : styles.open
                    ]}
                  >
                    {item.status === 'replied' ? 'Replied' : 'Open'}
                  </Text>
                </View>

                <Text style={styles.meta}>Parent: {parentName}</Text>
                <Text style={styles.meta}>Student: {studentName} ({className})</Text>
                <Text style={styles.meta}>Raised: {formatDateTime(item.createdAt)}</Text>
                <Text style={[styles.meta, { color: dueStatus.color }]}>{dueStatus.text}</Text>

                <View style={styles.messageWrap}>
                  <Text style={styles.messageLabel}>Parent Message</Text>
                  <Text style={styles.messageText}>{item.parentMessage}</Text>
                </View>

                {item.status === 'replied' ? (
                  <View style={styles.replyWrap}>
                    <Text style={styles.replyLabel}>Admin Reply</Text>
                    <Text style={styles.replyText}>{item.adminReply}</Text>
                    <Text style={styles.replyTime}>
                      Replied: {formatDateTime(item.repliedAt)}
                    </Text>
                  </View>
                ) : (
                  <View style={styles.replyComposer}>
                    <TextInput
                      style={styles.replyInput}
                      placeholder="Type your reply"
                      placeholderTextColor={colors.textLight}
                      value={replyDrafts[item._id] || ''}
                      onChangeText={(value) =>
                        setReplyDrafts((previous) => ({
                          ...previous,
                          [item._id]: value
                        }))
                      }
                      multiline
                      numberOfLines={3}
                    />

                    <TouchableOpacity
                      style={[
                        styles.replyBtn,
                        replyingId === item._id && styles.replyBtnDisabled
                      ]}
                      onPress={() => handleReply(item._id)}
                      disabled={replyingId === item._id}
                    >
                      <Text style={styles.replyBtnText}>
                        {replyingId === item._id ? 'Sending...' : 'Send Reply'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            );
          }}
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <Text style={styles.emptyTitle}>No active parent messages</Text>
              <Text style={styles.emptyText}>
                Replied threads auto-hide after 24 hours to save storage.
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
  card: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10
  },
  subject: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    flex: 1
  },
  status: {
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: 'hidden'
  },
  replied: {
    color: colors.success,
    backgroundColor: '#E7F8F1'
  },
  open: {
    color: colors.warning,
    backgroundColor: '#FFF7E8'
  },
  meta: {
    marginTop: 4,
    fontSize: 12,
    color: colors.textLight
  },
  messageWrap: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 10
  },
  messageLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textLight
  },
  messageText: {
    marginTop: 5,
    fontSize: 14,
    lineHeight: 20,
    color: colors.text
  },
  replyWrap: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 10
  },
  replyLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textLight
  },
  replyText: {
    marginTop: 5,
    color: colors.text,
    lineHeight: 20
  },
  replyTime: {
    marginTop: 6,
    fontSize: 12,
    color: colors.textLight
  },
  replyComposer: {
    marginTop: 12
  },
  replyInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    minHeight: 90,
    textAlignVertical: 'top',
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: colors.text,
    fontSize: 15,
    backgroundColor: colors.white
  },
  replyBtn: {
    marginTop: 8,
    alignSelf: 'flex-end',
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 10
  },
  replyBtnDisabled: {
    opacity: 0.6
  },
  replyBtnText: {
    color: colors.white,
    fontWeight: '700'
  },
  emptyWrap: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    alignItems: 'center',
    padding: 18
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text
  },
  emptyText: {
    marginTop: 5,
    textAlign: 'center',
    color: colors.textLight
  }
});
