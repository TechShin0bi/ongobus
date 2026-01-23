import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
// import OnboardingScreen from '../screen/auth/OnboardingScreen';
import LoginScreen from '../screen/auth/LoginScreen';
import SignupScreen from '../screen/auth/SignupScreen';
import ForgotPasswordScreen from '../screen/auth/ForgotPasswordScreen';
import ResetPasswordScreen from '../screen/auth/ResetPasswordScreen';
import OnboardingScreen from '@screens/onboarding/OnboardingScreen';

export type AuthStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  Signup: undefined;
  ForgotPassword: undefined;
  ResetPassword: { email: string };
  // Add other screen params as needed
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthStack = () => {
  return (
    <>
      <Stack.Navigator
        // initialRouteName="Onboarding"
        initialRouteName='ResetPassword'
        screenOptions={{
          headerShown: false,
        //   cardStyle: { backgroundColor: '#fff' },
        }}
      >
        <Stack.Screen 
          name="Onboarding" 
          component={OnboardingScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ 
            headerShown: true,
            headerTitle: '',
            headerBackTitle: 'Back',
            headerTintColor: '#4A90E2',
            headerStyle: {
            //   elevation: 0,
            //   shadowOpacity: 0,
            //   borderBottomWidth: 0,
            }
          }}
        />
        <Stack.Screen 
          name="Signup" 
          component={SignupScreen} 
          options={{ 
            headerShown: true,
            headerTitle: '',
            headerBackTitle: 'Back',
            headerTintColor: '#4A90E2',
            headerStyle: {
            //   elevation: 0,
            //   shadowOpacity: 0,
            //   borderBottomWidth: 0,
            }
          }}
        />
        <Stack.Screen 
          name="ForgotPassword" 
          component={ForgotPasswordScreen} 
          options={{ 
            headerShown: true,
            headerTitle: '',
            headerBackTitle: 'Back',
            headerTintColor: '#4A90E2',
            headerStyle: {
            //   elevation: 0,
            //   shadowOpacity: 0,
            //   borderBottomWidth: 0,
            }
          }}
        />
        <Stack.Screen 
          name="ResetPassword" 
          component={ResetPasswordScreen} 
          options={{ 
            headerShown: true,
            headerTitle: '',
            headerBackTitle: 'Back',
            headerTintColor: '#4A90E2',
            headerStyle: {
            //   elevation: 0,
            //   shadowOpacity: 0,
            //   borderBottomWidth: 0,
            }
          }}
        />
      </Stack.Navigator>
    </>
  );
};

export default AuthStack;