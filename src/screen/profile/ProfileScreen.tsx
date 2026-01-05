import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Icon from '@components/common/Icon';

type RootStackParamList = {
  // Add your navigation params here
};

const ProfileScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  // Mock user data
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 234 567 890',
    membership: 'Gold Member',
    points: 1250,
    avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
  };

  const menuItems = [
    {
      title: 'My Bookings',
      icon: 'ticket-outline',
      onPress: () => navigation.navigate('MyBookings'),
    },
    {
      title: 'Saved Cards',
      icon: 'card-outline',
      onPress: () => navigation.navigate('SavedCards'),
    },
    {
      title: 'Notifications',
      icon: 'notifications-outline',
      onPress: () => navigation.navigate('Notifications'),
    },
    {
      title: 'Help & Support',
      icon: 'help-circle-outline',
      onPress: () => navigation.navigate('Help'),
    },
  ];

  const settingsItems = [
    {
      title: 'Account Settings',
      icon: 'person-outline',
      onPress: () => navigation.navigate('AccountSettings'),
    },
    {
      title: 'Notification Preferences',
      icon: 'notifications-off-outline',
      onPress: () => navigation.navigate('NotificationSettings'),
    },
    {
      title: 'Language',
      icon: 'language-outline',
      rightText: 'English',
      onPress: () => navigation.navigate('Language'),
    },
  ];

  const legalItems = [
    {
      title: 'Terms of Service',
      onPress: () => navigation.navigate('TermsOfService'),
    },
    {
      title: 'Privacy Policy',
      onPress: () => navigation.navigate('PrivacyPolicy'),
    },
    {
      title: 'App Version',
      rightText: '1.0.0',
      onPress: () => {},
    },
  ];

  const renderMenuItem = (item: any) => (
    <TouchableOpacity
      key={item.title}
      style={styles.menuItem}
      onPress={item.onPress}
    >
      <View style={styles.menuItemLeft}>
        <Icon
          library="ionicon"
          name={item.icon}
          size={24}
          color="#4A90E2"
          style={styles.menuIcon}
        />
        <Text style={styles.menuItemText}>{item.title}</Text>
      </View>
      {item.rightText ? (
        <Text style={styles.menuItemRightText}>{item.rightText}</Text>
      ) : item.rightComponent || (
        <Icon
          library="ionicon"
          name="chevron-forward"
          size={20}
          color="#999"
        />
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.settingsButton}
            onPress={() => navigation.navigate('Settings')}
          >
            <Icon library="ionicon" name="settings-outline" size={24} color="#333" />
          </TouchableOpacity>
        </View>

        {/* User Profile Section */}
        <View style={styles.profileSection}>
          <Image
            source={{ uri: user.avatar }}
            style={styles.avatar}
          />
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
          
          <View style={styles.membershipBadge}>
            <Icon library="ionicon" name="trophy-outline" size={16} color="#FFD700" />
            <Text style={styles.membershipText}>{user.membership}</Text>
          </View>
          
          <View style={styles.pointsContainer}>
            <Text style={styles.pointsText}>{user.points} Points</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          {menuItems.map((item, index) => (
            <View key={item.title}>
              {renderMenuItem(item)}
              {index < menuItems.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        {/* Settings */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Settings</Text>
          {settingsItems.map((item, index) => (
            <View key={item.title}>
              {renderMenuItem(item)}
              {index < settingsItems.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        {/* Legal & About */}
        <View style={[styles.card, { marginBottom: 24 }]}>
          {legalItems.map((item, index) => (
            <View key={item.title}>
              <TouchableOpacity
                style={styles.legalItem}
                onPress={item.onPress}
              >
                <Text style={styles.legalItemText}>{item.title}</Text>
                {item.rightText ? (
                  <Text style={styles.legalItemRightText}>{item.rightText}</Text>
                ) : (
                  <Icon
                    library="ionicon"
                    name="chevron-forward"
                    size={20}
                    color="#999"
                  />
                )}
              </TouchableOpacity>
              {index < legalItems.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f7',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 16,
  },
  settingsButton: {
    padding: 8,
  },
  profileSection: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fff',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: '#4A90E2',
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  membershipBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 12,
  },
  membershipText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
    fontWeight: '600',
  },
  pointsContainer: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 12,
  },
  pointsText: {
    color: '#1976D2',
    fontWeight: '600',
    fontSize: 14,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    marginRight: 16,
    width: 24,
    textAlign: 'center',
  },
  menuItemText: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  menuItemRightText: {
    fontSize: 14,
    color: '#666',
    marginRight: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginLeft: 40,
  },
  legalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  legalItemText: {
    fontSize: 15,
    color: '#333',
  },
  legalItemRightText: {
    fontSize: 14,
    color: '#999',
  },
});

export default ProfileScreen;
