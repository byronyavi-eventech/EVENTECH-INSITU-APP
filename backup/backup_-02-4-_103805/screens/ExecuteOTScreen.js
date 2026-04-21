import React, { useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  View,
} from 'react-native';
import {
  Surface,
  Card,
  Title,
  Text,
  Button,
  Chip,
} from 'react-native-paper';
import TopBar from '../src/components/layout/TopBar';
import Sidebar from '../src/components/layout/Sidebar';
import useMainMenu from '../src/hooks/useMainMenu';

const ExecuteOTScreen = ({ navigation, route }) => {
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const { handleMenuNavigation, handleLogout } = useMainMenu(navigation);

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

  const handleDetailPress = (otType) => {
    navigation.navigate('OTDetail', { 
      type: otType,
      title: otType === 'hormigon' ? 'Hormigón' : 'OT Suelos y Áridos'
    });
  };

  const otList = [
    {
      id: 'hormigon',
      type: 'Hormigón',
      solicitante: 'Juan Pérez',
      contratista: 'Aurum EIRL',
      estado: 'Pendiente Ejecución',
      backgroundColor: '#E3F2FD',
      borderColor: '#1976D2',
    },
    {
      id: 'suelos',
      type: 'OT Suelos y Áridos',
      solicitante: 'Antonio Saez',
      contratista: 'Uno dos SPA',
      estado: 'Pendiente Ejecución',
      backgroundColor: '#F3E5F5',
      borderColor: '#7B1FA2',
    }
  ];

  return (
    <Surface style={styles.container}>
      {/* Top Bar */}
      <TopBar 
        onMenuPress={toggleSidebar}
        userName="Admin Usuario" 
        showBackButton={true}
        onBackPress={() => navigation.goBack()}
      />

      {/* Content */}
      <View style={styles.header}>
        <Title style={styles.headerTitle}>Ejecuciones OT Disponibles</Title>
      </View>

      <ScrollView style={styles.scrollView}>
        {otList.map((ot) => (
          <Card key={ot.id} style={[styles.otCard, { backgroundColor: ot.backgroundColor }]}>
            <Card.Content>
              <View style={styles.otHeader}>
                <Text style={[styles.otType, { color: ot.borderColor }]}>
                  Tipo: {ot.type}
                </Text>
                <Chip 
                  mode="outlined"
                  style={[styles.statusChip, { borderColor: ot.borderColor }]}
                  textStyle={[styles.statusText, { color: ot.borderColor }]}
                >
                  {ot.estado}
                </Chip>
              </View>
              
              <View style={styles.otDetails}>
                <Text style={styles.detailText}>
                  <Text style={styles.detailLabel}>Solicitante: </Text>
                  {ot.solicitante}
                </Text>
                <Text style={styles.detailText}>
                  <Text style={styles.detailLabel}>Contratista: </Text>
                  {ot.contratista}
                </Text>
              </View>

              <View style={styles.buttonContainer}>
                <Button
                  mode="contained"
                  onPress={() => handleDetailPress(ot.id)}
                  style={[styles.detailButton, { backgroundColor: ot.borderColor }]}
                  contentStyle={styles.detailButtonContent}
                  labelStyle={styles.detailButtonLabel}
                >
                  detalle
                </Button>
              </View>
            </Card.Content>
          </Card>
        ))}
      </ScrollView>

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
  header: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 20,
    paddingHorizontal: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  otCard: {
    marginBottom: 16,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  otHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  otType: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  statusChip: {
    backgroundColor: 'transparent',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  otDetails: {
    marginBottom: 16,
  },
  detailText: {
    fontSize: 16,
    marginBottom: 8,
    color: '#333333',
  },
  detailLabel: {
    fontWeight: 'bold',
    color: '#666666',
  },
  buttonContainer: {
    alignItems: 'flex-end',
  },
  detailButton: {
    borderRadius: 8,
    minWidth: 100,
  },
  detailButtonContent: {
    height: 40,
    paddingHorizontal: 16,
  },
  detailButtonLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default ExecuteOTScreen;