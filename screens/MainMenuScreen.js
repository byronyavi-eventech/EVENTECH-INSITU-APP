import React, { useState } from 'react';
import {
  StyleSheet,
  View,
} from 'react-native';
import {
  Surface,
} from 'react-native-paper';
import TopBar from '../src/components/layout/TopBar';
import Sidebar from '../src/components/layout/Sidebar';
import useMainMenu from '../src/hooks/useMainMenu';

const MainMenuScreen = ({ navigation, route }) => {
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const {
    handleMenuNavigation,
    handleLogout,
  } = useMainMenu(navigation);

  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  };

  const closeSidebar = () => {
    setSidebarVisible(false);
  };

  const handleSidebarNavigation = (screen) => {
    if (screen === 'Login') {
      handleLogout();
    } else {
      handleMenuNavigation(screen);
    }
  };

  return (
    <Surface style={styles.container}>
      {/* Top Bar */}
      <TopBar 
        onMenuPress={toggleSidebar}
        userName="Admin Usuario" 
      />

      {/* Main Content Area - Vacío */}
      <View style={styles.mainContent}>
        {/* Contenido principal removido según solicitud del usuario */}
      </View>

      {/* Sidebar */}
      <Sidebar
        isVisible={sidebarVisible}
        onClose={closeSidebar}
        onNavigate={handleSidebarNavigation}
        currentRoute={route?.name}
      />
    </Surface>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  mainContent: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});

export default MainMenuScreen;