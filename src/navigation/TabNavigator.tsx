import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen } from '@screens/home/HomeScreen';
import { TicketScreen } from '@screens/ticket/TicketScreen';
import ProfileScreen from '@screens/profile/ProfileScreen';
import { useTranslation } from '@hooks/useTranslation';
import Icon from '@components/common/Icon';

export type TabParamList = {
  Home: undefined;
  Ticket: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

export const TabNavigator = () => {
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarShowLabel: true,
        tabBarLabelStyle: styles.label,

        tabBarStyle: styles.tabBar,

        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',

        tabBarIcon: ({ focused, color }) => {
          let iconName: string = 'home-outline';

          switch (route.name) {
            case 'Home':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'Ticket':
              iconName = focused ? 'ticket' : 'ticket-outline';
              break;
            case 'Profile':
              iconName = focused ? 'person' : 'person-outline';
              break;
          }

          return (
            <View
              style={[
                styles.iconWrapper,
                focused && styles.iconWrapperActive,
              ]}
            >
              <Icon
                library="ionicon"
                name={iconName}
                size={22}
                color={focused ? '#007AFF' : '#8E8E93'}
              />
            </View>
          );
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: t('home.title') }}
      />

      <Tab.Screen
        name="Ticket"
        component={TicketScreen}
        options={{ title: t('tabs.tickets') }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: t('tabs.profile') }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    height: 72,
    paddingBottom: 10,
    paddingTop: 8,
    borderTopWidth: 0,
    backgroundColor: '#FFFFFF',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 10,
  },

  label: {
    fontSize: 11,
    fontWeight: '500',
  },

  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconWrapperActive: {
    backgroundColor: 'rgba(0, 122, 255, 0.12)',
  },
});
