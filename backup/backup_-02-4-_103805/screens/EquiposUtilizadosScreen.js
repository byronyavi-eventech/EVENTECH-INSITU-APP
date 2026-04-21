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
  Menu,
  Divider,
} from 'react-native-paper';
import { TouchableOpacity } from 'react-native';
import TopBar from '../src/components/layout/TopBar';
import Sidebar from '../src/components/layout/Sidebar';
import useMainMenu from '../src/hooks/useMainMenu';

const EquiposUtilizadosScreen = ({ navigation, route }) => {
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const { handleMenuNavigation, handleLogout } = useMainMenu(navigation);

  // Estados del formulario
  const [formData, setFormData] = useState({
    conoAbrams: '',
    regla: '',
    termometro: '',
    probetasUtilizadas: '',
  });

  // Estados para menús
  const [menuStates, setMenuStates] = useState({
    conoAbrams: false,
    regla: false,
    termometro: false,
    probetasUtilizadas: false,
  });

  // Datos simulados de códigos de equipos 
  const equipmentCodes = {
    conoAbrams: [
      { code: 'CA-001', description: 'Cono Abrams Estándar 1' },
      { code: 'CA-002', description: 'Cono Abrams Estándar 2' },
      { code: 'CA-003', description: 'Cono Abrams Premium' },
      { code: 'CA-004', description: 'Cono Abrams Digital' },
    ],
    regla: [
      { code: 'RG-001', description: 'Regla Metálica 30cm' },
      { code: 'RG-002', description: 'Regla Metálica 50cm' },
      { code: 'RG-003', description: 'Regla de Precisión Digital' },
      { code: 'RG-004', description: 'Regla Flexible' },
    ],
    termometro: [
      { code: 'TM-001', description: 'Termómetro Digital Standard' },
      { code: 'TM-002', description: 'Termómetro Infrarrojo' },
      { code: 'TM-003', description: 'Termómetro de Mercurio' },
      { code: 'TM-004', description: 'Termómetro de Precisión' },
      { code: 'TM-005', description: 'Termómetro Láser' },
    ],
    probetas: [
      { code: 'PR-001', description: 'Probetas Cilíndricas 15x30 - Set 1' },
      { code: 'PR-002', description: 'Probetas Cilíndricas 15x30 - Set 2' },
      { code: 'PR-003', description: 'Probetas Cúbicas 20x30 - Set 1' },
      { code: 'PR-004', description: 'Probetas Cúbicas 15x15 - Set 1' },
      { code: 'PR-005', description: 'Probetas Prismáticas 15x15x63' },
      { code: 'PR-006', description: 'Probetas Prismáticas 4x4x16' },
      { code: 'PR-007', description: 'Probetas Cúbicas 5x5 - Set 1' },
    ],
  };

  const toggleSidebar = () => setSidebarVisible(!sidebarVisible);
  const closeSidebar = () => setSidebarVisible(false);

  const handleSidebarNavigation = (screen) => {
    if (screen === 'Login') {
      handleLogout();
    } else {
      handleMenuNavigation(screen);
    }
  };

  const toggleMenu = (menuName) => {
    setMenuStates(prev => ({
      ...prev,
      [menuName]: !prev[menuName]
    }));
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const renderEquipmentMenu = (fieldName, title, equipmentType, isRequired = true) => {
    return (
      <View style={styles.fieldContainer}>
        <Text style={styles.fieldLabel}>
          {isRequired && '* '}{title}
        </Text>
        <Menu
          visible={menuStates[fieldName]}
          onDismiss={() => toggleMenu(fieldName)}
          anchor={
            <TouchableOpacity
              style={[styles.textInput, {flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, minHeight: 48, borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 6, backgroundColor: '#fff'}]}
              onPress={() => toggleMenu(fieldName)}
              activeOpacity={0.7}
            >
              <Text style={{flex: 1, color: formData[fieldName] ? '#333' : '#aaa'}}>
                {formData[fieldName] || `Seleccionar ${title.toLowerCase()}`}
              </Text>
              <Text style={{fontSize: 18, color: '#1976D2', marginLeft: 8}}>▼</Text>
            </TouchableOpacity>
          }
        >
          {equipmentCodes[equipmentType].map((equipment, index) => (
            <Menu.Item
              key={index}
              onPress={() => {
                handleInputChange(fieldName, `${equipment.code} - ${equipment.description}`);
                toggleMenu(fieldName);
              }}
              title={`${equipment.code} - ${equipment.description}`}
              titleStyle={styles.menuItemTitle}
            />
          ))}
        </Menu>

        {/* Confirmador visual eliminado, solo se muestra la selección en el desplegable */}
      </View>
    );
  };

  const saveEquipmentData = () => {
    // Validar campos obligatorios
    const requiredFields = ['conoAbrams', 'regla', 'termometro', 'probetasUtilizadas'];
    const missingFields = requiredFields.filter(field => !formData[field]);
    
    if (missingFields.length > 0) {
      alert('Por favor complete todos los campos obligatorios marcados con *');
      return;
    }

    // Simular guardado
    alert('Datos de equipos guardados correctamente');
    console.log('Equipment data:', formData);
  };

  return (
    <Surface style={styles.container}>
      <TopBar 
        onMenuPress={toggleSidebar}
        userName="Admin Usuario" 
        showBackButton={true}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView style={styles.scrollView}>
        <Card style={styles.detailCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>EQUIPOS UTILIZADOS</Title>
            <Divider style={styles.divider} />

            <Text style={styles.description}>
              Seleccione los códigos de equipos registrados en el sistema para esta orden de trabajo.
            </Text>

            {renderEquipmentMenu('conoAbrams', 'Cono de Abrams', 'conoAbrams')}
            {renderEquipmentMenu('regla', 'Regla', 'regla')}
            {renderEquipmentMenu('termometro', 'Termómetro', 'termometro')}
            {renderEquipmentMenu('probetasUtilizadas', 'Probetas utilizadas', 'probetas')}

            {/* Información adicional */}
            <View style={styles.infoSection}>
              <Title style={styles.infoTitle}>Información sobre Probetas</Title>
              <Text style={styles.infoText}>
                El número de probetas debe registrarse según los números de ensayo 
                que solicitó el cliente en la orden de trabajo original.
              </Text>
            </View>

            {/* Resumen de selección */}
            <Card style={styles.summaryCard}>
              <Card.Content>
                <Title style={styles.summaryTitle}>Resumen de Equipos Seleccionados</Title>
                <Divider style={styles.summaryDivider} />
                
                {Object.entries(formData).map(([key, value]) => {
                  const labels = {
                    conoAbrams: 'Cono de Abrams',
                    regla: 'Regla',
                    termometro: 'Termómetro',
                    probetasUtilizadas: 'Probetas utilizadas'
                  };
                  
                  return (
                    <View key={key} style={styles.summaryItem}>
                      <Text style={styles.summaryLabel}>{labels[key]}:</Text>
                      <Text style={styles.summaryValue}>
                        {value || 'No seleccionado'}
                      </Text>
                    </View>
                  );
                })}
              </Card.Content>
            </Card>

            {/* Botones de acción */}
            <View style={styles.actionContainer}>
              <Button
                mode="outlined"
                icon="refresh"
                onPress={() => {
                  setFormData({
                    conoAbrams: '',
                    regla: '',
                    termometro: '',
                    probetasUtilizadas: '',
                  });
                }}
                style={styles.clearButton}
              >
                Limpiar Selección
              </Button>
              
              <Button
                mode="contained"
                icon="content-save"
                onPress={saveEquipmentData}
                style={styles.saveButton}
              >
                Guardar Equipos
              </Button>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>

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
  scrollView: {
    flex: 1,
    padding: 16,
  },
  detailCard: {
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 3.84,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 12,
    textAlign: 'center',
  },
  divider: {
    marginBottom: 16,
    backgroundColor: '#E0E0E0',
  },
  description: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 24,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  fieldContainer: {
    marginVertical: 12,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: '#FFFFFF',
  },
  menuItemTitle: {
    fontSize: 13,
  },
  selectedEquipment: {
    marginTop: 8,
    padding: 12,
    backgroundColor: '#E3F2FD',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#1976D2',
  },
  selectedText: {
    fontSize: 13,
    color: '#1976D2',
    fontWeight: '500',
  },
  infoSection: {
    marginVertical: 24,
    padding: 16,
    backgroundColor: '#FFF3E0',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#E65100',
    lineHeight: 20,
  },
  summaryCard: {
    marginVertical: 16,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
    textAlign: 'center',
  },
  summaryDivider: {
    marginVertical: 12,
    backgroundColor: '#4CAF50',
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6,
    paddingVertical: 4,
  },
  summaryLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    flex: 0.4,
  },
  summaryValue: {
    fontSize: 14,
    color: '#666666',
    flex: 0.6,
    textAlign: 'right',
  },
  actionContainer: {
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  clearButton: {
    borderColor: '#FF9800',
    flex: 0.4,
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    flex: 0.4,
  },
});

export default EquiposUtilizadosScreen;