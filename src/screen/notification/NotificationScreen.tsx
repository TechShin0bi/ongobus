import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, Image } from 'react-native';
import { useTranslation } from '@hooks/useTranslation';
import { format } from 'date-fns';
import Icon from '@components/common/Icon';

interface NotificationItem {
  id: string;
  type: 'booking' | 'promo' | 'system';
  title: string;
  message: string;
  time: Date;
  read: boolean;
  bookingId?: string;
}

export const NotificationScreen = () => {
  const { t } = useTranslation();

  // Mock data - replace with actual data from your state management
  const notifications: NotificationItem[] = [
    {
      id: '1',
      type: 'booking',
      title: 'Booking Confirmed',
      message: 'Your booking #ONGO12345 from Paris to Lyon has been confirmed.',
      time: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
      read: false,
      bookingId: 'ONGO12345',
    },
    {
      id: '2',
      type: 'promo',
      title: 'Special Offer',
      message: 'Get 20% off on your next booking with code: ONGO20',
      time: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      read: true,
    },
    {
      id: '3',
      type: 'system',
      title: 'App Update',
      message: 'New version of OnGo Bus is available. Update now for the latest features!',
      time: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      read: true,
    },
  ];

  const getNotificationIcon = (type: string) => {
    const iconProps = {
      size: 24,
      color: '#007AFF',
    };

    switch (type) {
      case 'booking':
        return <Icon name="ticket-confirmation" {...iconProps} />;
      case 'promo':
        return <Icon name="local-offer" {...iconProps} />;
      case 'system':
        return <Icon name="info" {...iconProps} />;
      default:
        return <Icon name="notifications-none" {...iconProps} />;
    }
  };

  const renderNotificationItem = ({ item }: { item: NotificationItem }) => (
    <View style={[styles.notificationItem, !item.read && styles.unreadNotification]}>
      <View style={styles.notificationIcon}>
        {getNotificationIcon(item.type)}
      </View>
      <View style={styles.notificationContent}>
        <Text style={styles.notificationTitle}>{item.title}</Text>
        <Text style={styles.notificationMessage}>{item.message}</Text>
        <Text style={styles.notificationTime}>
          {format(item.time, 'MMM d, yyyy • h:mm a')}
        </Text>
      </View>
      {!item.read && <View style={styles.unreadDot} />}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('notifications.title')}</Text>
        <Text style={styles.markAllRead}>
          {t('notifications.markAllRead')}
        </Text>
      </View>

      {notifications.length > 0 ? (
        <FlatList
          data={notifications}
          renderItem={renderNotificationItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <Icon 
            name="notifications-none" 
            size={80} 
            color="#e0e0e0"
            style={styles.emptyIcon}
          />
          <Text style={styles.emptyTitle}>{t('notifications.emptyTitle')}</Text>
          <Text style={styles.emptyMessage}>{t('notifications.emptyMessage')}</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#212529',
  },
  markAllRead: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '500',
  },
  listContent: {
    padding: 8,
  },
  notificationItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  unreadNotification: {
    borderLeftWidth: 3,
    borderLeftColor: '#007AFF',
  },
  notificationIcon: {
    width: 24,
    height: 24,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 4,
  },
  notificationMessage: {
    fontSize: 14,
    color: '#495057',
    marginBottom: 4,
    lineHeight: 20,
  },
  notificationTime: {
    fontSize: 12,
    color: '#868e96',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
    alignSelf: 'center',
    marginLeft: 8,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyIcon: {
    opacity: 0.5,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#343a40',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyMessage: {
    fontSize: 14,
    color: '#868e96',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default NotificationScreen;
