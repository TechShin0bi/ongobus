import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthStack from './AuthStcak';
import { TabNavigator } from './TabNavigator';
import TicketDetailScreen from '@screens/ticket/TicketDetailScreen';
import BusDetailsScreen from '@screens/bus/BusDetailsScreen';
import SearchResultScreen from '@screens/ticket/SearchResultScreen';
import BookingPaymentScreen from '@screens/ticket/BookingPaymentScreen';

const Stack = createNativeStackNavigator();

const RootStack = () => {
  return (
    <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}
    >
      <Stack.Screen name="BookingPayment" component={BookingPaymentScreen} />
      <Stack.Screen name="AuthStack" component={AuthStack} />
      <Stack.Screen name="BusDetails" component={BusDetailsScreen} />
      <Stack.Screen name="SearchResult" component={SearchResultScreen} />
      <Stack.Screen name="TabNavigator" component={TabNavigator} />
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
