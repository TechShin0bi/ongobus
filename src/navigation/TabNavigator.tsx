import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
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
        tabBarShowLabel: false,
        
        // Tab Bar Appearance
        tabBarStyle: styles.tabBar,
        tabBarItemStyle: {
          marginVertical: 10,
        },
        sceneStyle: {
          paddingBottom: 90,
        },
        
        
        // Remove default padding for absolute centering
        tabBarSafeAreaInsets: { bottom: 0 }, 

        tabBarActiveTintColor: '#60A5FA', // Sky Blue
        tabBarInactiveTintColor: '#94A3B8', // Slate Gray

        tabBarIcon: ({ focused }) => {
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
            <View style={styles.centerHelper}>
              <View
                style={[
                  styles.iconWrapper,
                  focused && styles.iconWrapperActive,
                ]}
              >
                <Icon
                  library="ionicon"
                  name={iconName}
                  size={30}
                  // Focused: Bright White/Blue, Unfocused: Muted Slate
                  color={focused ? '#FFFFFF' : '#94A3B8'} 
                />
              </View>
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Ticket" component={TicketScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 35,
    height: 70,
    borderRadius: 24,
    
    // Background Color: Deep Midnight Navy
    backgroundColor: '#0F172A', 
    marginHorizontal: 20,
    
    borderTopWidth: 0,
    
    // Premium Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 15,

    // Border for "Glass" definition
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
  },

  centerHelper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    // height: Platform.OS === 'ios' ? 90 : '100%', 
    width: '100%',
  },

  iconWrapper: {
    width: 52,
    height: 52,
    borderRadius: 16, // Squircle shape for modern feel
    justifyContent: 'center',
    alignItems: 'center',
  },

  iconWrapperActive: {
    // Semi-transparent highlight
    backgroundColor: 'rgba(96, 165, 250, 0.2)', 
    transform: [{ scale: 1.1 }],
  },
});