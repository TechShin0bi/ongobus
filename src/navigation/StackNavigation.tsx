import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TouchableOpacity } from 'react-native';
import Icon from '@components/common/Icon';

import AuthStack from './AuthStcak';
import { TabNavigator } from './TabNavigator';
import TicketDetailScreen from '@screens/ticket/TicketDetailScreen';
import BusDetailsScreen from '@screens/bus/BusDetailsScreen';
import SearchResultScreen from '@screens/ticket/SearchResultScreen';
import BookingPaymentScreen from '@screens/ticket/BookingPaymentScreen';
import NotificationScreen from '@screens/notification/NotificationScreen';

const Stack = createNativeStackNavigator();

const RootStack = () => {
  return (
    <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}
    >
      <Stack.Screen name="TabNavigator" component={TabNavigator} />
      <Stack.Screen name="AuthStack" component={AuthStack} />
      <Stack.Screen name="BusDetails" component={BusDetailsScreen} />
      <Stack.Screen name="SearchResult" component={SearchResultScreen} />
      <Stack.Screen 
        name="BookingPayment" 
        component={BookingPaymentScreen} 
      />
      <Stack.Screen 
        name="Notifications" 
        component={NotificationScreen}
        options={({ navigation }) => ({
          headerShown: true,
          title: 'Notifications',
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => navigation.goBack()}
              style={{ marginLeft: 8, padding: 8 }}
            >
              <Icon name="arrow-back" size={24} color="#000" />
            </TouchableOpacity>
          ),
          headerTitleStyle: {
            fontWeight: '600',
            fontSize: 18,
          },
          headerTitleAlign: 'center',
        })}
      />
      <Stack.Screen 
        name="TicketDetail" 
        component={TicketDetailScreen} 
        options={{ 
          // headerShown: true,
          title: 'Ticket Details',
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerTintColor: '#333',
          headerTitleStyle: {
            fontWeight: '600',
          },
        }}
      />
    </Stack.Navigator>
  );
};

export default RootStack;
