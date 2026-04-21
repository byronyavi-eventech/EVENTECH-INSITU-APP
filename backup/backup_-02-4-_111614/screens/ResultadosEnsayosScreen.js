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
  TextInput,
  Divider,
  FAB,
  IconButton,
} from 'react-native-paper';
import { DatePickerModal } from 'react-native-paper-dates';
import TopBar from '../src/components/layout/TopBar';
import Sidebar from '../src/components/layout/Sidebar';
import useMainMenu from '../src/hooks/useMainMenu';

const ResultadosEnsayosScreen = ({ navigation, route }) => {
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const { handleMenuNavigation, handleLogout } = useMainMenu(navigation);

  // Estados del formulario
  const [ensayos, setEnsayos] = useState([
    {
      id: 1,
      numeroProbeta: '',
      fechaEnsayo: new Date(),
      edadDias: '',
    }
  ]);

  const [datePickerState, setDatePickerState] = useState({
    open: false,
    selectedIndex: null,
  });

  const toggleSidebar = () => setSidebarVisible(!sidebarVisible);
  const closeSidebar = () => setSidebarVisible(false);

  const handleSidebarNavigation = (screen) => {
    if (screen === 'Login') {
      handleLogout();
    } else {
      handleMenuNavigation(screen);
    }
  };

  const handleInputChange = (index, field, value) => {
    const updatedEnsayos = [...ensayos];
    updatedEnsayos[index] = {
      ...updatedEnsayos[index],
      [field]: value
    };
    setEnsayos(updatedEnsayos);
  };

  const openDatePicker = (index) => {
    setDatePickerState({
      open: true,
      selectedIndex: index,
    });
  };

  const closeDatePicker = () => {
    setDatePickerState({
      open: false,
      selectedIndex: null,
    });
  };

  const handleDateConfirm = (params) => {
    if (params.date && datePickerState.selectedIndex !== null) {
      handleInputChange(datePickerState.selectedIndex, 'fechaEnsayo', params.date);
    }
    closeDatePicker();
  };

  const addNewEnsayo = () => {
    const newEnsayo = {
      id: ensayos.length + 1,
      numeroProbeta: '',
      fechaEnsayo: new Date(),
      edadDias: '',
    };
    setEnsayos([...ensayos, newEnsayo]);
  };

  const removeEnsayo = (index) => {
    if (ensayos.length > 1) {
      const updatedEnsayos = ensayos.filter((_, i) => i !== index);
      setEnsayos(updatedEnsayos);
    }
  };

  const saveResultados = () => {
    // Validar campos obligatorios
    const incompleteEnsayos = ensayos.filter(ensayo => 
      !ensayo.numeroProbeta || !ensayo.fechaEnsayo || !ensayo.edadDias
    );
    
    if (incompleteEnsayos.length > 0) {
      alert('Por favor complete todos los campos obligatorios marcados con * en todos los ensayos');
      return;
    }

    // Simular guardado
    alert('Resultados de ensayos guardados correctamente');
    console.log('Resultados ensayos:', ensayos);
  };

  const renderEnsayoCard = (ensayo, index) => {
    return (
      <Card key={ensayo.id} style={styles.ensayoCard}>
        <Card.Content>
          <View style={styles.ensayoHeader}>
            <Title style={styles.ensayoTitle}>Ensayo #{ensayo.id}</Title>
            {ensayos.length > 1 && (
              <IconButton
                icon="delete"
                iconColor="#F44336"
                size={20}
                onPress={() => removeEnsayo(index)}
              />
            )}
          </View>
          
          <Divider style={styles.ensayoDivider} />

          <View style={styles.fieldsContainer}>
            {/* Número de probeta */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>* N° de probeta</Text>
              <TextInput
                mode="outlined"
                value={ensayo.numeroProbeta}
                onChangeText={(text) => handleInputChange(index, 'numeroProbeta', text)}
                style={styles.textInput}
                placeholder="Ej: P001, P002, P003..."
                keyboardType="default"
              />
            </View>

            {/* Fecha de ensayo */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>* Fecha de Ensayo</Text>
              <TextInput
                mode="outlined"
                value={ensayo.fechaEnsayo.toLocaleDateString('es-CL')}
                onFocus={() => openDatePicker(index)}
                right={<TextInput.Icon icon="calendar" />}
                style={styles.textInput}
                editable={false}
              />
            </View>

            {/* Edad días */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>* Edad días</Text>
              <TextInput
                mode="outlined"
                value={ensayo.edadDias}
                onChangeText={(text) => handleInputChange(index, 'edadDias', text)}
                style={styles.textInput}
                placeholder="Ej: 7, 14, 28..."
                keyboardType="numeric"
              />
            </View>
          </View>
        </Card.Content>
      </Card>
    );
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
        <Card style={styles.headerCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>RESULTADO DE ENSAYOS</Title>
            <Divider style={styles.divider} />
            
            <Text style={styles.description}>
              Registre los resultados de ensayos para cada probeta. 
              Puede agregar múltiples ensayos según sea necesario.
            </Text>
          </Card.Content>
        </Card>

        {/* Renderizar todos los ensayos */}
        {ensayos.map((ensayo, index) => renderEnsayoCard(ensayo, index))}

        {/* Estadísticas */}
        <Card style={styles.statsCard}>
          <Card.Content>
            <Title style={styles.statsTitle}>Estadísticas</Title>
            <Divider style={styles.statsDivider} />
            
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{ensayos.length}</Text>
                <Text style={styles.statLabel}>Total Ensayos</Text>
              </View>
              
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>
                  {ensayos.filter(e => e.numeroProbeta && e.fechaEnsayo && e.edadDias).length}
                </Text>
                <Text style={styles.statLabel}>Completos</Text>
              </View>
              
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>
                  {ensayos.filter(e => !e.numeroProbeta || !e.fechaEnsayo || !e.edadDias).length}
                </Text>
                <Text style={styles.statLabel}>Pendientes</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Botones de acción */}
        <View style={styles.actionContainer}>
          <Button
            mode="outlined"
            icon="plus"
            onPress={addNewEnsayo}
            style={styles.addButton}
          >
            Agregar Ensayo
          </Button>
          
          <Button
            mode="contained"
            icon="content-save"
            onPress={saveResultados}
            style={styles.saveButton}
          >
            Guardar Resultados
          </Button>
        </View>

        {/* Espacio adicional para scroll */}
        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* FAB para agregar ensayo rápido */}
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={addNewEnsayo}
        label="Nuevo Ensayo"
      />

      {/* Date Picker */}
      <DatePickerModal
        locale="es"
        mode="single"
        visible={datePickerState.open}
        onDismiss={closeDatePicker}
        date={datePickerState.selectedIndex !== null ? ensayos[datePickerState.selectedIndex]?.fechaEnsayo : new Date()}
        onConfirm={handleDateConfirm}
      />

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
  headerCard: {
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
    marginBottom: 16,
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
    textAlign: 'center',
    fontStyle: 'italic',
  },
  ensayoCard: {
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.10,
    shadowRadius: 2,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  ensayoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  ensayoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  ensayoDivider: {
    marginBottom: 16,
    backgroundColor: '#4CAF50',
    opacity: 0.3,
  },
  fieldsContainer: {
    gap: 12,
  },
  fieldContainer: {
    marginVertical: 4,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 6,
  },
  textInput: {
    backgroundColor: '#FFFFFF',
  },
  statsCard: {
    borderRadius: 12,
    backgroundColor: '#E8F5E8',
    elevation: 2,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
    textAlign: 'center',
  },
  statsDivider: {
    marginVertical: 12,
    backgroundColor: '#4CAF50',
    opacity: 0.5,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  statLabel: {
    fontSize: 12,
    color: '#2E7D32',
    textAlign: 'center',
    marginTop: 4,
  },
  actionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: 16,
  },
  addButton: {
    borderColor: '#4CAF50',
    flex: 0.4,
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    flex: 0.4,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#4CAF50',
  },
  bottomSpacer: {
    height: 80,
  },
});

export default ResultadosEnsayosScreen;