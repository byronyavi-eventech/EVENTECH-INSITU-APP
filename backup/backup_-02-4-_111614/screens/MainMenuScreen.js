import React, { useState } from 'react';
import {
  StyleSheet,
  View,
} from 'react-native';
import {
  Surface,
  Button,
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

      {/* Main Content Area - Botón Central */}
      <View style={styles.mainContent}>
        <View style={styles.centerButtonContainer}>
          <Button
            mode="contained"
            icon="clipboard-text"
            onPress={() => handleMenuNavigation('ExecuteOT')}
            style={styles.executeOTButton}
            contentStyle={styles.executeOTButtonContent}
            labelStyle={styles.executeOTButtonLabel}
          >
            Interfaz Ejecutar OT
          </Button>
        </View>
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerButtonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  executeOTButton: {
    backgroundColor: '#1976D2',
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  executeOTButtonContent: {
    height: 60,
    paddingHorizontal: 32,
  },
  executeOTButtonLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default MainMenuScreen;