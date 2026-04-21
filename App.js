import React from 'react';
import ErrorBoundary from './src/components/common/ErrorBoundary';
import { StatusBar } from 'expo-status-bar';
import { Provider as PaperProvider } from 'react-native-paper';
import { theme } from './src/theme';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { en, registerTranslation } from 'react-native-paper-dates';
import LoginScreen from './screens/LoginScreen';
import MainMenuScreen from './screens/MainMenuScreen';
import SampleFormScreen from './screens/SampleFormScreen';
import ExecuteOTScreen from './screens/ExecuteOTScreen';
import OTDetailScreen from './screens/OTDetailScreen';
import HormigonMuestraScreen from './screens/HormigonMuestraScreen';
import EquiposUtilizadosScreen from './screens/EquiposUtilizadosScreen';
import ResultadosEnsayosScreen from './screens/ResultadosEnsayosScreen';
import RecepcionInformacionScreen from './screens/RecepcionInformacionScreen';

registerTranslation('en', en);

const Stack = createStackNavigator();

export default function App() {
  return (
    <ErrorBoundary>
      <PaperProvider theme={theme}>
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
                headerShown: false // Usar nuestro TopBar personalizado
              }}
            />
            <Stack.Screen
              name="SampleForm"
              component={SampleFormScreen}
              options={{ 
                title: 'Gestión de Muestras',
                headerShown: false // Usar nuestro TopBar personalizado
              }}
            />
            <Stack.Screen
              name="ExecuteOT"
              component={ExecuteOTScreen}
              options={{ 
                title: 'Interfaz Ejecutar OT',
                headerShown: false // Usar nuestro TopBar personalizado
              }}
            />
            <Stack.Screen
              name="OTDetail"
              component={OTDetailScreen}
              options={{ 
                title: 'Detalle de OT',
                headerShown: false // Usar nuestro TopBar personalizado
              }}
            />
            <Stack.Screen
              name="HormigonMuestra"
              component={HormigonMuestraScreen}
              options={{ 
                title: 'Datos del Hormigón y Muestra',
                headerShown: false // Usar nuestro TopBar personalizado
              }}
            />
            <Stack.Screen
              name="EquiposUtilizados"
              component={EquiposUtilizadosScreen}
              options={{ 
                title: 'Equipos Utilizados',
                headerShown: false // Usar nuestro TopBar personalizado
              }}
            />
            <Stack.Screen
              name="ResultadosEnsayos"
              component={ResultadosEnsayosScreen}
              options={{ 
                title: 'Resultado de Ensayos',
                headerShown: false // Usar nuestro TopBar personalizado
              }}
            />
            <Stack.Screen
              name="RecepcionInformacion"
              component={RecepcionInformacionScreen}
              options={{ 
                title: 'Recepción de Información y Servicio',
                headerShown: false // Usar nuestro TopBar personalizado
              }}
            />
          </Stack.Navigator>
          <StatusBar style="light" />
        </NavigationContainer>
      </PaperProvider>
    </ErrorBoundary>
  );
}