import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import Browser from './browser';
import Home from './page';

const Stack = createStackNavigator();

export default function HomePage() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" component={Home} />
      <Stack.Screen name="Browser" component={Browser} />
    </Stack.Navigator>
  );
}
