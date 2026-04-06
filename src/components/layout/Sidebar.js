import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Drawer, List, Divider, Text } from 'react-native-paper';

const Sidebar = ({ isVisible, onClose, onNavigate, currentRoute }) => {
  const menuItems = [
    {
      id: 'dashboard',
      title: 'Dashboard',
      icon: 'view-dashboard',
      screen: 'MainMenu'
    },
    {
      id: 'executeOT',
      title: 'Interfaz Ejecutar OT',
      icon: 'clipboard-text',
      screen: 'ExecuteOT'
    },
    {
      id: 'samples',
      title: 'Gestión de Muestras',
      icon: 'test-tube',
      screen: 'SampleForm'
    },
    {
      id: 'patients',
      title: 'Pacientes',
      icon: 'account-group',
      screen: null
    },
    {
      id: 'reports',
      title: 'Reportes',
      icon: 'chart-line',
      screen: null
    },
    {
      id: 'inventory',
      title: 'Inventario',
      icon: 'package-variant',
      screen: null
    },
    {
      id: 'settings',
      title: 'Configuración',
      icon: 'cog',
      screen: null
    }
  ];

  const handleItemPress = (item) => {
    if (item.screen) {
      onNavigate(item.screen);
    } else {
      // Funcionalidad en desarrollo
      alert('Funcionalidad en desarrollo');
    }
    onClose();
  };

  const handleLogout = () => {
    onNavigate('Login');
    onClose();
  };

  if (!isVisible) return null;

  return (
    <View style={styles.overlay}>
      <View style={styles.sidebar}>
        {/* Header del Sidebar */}
        <View style={styles.sidebarHeader}>
          <Text style={styles.headerTitle}>INSITU</Text>
          <Text style={styles.headerSubtitle}>Sistema de Gestión</Text>
        </View>
        
        <Divider style={styles.divider} />
        
        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item) => (
            <List.Item
              key={item.id}
              title={item.title}
              left={props => (
                <List.Icon 
                  {...props} 
                  icon={item.icon} 
                  color="#E3F2FD"
                />
              )}
              onPress={() => handleItemPress(item)}
              style={[
                styles.menuItem,
                currentRoute === item.screen && styles.activeMenuItem
              ]}
              titleStyle={[
                styles.menuItemText,
                currentRoute === item.screen && styles.activeMenuItemText
              ]}
            />
          ))}
        </View>
        
        <Divider style={styles.divider} />
        
        {/* Logout */}
        <List.Item
          title="Cerrar Sesión"
          left={props => (
            <List.Icon 
              {...props} 
              icon="logout" 
              color="#FFCDD2"
            />
          )}
          onPress={handleLogout}
          style={styles.logoutItem}
          titleStyle={styles.logoutText}
        />
      </View>
      
      {/* Overlay para cerrar */}
      <View style={styles.overlayArea} onTouchStart={onClose} />
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
    flexDirection: 'row',
  },
  sidebar: {
    width: 280,
    backgroundColor: '#1976D2', // Azul como en la maqueta
    height: '100%',
    paddingTop: 0,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 2,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  overlayArea: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  sidebarHeader: {
    padding: 20,
    backgroundColor: '#0D47A1', // Azul más oscuro para el header
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#E3F2FD',
    textAlign: 'center',
  },
  divider: {
    backgroundColor: '#1565C0',
    height: 1,
  },
  menuContainer: {
    flex: 1,
    paddingTop: 8,
  },
  menuItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 2,
    marginHorizontal: 8,
    borderRadius: 8,
  },
  activeMenuItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  menuItemText: {
    color: '#E3F2FD',
    fontSize: 16,
  },
  activeMenuItemText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  logoutItem: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginVertical: 8,
    marginHorizontal: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(244, 67, 54, 0.1)',
  },
  logoutText: {
    color: '#FFCDD2',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default Sidebar;