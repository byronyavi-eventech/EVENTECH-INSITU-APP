import { useState } from 'react';

const useAuth = () => {
  const [loginData, setLoginData] = useState({
    username: 'admin',
    password: 'insitu2026'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setLoginData(prevState => ({
      ...prevState,
      [field]: value
    }));
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const resetCredentials = () => {
    setLoginData({
      username: 'admin',
      password: 'insitu2026'
    });
  };

  const validateCredentials = () => {
    if (!loginData.username.trim() || !loginData.password.trim()) {
      return {
        isValid: false,
        message: 'Por favor complete todos los campos'
      };
    }
    return { isValid: true };
  };

  const authenticate = async () => {
    const validation = validateCredentials();
    if (!validation.isValid) {
      throw new Error(validation.message);
    }

    setLoading(true);

    // Simulación de autenticación con delay
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        setLoading(false);
        if (loginData.username === 'admin' && loginData.password === 'insitu2026') {
          resolve({ 
            success: true, 
            message: 'Bienvenido al sistema',
            user: {
              username: loginData.username,
              role: 'admin'
            }
          });
        } else {
          reject(new Error('Usuario o contraseña incorrectos'));
        }
      }, 1000); // Reducido el tiempo de delay de 1500 a 1000ms
    });
  };

  return {
    loginData,
    showPassword,
    loading,
    handleInputChange,
    togglePasswordVisibility,
    resetCredentials,
    authenticate
  };
};

export default useAuth;