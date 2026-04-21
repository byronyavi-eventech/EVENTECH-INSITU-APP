import { useState } from 'react';

const useMainMenu = (navigation) => {
  
  const handleMenuNavigation = (screen) => {
    if (screen && navigation) {
      navigation.navigate(screen);
    }
  };

  const handleLogout = () => {
    if (navigation) {
      navigation.navigate('Login');
    }
  };

  return {
    handleMenuNavigation,
    handleLogout,
  };
};

export default useMainMenu;