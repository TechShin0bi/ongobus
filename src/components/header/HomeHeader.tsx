import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@react-navigation/native';
import { IconButton } from '@components/common/IconButton';
import Icon from '@components/common/Icon';
import { userProfile } from '@assets/index';

export const HomeHeader = () => {
  const navigation = useNavigation();
  const { colors } = useTheme();

  // Mock data - replace with your actual data
  const notificationCount = 3;

  return (
    <View style={[styles.header, { backgroundColor: colors.card }]}>
      <IconButton
        icon={
          <Icon
            library="ionicon"
            name="bus-outline"
            size={28}
            color={colors.primary}
          />
        }
        onPress={() => navigation.navigate('Home')}
      />

      <View style={styles.rightIcons}>
        <IconButton
          icon={
            <Icon
              library="ionicon"
              name="notifications-outline"
              size={24}
              color={colors.text}
            />
          }
          onPress={() => navigation.navigate('Notifications')}
          badgeCount={notificationCount}
          style={styles.iconSpacing}
        />

        <IconButton
          icon={
            userProfile ? (
              <Image source={{uri:"https://randomuser.me/api/portraits/women/1.jpg"}} style={styles.profileImage} />
            ) : (
              <Icon
                library="ionicon"
                name="person-circle-outline"
                size={28}
                color={colors.text}
              />
            )
          }
          onPress={() => navigation.navigate('Profile')}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
    elevation: 4,
  },
  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconSpacing: {
    marginRight: 12,
  },
  profileImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
});
