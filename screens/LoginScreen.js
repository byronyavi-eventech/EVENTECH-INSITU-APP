import React from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import {
  TextInput,
  Button,
  Card,
  Title,
  Surface,
  Text,
} from 'react-native-paper';
import useAuth from '../src/hooks/useAuth';
import InsituLogo from '../src/components/common/InsituLogo';

const LoginScreen = ({ navigation }) => {
  const {
    loginData,
    showPassword,
    loading,
    handleInputChange,
    togglePasswordVisibility,
    resetCredentials,
    authenticate
  } = useAuth();

  const handleLogin = async () => {
    try {
      await authenticate();
      // Navegar directamente al menú principal sin alert
      navigation.navigate('MainMenu');
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const handleResetCredentials = () => {
    resetCredentials();
    Alert.alert('Info', 'Credenciales restablecidas a valores por defecto');
  };

  return (
    <Surface style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.contentContainer}>
          
          {/* Logo */}
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <InsituLogo width={120} height={60} />
            </View>
            <Title style={styles.companyTitle}>INSITU</Title>
            <Text style={styles.subtitle}>Sistema de Gestión de Muestras</Text>
          </View>

          {/* Login Card */}
          <Card style={styles.loginCard}>
            <Card.Content style={styles.cardContent}>
              <Title style={styles.loginTitle}>Iniciar Sesión</Title>
              
              <TextInput
                label="Usuario"
                value={loginData.username}
                onChangeText={(text) => handleInputChange('username', text)}
                mode="outlined"
                style={styles.input}
                left={<TextInput.Icon icon="account" />}
                autoCapitalize="none"
                textColor="#000000"
                theme={{
                  colors: {
                    primary: '#1976D2',
                    onSurfaceVariant: '#000000',
                    outline: '#1976D2',
                  }
                }}
              />
              
              <TextInput
                label="Contraseña"
                value={loginData.password}
                onChangeText={(text) => handleInputChange('password', text)}
                mode="outlined"
                style={styles.input}
                secureTextEntry={!showPassword}
                left={<TextInput.Icon icon="lock" />}
                textColor="#000000"
                right={
                  <TextInput.Icon 
                    icon={showPassword ? "eye-off" : "eye"}
                    onPress={togglePasswordVisibility}
                  />
                }
                theme={{
                  colors: {
                    primary: '#1976D2',
                    onSurfaceVariant: '#000000',
                    outline: '#1976D2',
                  }
                }}
              />
              
              <Button
                mode="contained"
                onPress={handleLogin}
                style={styles.loginButton}
                contentStyle={styles.buttonContent}
                loading={loading}
                disabled={loading}
                buttonColor="#1976D2"
              >
                {loading ? 'Iniciando sesión...' : 'Ingresar al Sistema'}
              </Button>

              <Button
                mode="text"
                onPress={handleResetCredentials}
                style={styles.resetButton}
                textColor="#1976D2"
              >
                Restablecer credenciales por defecto
              </Button>

              {/* Credenciales info */}
              <View style={styles.credentialsInfo}>
                <Text style={styles.credentialsTitle}>Credenciales por defecto:</Text>
                <Text style={styles.credentialsText}>Usuario: admin</Text>
                <Text style={styles.credentialsText}>Contraseña: insitu2026</Text>
              </View>
            </Card.Content>
          </Card>
        </View>
      </KeyboardAvoidingView>
    </Surface>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1976D2', // Fondo azul profesional
  },
  keyboardContainer: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    padding: 10,
  },
  companyTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#E3F2FD',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  loginCard: {
    width: '100%',
    maxWidth: 400,
    elevation: 8,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  cardContent: {
    padding: 24,
  },
  loginTitle: {
    textAlign: 'center',
    marginBottom: 24,
    color: '#1976D2',
    fontSize: 24,
    fontWeight: 'bold',
  },
  input: {
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  loginButton: {
    marginTop: 8,
    marginBottom: 16,
    borderRadius: 8,
    elevation: 2,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  resetButton: {
    marginBottom: 16,
  },
  credentialsInfo: {
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#1976D2',
  },
  credentialsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 8,
  },
  credentialsText: {
    fontSize: 12,
    color: '#424242',
    fontFamily: 'monospace',
    marginBottom: 2,
  },
});

export default LoginScreen;