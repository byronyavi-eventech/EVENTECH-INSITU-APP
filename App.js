import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Provider as PaperProvider } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from './screens/LoginScreen';
import MainMenuScreen from './screens/MainMenuScreen';
import SampleFormScreen from './screens/SampleFormScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Login"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#1976D2',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ 
              title: 'INSITU - Login',
              headerShown: false // Ocultar header en login
            }}
          />
          <Stack.Screen
            name="MainMenu"
            component={MainMenuScreen}
            options={{ 
              title: 'INSITU - Menú Principal',
              headerLeft: null, // No permitir volver atrás
            }}
          />
          <Stack.Screen
            name="SampleForm"
            component={SampleFormScreen}
            options={{ 
              title: 'Gestión de Muestras'
            }}
          />
        </Stack.Navigator>
        <StatusBar style="light" />
      </NavigationContainer>
    </PaperProvider>
  );
}