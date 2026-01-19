import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import Home from "./pages/home";
import SimplePage from "./pages/simple-page";

import '@am/native-modules';
import {createNativeBottomTabNavigator} from "@bottom-tabs/react-navigation";
import {SafeAreaProvider} from "react-native-safe-area-context";

const Tab = createNativeBottomTabNavigator();

export default function App() {
  return (
      <SafeAreaProvider>
          <NavigationContainer>
              <Tab.Navigator>
                  <Tab.Screen
                      name="Home"
                      component={Home}
                      options={{
                          tabBarIcon: () => ({ sfSymbol: 'house' }),
                      }}
                  />
                  <Tab.Screen
                      name="Page"
                      component={SimplePage}
                      options={{
                          tabBarIcon: () => ({ sfSymbol: 'book' }),
                      }}
                  />
              </Tab.Navigator>
          </NavigationContainer>
      </SafeAreaProvider>
  );
}

