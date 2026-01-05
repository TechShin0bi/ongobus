import RootStack from "@navigation/StackNavigation";
import AppProvider from "@provider/AppProvider";
import { NavigationContainer } from "@react-navigation/native";

const AppContent = ()=> {
  return (
    <NavigationContainer>
      <AppProvider>
        <RootStack />
      </AppProvider>
    </NavigationContainer>
  );
}

export default AppContent;