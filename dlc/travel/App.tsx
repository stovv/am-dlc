import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BookmarkIcon, ChatIcon, HomeIcon, ProfileIcon } from './components/icons';
import TabBar from './components/tab-bar';
import Assistant from './pages/assistant';
import HomePage from './pages/home/index';
import Orders from './pages/orders';
import Profile from './pages/profile';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          tabBar={(props) => <TabBar {...props} />}
          screenOptions={{
            headerShown: false,
          }}
        >
          <Tab.Screen
            name="Home"
            component={HomePage}
            options={{
              tabBarIcon: ({ color, size }) => <HomeIcon color={color} />,
              title: 'Главная',
            }}
          />
          <Tab.Screen
            name="Orders"
            component={Orders}
            options={{
              tabBarIcon: ({ color, size }) => <BookmarkIcon color={color} />,
              title: 'Заказы',
            }}
          />
          <Tab.Screen
            name="Profile"
            component={Profile}
            options={{
              tabBarIcon: ({ color, size }) => <ProfileIcon color={color} />,
              title: 'Профиль',
            }}
          />
          <Tab.Screen
            name="Chat"
            component={Assistant}
            options={{
              tabBarIcon: ({ color, size }) => <ChatIcon color={color} />,
              title: 'Ассистент',
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
