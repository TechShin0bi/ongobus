import RootStack from '@navigation/StackNavigation';
import AppProvider from '@provider/AppProvider';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const AppContent = () => {
  return (
    <NavigationContainer>
      <AppProvider>
        <SafeAreaView style={{ flex: 1 }} edges={['top', 'left']}>
          <RootStack />
        </SafeAreaView>
      </AppProvider>
    </NavigationContainer>
  );
};

export default AppContent;
