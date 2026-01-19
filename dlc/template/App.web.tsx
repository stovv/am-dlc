import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import Home from './pages/home';
import SimplePage from './pages/simple-page';

import '@am/native-modules';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
      <SafeAreaProvider>
          <NavigationContainer>
              <Tab.Navigator>
                  <Tab.Screen
                      name="Home"
                      component={Home}
                      options={{
                          tabBarLabel: 'Home',
                      }}
                  />
                  <Tab.Screen
                      name="Page"
                      component={SimplePage}
                      options={{
                          tabBarLabel: 'Page',
                      }}
                  />
              </Tab.Navigator>
          </NavigationContainer>
      </SafeAreaProvider>
  );
}

