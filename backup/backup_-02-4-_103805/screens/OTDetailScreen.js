import React, { useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  View,
  Alert,
} from 'react-native';
import {
  Surface,
  Card,
  Title,
  Text,
  Button,
  Chip,
  Divider,
  TextInput,
  Menu,
  Portal,
  Provider as PaperProvider,
  Modal,
  IconButton,
  List,
} from 'react-native-paper';
import { DatePickerModal, TimePickerModal } from 'react-native-paper-dates';
import TopBar from '../src/components/layout/TopBar';
import Sidebar from '../src/components/layout/Sidebar';
import useMainMenu from '../src/hooks/useMainMenu';

const OTDetailScreen = ({ navigation, route }) => {
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const { handleMenuNavigation, handleLogout } = useMainMenu(navigation);
  
  const { type, title } = route.params || {};

  // Estados para los formularios
  const [formData, setFormData] = useState({
    // Datos de muestra para Suelos y Áridos
    muestreoRealizadoPor: '',
    lugarMuestreo: '',
    lugarMuestreoDetalle: '',
    representatividad: '',
    representatividadDetalle: '',
    fechaMuestreo: new Date(),
    horarioInicio: { hours: 8, minutes: 0 },
    horarioTermino: { hours: 17, minutes: 0 },
    metodoMuestreo: '',
    tipoMuestra: '',
    tipoExtraccion: '',
    procedimientoExtraccion: '',
    extraccionRealizadaPor: 'Laboratorista Juan González', // Autocompletado
  });

  // Estados para los menús desplegables
  const [menuStates, setMenuStates] = useState({
    muestreoRealizadoPor: false,
    lugarMuestreo: false,
    representatividad: false,
    metodoMuestreo: false,
    tipoMuestra: false,
    tipoExtraccion: false,
    procedimientoExtraccion: false,
    // Estados para registro de muestras
    tipoSuelo: false,
    tipoArido: false,
    origenMaterial: false,
    representatividadMuestra: false,
    // Estados adicionales para modales
    representatividadModal: false,
    ensayoSeleccionado: false,
    muestraSeleccionada: false,
  });

  // Estados para DatePickers y TimePickers
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [timePickerOpen, setTimePickerOpen] = useState({ inicio: false, termino: false });
  const [datePickerVisible, setDatePickerVisible] = useState(false);
  const [timePickerVisible, setTimePickerVisible] = useState({ inicio: false, termino: false });

  // Estados para registro de muestras
  const [muestrasRegistradas, setMuestrasRegistradas] = useState([]);
  const [modalRegistroVisible, setModalRegistroVisible] = useState(false);
  const [modalEnsayosVisible, setModalEnsayosVisible] = useState(false);
  const [nuevaMuestra, setNuevaMuestra] = useState({
    id: '',
    tipoSuelo: '',
    tipoArido: '',
    origenMaterial: '',
    origenDetalle: '',
    representatividad: '',
    representatividadMuestra: '',
    representatividadDetalle: '',
    observaciones: '',
  });

  // Estados para asociación de ensayos
  const [ensayosMuestras, setEnsayosMuestras] = useState([]);
  const [muestraSeleccionada, setMuestraSeleccionada] = useState('');
  const [ensayoSeleccionado, setEnsayoSeleccionado] = useState('');

  // Lista de ensayos disponibles para Suelos y Áridos
  const ensayosDisponibles = [
    'Granulometría por tamizado',
    'Densidad in situ',
    'Proctor modificado',
    'Proctor estándar', 
    'CBR (California Bearing Ratio)',
    'Límites de Atterberg',
    'Equivalente arena',
    'Desgaste Los Ángeles',
    'Resistencia al sulfato',
    'Densidad relativa',
  ];

  // Estados para la tabla de ensayos
  const [tableEditable, setTableEditable] = useState(false);
  const [ensayosData, setEnsayosData] = useState([
    {
      id: 1,
      ensayo: 'Resistencia a compresión',
      norma: 'ASTM C39',
      cantidad: '3',
      visitas: '3'
    },
    {
      id: 2,
      ensayo: 'Resistencia a compresión',
      norma: 'ASTM C39',
      cantidad: '4',
      visitas: '2'
    },
    {
      id: 3,
      ensayo: 'Asentamiento de concreto',
      norma: 'ASTM C143',
      cantidad: '3',
      visitas: '3'
    },
    {
      id: 4,
      ensayo: 'Densidad in situ',
      norma: 'ASTM D1556',
      cantidad: '2',
      visitas: '1'
    },
    {
      id: 5,
      ensayo: 'Granulometría de agregados',
      norma: 'ASTM C136',
      cantidad: '4',
      visitas: '2'
    }
  ]);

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

  const handleMuestraChange = (field, value) => {
    setNuevaMuestra(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleMuestraInputChange = (field, value) => {
    setNuevaMuestra(prev => ({
      ...prev,
      [field]: value
    }));
    // Cerrar menú después de selección
    if (menuStates[field]) {
      toggleMenu(field);
    }
  };

  const generarIdMuestra = () => {
    const numero = muestrasRegistradas.length + 1;
    return `M-${numero}`;
  };

  const registrarMuestra = () => {
    // Validar campos obligatorios
    const camposRequeridos = ['tipoSuelo', 'tipoArido', 'origenMaterial'];
    const camposFaltantes = camposRequeridos.filter(campo => !nuevaMuestra[campo]);
    
    if (camposFaltantes.length > 0) {
      Alert.alert('Campos Incompletos', 'Por favor complete todos los campos obligatorios');
      return;
    }

    const muestra = {
      ...nuevaMuestra,
      id: generarIdMuestra()
    };

    setMuestrasRegistradas(prev => [...prev, muestra]);
    setNuevaMuestra({
      id: '',
      tipoSuelo: '',
      tipoArido: '',
      origenMaterial: '',
      origenDetalle: '',
      representatividad: '',
      representatividadMuestra: '',
      representatividadDetalle: '',
      observaciones: '',
    });
    setModalRegistroVisible(false);
    Alert.alert('Éxito', `Muestra ${muestra.id} registrada correctamente`);
  };

  const asociarEnsayo = () => {
    if (!muestraSeleccionada || !ensayoSeleccionado) {
      Alert.alert('Selección Incompleta', 'Por favor seleccione una muestra y un ensayo');
      return;
    }

    const nuevaAsociacion = {
      id: Date.now(),
      muestraId: muestraSeleccionada,
      ensayo: ensayoSeleccionado
    };

    setEnsayosMuestras(prev => [...prev, nuevaAsociacion]);
    setMuestraSeleccionada('');
    setEnsayoSeleccionado('');
    Alert.alert('Éxito', 'Ensayo asociado correctamente a la muestra');
  };

  const removeEnsayo = (id) => {
    setEnsayosData(prev => prev.filter(item => item.id !== id));
  };

  const updateEnsayo = (id, field, value) => {
    setEnsayosData(prev => prev.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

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

  // Datos específicos según el tipo de OT
  const otData = {
    hormigon: {
      codigo: 'OT-HOR-2026-001',
      solicitante: 'Juan Pérez',
      contratista: 'Aurum EIRL',
      proyecto: 'Construcción Edificio Corporativo',
      ubicacion: 'Las Condes, Santiago',
      fechaSolicitud: '2026-04-05',
      fechaEjecucion: '2026-04-08',
      resistencia: '25 MPa',
      volumen: '15.5 m³',
      backgroundColor: '#E3F2FD',
      borderColor: '#1976D2',
      // Datos del cliente
      obra: 'Edificio Corporativo Plaza Norte',
      nombreEmpresa: 'Aurum Construcciones EIRL',
      mandante: 'Inmobiliaria Plaza Norte S.A.',
      ubicacionObra: 'Av. Las Condes 12345, Las Condes, Santiago',
    },
    suelos: {
      codigo: 'OT-SUE-2026-002',
      solicitante: 'Antonio Saez',
      contratista: 'Uno dos SPA',
      proyecto: 'Análisis Geotécnico Industrial',
      ubicacion: 'Pudahuel, Santiago',
      fechaSolicitud: '2026-04-04',
      fechaEjecucion: '2026-04-09',
      tipoAnalisis: 'Granulometría y Límites',
      profundidad: '3.0 metros',
      backgroundColor: '#F3E5F5',
      borderColor: '#7B1FA2',
      // Datos del cliente
      obra: 'Proyecto Vial Ruta 5 Sur',
      nombreEmpresa: 'Constructora Uno dos SPA',
      mandante: 'Ministerio de Obras Públicas',
      ubicacionObra: 'Km 45-50, Ruta 5 Sur, Pudahuel',
    }
  };

  const currentOT = otData[type] || otData.hormigon;

  return (
    <PaperProvider>
      <Portal>
        <Surface style={styles.container}>
      {/* Top Bar */}
      <TopBar 
        onMenuPress={toggleSidebar}
        userName="Admin Usuario" 
        showBackButton={true}
        onBackPress={() => navigation.goBack()}
      />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: currentOT.backgroundColor }]}>
        <Title style={[styles.headerTitle, { color: currentOT.borderColor }]}>
          Detalle OT - {title}
        </Title>
        <Text style={[styles.headerCode, { color: currentOT.borderColor }]}>
          {currentOT.codigo}
        </Text>
        <Chip 
          mode="outlined"
          style={[styles.statusChip, { borderColor: currentOT.borderColor }]}
          textStyle={[styles.statusText, { color: currentOT.borderColor }]}
        >
          Pendiente Ejecución
        </Chip>
      </View>

      {/* Content */}
      <ScrollView style={styles.scrollView}>
        
        {/* Datos del Cliente */}
        <Card style={styles.detailCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>Datos del Cliente</Title>
            <Divider style={styles.divider} />
            
            {/* Obra */}
            <View style={styles.clientDataRow}>
              <Text style={styles.clientLabel}>Obra:</Text>
              <View style={styles.clientValueContainer}>
                <Text style={styles.clientValue}>{currentOT.obra}</Text>
              </View>
            </View>

            {/* Nombre Empresa */}
            <View style={styles.clientDataRow}>
              <Text style={styles.clientLabel}>Nombre Empresa:</Text>
              <View style={styles.clientValueContainer}>
                <Text style={styles.clientValue}>{currentOT.nombreEmpresa}</Text>
              </View>
            </View>

            {/* Mandante */}
            <View style={styles.clientDataRow}>
              <Text style={styles.clientLabel}>Mandante:</Text>
              <View style={styles.clientValueContainer}>
                <Text style={styles.clientValue}>{currentOT.mandante}</Text>
              </View>
            </View>

            {/* Contratista */}
            <View style={styles.clientDataRow}>
              <Text style={styles.clientLabel}>Contratista:</Text>
              <View style={styles.clientValueContainer}>
                <Text style={styles.clientValue}>{currentOT.contratista}</Text>
              </View>
            </View>

            {/* Ubicación de la Obra */}
            <View style={styles.clientDataRow}>
              <Text style={styles.clientLabel}>Ubicación de la Obra:</Text>
              <View style={styles.clientValueContainer}>
                <Text style={styles.clientValue}>{currentOT.ubicacionObra}</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Ensayos y Normas */}
        <Card style={styles.detailCard}>
          <Card.Content>
            <View style={styles.tableHeader}>
              <Title style={styles.cardTitle}>Ensayos y normas</Title>
              <Button
                mode={tableEditable ? "contained" : "outlined"}
                icon={tableEditable ? "content-save" : "pencil"}
                onPress={() => setTableEditable(!tableEditable)}
                style={styles.editButton}
                compact
              >
                {tableEditable ? "Guardar" : "Editar"}
              </Button>
            </View>
            <Divider style={styles.divider} />
            
            {/* Encabezados de la tabla */}
            <View style={[styles.tableRow, { backgroundColor: '#F3F4F6' }]}>
              <Text style={[styles.tableHeaderCell, { flex: 0.5 }]}></Text>
              <Text style={[styles.tableHeaderCell, { flex: 3 }]}>Ensayo</Text>
              <Text style={[styles.tableHeaderCell, { flex: 2 }]}>Norma</Text>
              <Text style={[styles.tableHeaderCell, { flex: 1 }]}>Cantidad</Text>
              <Text style={[styles.tableHeaderCell, { flex: 1 }]}>Visitas</Text>
            </View>
            
            {/* Filas de datos */}
            {ensayosData.map((item) => (
              <View key={item.id} style={styles.tableRow}>
                {/* Botón eliminar */}
                <View style={[styles.tableCell, { flex: 0.5, alignItems: 'center' }]}>
                  {tableEditable && (
                    <Button
                      mode="text"
                      icon="close"
                      onPress={() => removeEnsayo(item.id)}
                      style={styles.removeButton}
                      textColor="#F44336"
                      compact
                    />
                  )}
                  {!tableEditable && (
                    <Text style={styles.removeIcon}>×</Text>
                  )}
                </View>
                
                {/* Ensayo */}
                <View style={[styles.tableCell, { flex: 3 }]}>
                  {tableEditable ? (
                    <TextInput
                      mode="outlined"
                      value={item.ensayo}
                      onChangeText={(text) => updateEnsayo(item.id, 'ensayo', text)}
                      style={styles.tableInput}
                      textColor="#1F2937"
                      theme={{
                        colors: {
                          onSurfaceVariant: '#1F2937',
                          outline: '#9CA3AF',
                        }
                      }}
                      dense
                    />
                  ) : (
                    <Text style={styles.tableCellText}>{item.ensayo}</Text>
                  )}
                </View>
                
                {/* Norma */}
                <View style={[styles.tableCell, { flex: 2 }]}>
                  {tableEditable ? (
                    <TextInput
                      mode="outlined"
                      value={item.norma}
                      onChangeText={(text) => updateEnsayo(item.id, 'norma', text)}
                      style={styles.tableInput}
                      textColor="#1F2937"
                      theme={{
                        colors: {
                          onSurfaceVariant: '#1F2937',
                          outline: '#9CA3AF',
                        }
                      }}
                      dense
                    />
                  ) : (
                    <Text style={styles.tableCellText}>{item.norma}</Text>
                  )}
                </View>
                
                {/* Cantidad */}
                <View style={[styles.tableCell, { flex: 1 }]}>
                  {tableEditable ? (
                    <TextInput
                      mode="outlined"
                      value={item.cantidad}
                      onChangeText={(text) => updateEnsayo(item.id, 'cantidad', text)}
                      style={styles.tableInput}
                      textColor="#1F2937"
                      theme={{
                        colors: {
                          onSurfaceVariant: '#1F2937',
                          outline: '#9CA3AF',
                        }
                      }}
                      keyboardType="numeric"
                      dense
                    />
                  ) : (
                    <Text style={styles.tableCellText}>{item.cantidad}</Text>
                  )}
                </View>
                
                {/* Visitas */}
                <View style={[styles.tableCell, { flex: 1 }]}>
                  {tableEditable ? (
                    <TextInput
                      mode="outlined"
                      value={item.visitas}
                      onChangeText={(text) => updateEnsayo(item.id, 'visitas', text)}
                      style={styles.tableInput}
                      textColor="#1F2937"
                      theme={{
                        colors: {
                          onSurfaceVariant: '#1F2937',
                          outline: '#9CA3AF',
                        }
                      }}
                      keyboardType="numeric"
                      dense
                    />
                  ) : (
                    <Text style={styles.tableCellText}>{item.visitas}</Text>
                  )}
                </View>
              </View>
            ))}
            
            {/* Botón agregar fila (solo en modo editable) */}
            {tableEditable && (
              <Button
                mode="outlined"
                icon="plus"
                onPress={() => {
                  const newId = Math.max(...ensayosData.map(item => item.id)) + 1;
                  setEnsayosData(prev => [...prev, {
                    id: newId,
                    ensayo: '',
                    norma: '',
                    cantidad: '0',
                    visitas: '0'
                  }]);
                }}
                style={styles.addButton}
              >
                Agregar Ensayo
              </Button>
            )}
          </Card.Content>
        </Card>

        {/* Botones de Secciones */}
        <Card style={styles.detailCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>Secciones Adicionales</Title>
            <Divider style={styles.divider} />
            
            <View style={styles.sectionButtonsContainer}>
              <Button
                mode="contained"
                icon="wrench"
                onPress={() => navigation.navigate('EquiposUtilizados')}
                style={[styles.sectionButton, { backgroundColor: '#2E7D32' }]}
                contentStyle={styles.sectionButtonContent}
                labelStyle={styles.sectionButtonLabel}
              >
                Equipos Utilizados
              </Button>
              
              <Button
                mode="contained"
                icon="test-tube"
                onPress={() => navigation.navigate('HormigonMuestra')}
                style={[styles.sectionButton, { backgroundColor: '#1976D2' }]}
                contentStyle={styles.sectionButtonContent}
                labelStyle={styles.sectionButtonLabel}
              >
                DATOS DEL HORMIGÓN Y MUESTRA
              </Button>
              
              <Button
                mode="contained"
                icon="chart-bar"
                onPress={() => navigation.navigate('ResultadosEnsayos')}
                style={[styles.sectionButton, { backgroundColor: '#7B1FA2' }]}
                contentStyle={styles.sectionButtonContent}
                labelStyle={styles.sectionButtonLabel}
              >
                RESULTADO DE ENSAYOS
              </Button>
              
              <Button
                mode="contained"
                icon="clipboard-text"
                onPress={() => navigation.navigate('RecepcionInformacion')}
                style={[styles.sectionButton, { backgroundColor: '#FF5722' }]}
                contentStyle={styles.sectionButtonContent}
                labelStyle={styles.sectionButtonLabel}
              >
                RECEPCIÓN DE INFORMACIÓN Y SERVICIO
              </Button>
            </View>
          </Card.Content>
        </Card>

        {/* Datos de la Muestra - Solo para Suelos y Áridos */}
        {type === 'suelos' && (
          <>
            <Card style={styles.detailCard}>
              <Card.Content>
                <Title style={styles.cardTitle}>Datos de la Muestra - Suelos y Áridos</Title>
                <Divider style={styles.divider} />
                
                {/* Muestreo realizado por */}
                <View style={styles.fieldContainer}>
                  <Text style={styles.fieldLabel}>* Muestreo realizado por</Text>
                  <Menu
                    visible={menuStates.muestreoRealizadoPor}
                    onDismiss={() => toggleMenu('muestreoRealizadoPor')}
                    anchor={
                      <TextInput
                        mode="outlined"
                        value={formData.muestreoRealizadoPor}
                        onFocus={() => toggleMenu('muestreoRealizadoPor')}
                        right={<TextInput.Icon icon="chevron-down" />}
                        style={styles.textInput}
                        editable={false}
                      />
                    }
                  >
                    <Menu.Item onPress={() => {
                      handleInputChange('muestreoRealizadoPor', 'Laboratorio Insitu');
                      toggleMenu('muestreoRealizadoPor');
                    }} title="Laboratorio Insitu" />
                    <Menu.Item onPress={() => {
                      handleInputChange('muestreoRealizadoPor', 'Nombre de la Empresa');
                      toggleMenu('muestreoRealizadoPor');
                    }} title="Nombre de la Empresa" />
                  </Menu>
                </View>

                {/* Lugar de muestreo */}
                <View style={styles.fieldContainer}>
                  <Text style={styles.fieldLabel}>* Lugar de muestreo</Text>
                  <Menu
                    visible={menuStates.lugarMuestreo}
                    onDismiss={() => toggleMenu('lugarMuestreo')}
                    anchor={
                      <TextInput
                        mode="outlined"
                        value={formData.lugarMuestreo}
                        onFocus={() => toggleMenu('lugarMuestreo')}
                        right={<TextInput.Icon icon="chevron-down" />}
                        style={styles.textInput}
                        editable={false}
                      />
                    }
                  >
                    <Menu.Item onPress={() => {
                      handleInputChange('lugarMuestreo', 'Pozo');
                      handleInputChange('lugarMuestreoDetalle', '');
                      toggleMenu('lugarMuestreo');
                    }} title="Pozo" />
                    <Menu.Item onPress={() => {
                      handleInputChange('lugarMuestreo', 'Cantera');
                      handleInputChange('lugarMuestreoDetalle', '');
                      toggleMenu('lugarMuestreo');
                    }} title="Cantera" />
                  </Menu>
                  
                  {(formData.lugarMuestreo === 'Pozo' || formData.lugarMuestreo === 'Cantera') && (
                    <TextInput
                      mode="outlined"
                      label={`Nombre del ${formData.lugarMuestreo.toLowerCase()}`}
                      value={formData.lugarMuestreoDetalle}
                      onChangeText={(text) => handleInputChange('lugarMuestreoDetalle', text)}
                      style={[styles.textInput, { marginTop: 8 }]}
                    />
                  )}
                </View>

                {/* Representatividad */}
                <View style={styles.fieldContainer}>
                  <Text style={styles.fieldLabel}>* Representatividad</Text>
                  <Menu
                    visible={menuStates.representatividad}
                    onDismiss={() => toggleMenu('representatividad')}
                    anchor={
                      <TextInput
                        mode="outlined"
                        value={formData.representatividad}
                        onFocus={() => toggleMenu('representatividad')}
                        right={<TextInput.Icon icon="chevron-down" />}
                        style={styles.textInput}
                        editable={false}
                      />
                    }
                  >
                    <Menu.Item onPress={() => {
                      handleInputChange('representatividad', 'Calzada Tramo');
                      handleInputChange('representatividadDetalle', '');
                      toggleMenu('representatividad');
                    }} title="Calzada Tramo" />
                    <Menu.Item onPress={() => {
                      handleInputChange('representatividad', 'Acopio de Obra');
                      handleInputChange('representatividadDetalle', '');
                      toggleMenu('representatividad');
                    }} title="Acopio de Obra" />
                  </Menu>
                  
                  {formData.representatividad === 'Calzada Tramo' && (
                    <TextInput
                      mode="outlined"
                      label="Especificar en km"
                      value={formData.representatividadDetalle}
                      onChangeText={(text) => handleInputChange('representatividadDetalle', text)}
                      style={[styles.textInput, { marginTop: 8 }]}
                      keyboardType="numeric"
                    />
                  )}
                  
                  {formData.representatividad === 'Acopio de Obra' && (
                    <TextInput
                      mode="outlined"
                      label="Especificar en m3"
                      value={formData.representatividadDetalle}
                      onChangeText={(text) => handleInputChange('representatividadDetalle', text)}
                      style={[styles.textInput, { marginTop: 8 }]}
                      keyboardType="numeric"
                    />
                  )}
                </View>

                {/* Fecha de muestreo */}
                <View style={styles.fieldContainer}>
                  <Text style={styles.fieldLabel}>* Fecha de muestreo</Text>
                  <TextInput
                    mode="outlined"
                    value={formData.fechaMuestreo.toLocaleDateString('es-CL')}
                    onFocus={() => setDatePickerOpen(true)}
                    right={<TextInput.Icon icon="calendar" />}
                    style={styles.textInput}
                    editable={false}
                  />
                </View>

                {/* Horarios */}
                <View style={styles.timeContainer}>
                  <View style={styles.timeField}>
                    <Text style={styles.fieldLabel}>* Horario inicio</Text>
                    <TextInput
                      mode="outlined"
                      value={`${String(formData.horarioInicio.hours).padStart(2, '0')}:${String(formData.horarioInicio.minutes).padStart(2, '0')}`}
                      onFocus={() => setTimePickerOpen(prev => ({ ...prev, inicio: true }))}
                      right={<TextInput.Icon icon="clock-outline" />}
                      style={styles.textInput}
                      editable={false}
                    />
                  </View>
                  <View style={styles.timeField}>
                    <Text style={styles.fieldLabel}>* Horario término</Text>
                    <TextInput
                      mode="outlined"
                      value={`${String(formData.horarioTermino.hours).padStart(2, '0')}:${String(formData.horarioTermino.minutes).padStart(2, '0')}`}
                      onFocus={() => setTimePickerOpen(prev => ({ ...prev, termino: true }))}
                      right={<TextInput.Icon icon="clock-outline" />}
                      style={styles.textInput}
                      editable={false}
                    />
                  </View>
                </View>

                {/* Método de muestreo */}
                <View style={styles.fieldContainer}>
                  <Text style={styles.fieldLabel}>* Método de muestreo</Text>
                  <Menu
                    visible={menuStates.metodoMuestreo}
                    onDismiss={() => toggleMenu('metodoMuestreo')}
                    anchor={
                      <TextInput
                        mode="outlined"
                        value={formData.metodoMuestreo}
                        onFocus={() => toggleMenu('metodoMuestreo')}
                        right={<TextInput.Icon icon="chevron-down" />}
                        style={styles.textInput}
                        editable={false}
                      />
                    }
                  >
                    <Menu.Item onPress={() => {
                      handleInputChange('metodoMuestreo', 'Norma chilena 164');
                      toggleMenu('metodoMuestreo');
                    }} title="Norma chilena 164" />
                    <Menu.Item onPress={() => {
                      handleInputChange('metodoMuestreo', 'Manual de carretera');
                      toggleMenu('metodoMuestreo');
                    }} title="Manual de carretera" />
                  </Menu>
                </View>

                {/* Tipo de muestra */}
                <View style={styles.fieldContainer}>
                  <Text style={styles.fieldLabel}>* Tipo de muestra</Text>
                  <Menu
                    visible={menuStates.tipoMuestra}
                    onDismiss={() => toggleMenu('tipoMuestra')}
                    anchor={
                      <TextInput
                        mode="outlined"
                        value={formData.tipoMuestra}
                        onFocus={() => toggleMenu('tipoMuestra')}
                        right={<TextInput.Icon icon="chevron-down" />}
                        style={styles.textInput}
                        editable={false}
                      />
                    }
                  >
                    <Menu.Item onPress={() => {
                      handleInputChange('tipoMuestra', 'Muestra compuesta');
                      toggleMenu('tipoMuestra');
                    }} title="Muestra compuesta" />
                    <Menu.Item onPress={() => {
                      handleInputChange('tipoMuestra', 'Muestra simple');
                      toggleMenu('tipoMuestra');
                    }} title="Muestra simple" />
                  </Menu>
                </View>

                {/* Tipo de extracción */}
                <View style={styles.fieldContainer}>
                  <Text style={styles.fieldLabel}>* Tipo de extracción</Text>
                  <Menu
                    visible={menuStates.tipoExtraccion}
                    onDismiss={() => toggleMenu('tipoExtraccion')}
                    anchor={
                      <TextInput
                        mode="outlined"
                        value={formData.tipoExtraccion}
                        onFocus={() => toggleMenu('tipoExtraccion')}
                        right={<TextInput.Icon icon="chevron-down" />}
                        style={styles.textInput}
                        editable={false}
                      />
                    }
                  >
                    <Menu.Item onPress={() => {
                      handleInputChange('tipoExtraccion', 'Acopio de obra');
                      toggleMenu('tipoExtraccion');
                    }} title="Acopio de obra" />
                    <Menu.Item onPress={() => {
                      handleInputChange('tipoExtraccion', 'Yacimiento');
                      toggleMenu('tipoExtraccion');
                    }} title="Yacimiento" />
                    <Menu.Item onPress={() => {
                      handleInputChange('tipoExtraccion', 'Acopio Cordón');
                      toggleMenu('tipoExtraccion');
                    }} title="Acopio Cordón" />
                    <Menu.Item onPress={() => {
                      handleInputChange('tipoExtraccion', 'Capa existente');
                      toggleMenu('tipoExtraccion');
                    }} title="Capa existente" />
                    <Menu.Item onPress={() => {
                      handleInputChange('tipoExtraccion', 'Cinta transportadora');
                      toggleMenu('tipoExtraccion');
                    }} title="Cinta transportadora" />
                  </Menu>
                </View>

                {/* Procedimiento de extracción */}
                <View style={styles.fieldContainer}>
                  <Text style={styles.fieldLabel}>* Procedimiento de extracción</Text>
                  <Menu
                    visible={menuStates.procedimientoExtraccion}
                    onDismiss={() => toggleMenu('procedimientoExtraccion')}
                    anchor={
                      <TextInput
                        mode="outlined"
                        value={formData.procedimientoExtraccion}
                        onFocus={() => toggleMenu('procedimientoExtraccion')}
                        right={<TextInput.Icon icon="chevron-down" />}
                        style={styles.textInput}
                        editable={false}
                      />
                    }
                  >
                    <Menu.Item onPress={() => {
                      handleInputChange('procedimientoExtraccion', 'Norma chilena 164');
                      toggleMenu('procedimientoExtraccion');
                    }} title="Norma chilena 164" />
                    <Menu.Item onPress={() => {
                      handleInputChange('procedimientoExtraccion', 'Manual de carretera volumen 8');
                      toggleMenu('procedimientoExtraccion');
                    }} title="Manual de carretera volumen 8" />
                  </Menu>
                </View>

                {/* Extracción realizada por */}
                <View style={styles.fieldContainer}>
                  <Text style={styles.fieldLabel}>Extracción realizada por</Text>
                  <TextInput
                    mode="outlined"
                    value={formData.extraccionRealizadaPor}
                    style={[styles.textInput, styles.readOnlyInput]}
                    editable={false}
                  />
                </View>
              </Card.Content>
            </Card>

            {/* Registro de Muestras */}
            <Card style={styles.detailCard}>
              <Card.Content>
                <Title style={styles.cardTitle}>Registro de Muestras</Title>
                <Divider style={styles.divider} />
                
                <Button
                  mode="contained"
                  icon="plus"
                  onPress={() => setModalRegistroVisible(true)}
                  style={[styles.actionButton, { backgroundColor: '#4CAF50' }]}
                  contentStyle={styles.actionButtonContent}
                >
                  REGISTRAR MUESTRA
                </Button>

                {/* Lista de muestras registradas */}
                {muestrasRegistradas.length > 0 && (
                  <View style={styles.muestrasContainer}>
                    <Text style={styles.muestrasTitle}>Muestras Registradas:</Text>
                    {muestrasRegistradas.map((muestra, index) => (
                      <Card key={index} style={styles.muestraCard}>
                        <Card.Content>
                          <Text style={styles.muestraId}>{muestra.id}</Text>
                          <Text style={styles.muestraDetail}>Tipo Suelo: {muestra.tipoSuelo}</Text>
                          <Text style={styles.muestraDetail}>Tipo Árido: {muestra.tipoArido}</Text>
                          <Text style={styles.muestraDetail}>Origen: {muestra.origenMaterial}</Text>
                        </Card.Content>
                      </Card>
                    ))}
                  </View>
                )}

                <Button
                  mode="contained"
                  icon="test-tube"
                  onPress={() => setModalEnsayosVisible(true)}
                  style={[styles.actionButton, { backgroundColor: '#1976D2', marginTop: 16 }]}
                  contentStyle={styles.actionButtonContent}
                  disabled={muestrasRegistradas.length === 0}
                >
                  DATOS ENSAYOS
                </Button>

                {/* Tabla de asociaciones ensayo-muestra */}
                {ensayosMuestras.length > 0 && (
                  <View style={styles.asociacionesContainer}>
                    <Text style={styles.muestrasTitle}>Ensayos Asociados:</Text>
                    {ensayosMuestras.map((asociacion, index) => (
                      <View key={index} style={styles.asociacionRow}>
                        <Text style={styles.asociacionEnsayo}>{asociacion.ensayo}</Text>
                        <Text style={styles.asociacionFlecha}>→</Text>
                        <Text style={styles.asociacionMuestra}>{asociacion.muestraId}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </Card.Content>
            </Card>
          </>
        )}

        {/* Información General (anterior) */}
        <Card style={styles.detailCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>Información General</Title>
            <Divider style={styles.divider} />
            
            <DetailRow label="Solicitante" value={currentOT.solicitante} />
            <DetailRow label="Proyecto" value={currentOT.proyecto} />
            <DetailRow label="Ubicación" value={currentOT.ubicacion} />
          </Card.Content>
        </Card>

        {/* Fechas */}
        <Card style={styles.detailCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>Programación</Title>
            <Divider style={styles.divider} />
            
            <DetailRow label="Fecha Solicitud" value={currentOT.fechaSolicitud} />
            <DetailRow label="Fecha Ejecución" value={currentOT.fechaEjecucion} />
          </Card.Content>
        </Card>

        {/* Especificaciones Técnicas */}
        <Card style={styles.detailCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>Especificaciones Técnicas</Title>
            <Divider style={styles.divider} />
            
            {type === 'hormigon' ? (
              <>
                <DetailRow label="Resistencia Requerida" value={currentOT.resistencia} />
                <DetailRow label="Volumen Estimado" value={currentOT.volumen} />
              </>
            ) : (
              <>
                <DetailRow label="Tipo de Análisis" value={currentOT.tipoAnalisis} />
                <DetailRow label="Profundidad de Muestreo" value={currentOT.profundidad} />
              </>
            )}
          </Card.Content>
        </Card>

        {/* Acciones */}
        <Card style={styles.detailCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>Acciones</Title>
            <Divider style={styles.divider} />
            
            <Button
              mode="contained"
              icon="content-save"
              onPress={() => alert('Guardando información de la OT...')}
              style={[styles.actionButton, { backgroundColor: '#4CAF50' }]}
              contentStyle={styles.actionButtonContent}
            >
              Guardar Información
            </Button>
            
            <Button
              mode="contained"
              icon="play"
              onPress={() => alert('Iniciando ejecución de OT...')}
              style={[styles.actionButton, { backgroundColor: currentOT.borderColor }]}
              contentStyle={styles.actionButtonContent}
            >
              Iniciar Ejecución
            </Button>
            
            <Button
              mode="outlined"
              icon="calendar"
              onPress={() => alert('Programar nueva fecha...')}
              style={[styles.actionButton, { borderColor: currentOT.borderColor }]}
              contentStyle={styles.actionButtonContent}
              textColor={currentOT.borderColor}
            >
              Reprogramar
            </Button>

            <Button
              mode="text"
              icon="download"
              onPress={() => alert('Descargando documentos...')}
              style={styles.actionButton}
              contentStyle={styles.actionButtonContent}
              textColor={currentOT.borderColor}
            >
              Descargar Documentos
            </Button>
          </Card.Content>
        </Card>

      </ScrollView>

      {/* Sidebar */}
      <Sidebar
        isVisible={sidebarVisible}
        onClose={closeSidebar}
        onNavigate={handleSidebarNavigation}
        currentRoute={route?.name}
      />

      {/* Modal Registro de Muestra */}
      <Modal
        visible={modalRegistroVisible}
        onDismiss={() => setModalRegistroVisible(false)}
        contentContainerStyle={styles.modalContainer}
      >
        <Card style={styles.modalCard}>
          <Card.Content>
            <View style={styles.modalHeader}>
              <Title style={styles.modalTitle}>Registrar Nueva Muestra</Title>
              <IconButton
                icon="close"
                size={24}
                onPress={() => setModalRegistroVisible(false)}
              />
            </View>
            <Divider style={styles.modalDivider} />

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* ID de Muestra */}
              <View style={styles.fieldContainer}>
                <Text style={styles.fieldLabel}>ID de Muestra</Text>
                <TextInput
                  mode="outlined"
                  value={nuevaMuestra.id}
                  style={[styles.textInput, styles.readOnlyInput]}
                  editable={false}
                />
              </View>

              {/* Tipo de Suelo */}
              <View style={styles.fieldContainer}>
                <Text style={styles.fieldLabel}>Tipo de Suelo</Text>
                <Menu
                  visible={menuStates.tipoSuelo}
                  onDismiss={() => toggleMenu('tipoSuelo')}
                  anchor={
                    <TextInput
                      mode="outlined"
                      value={nuevaMuestra.tipoSuelo}
                      onFocus={() => toggleMenu('tipoSuelo')}
                      right={<TextInput.Icon icon="chevron-down" />}
                      style={styles.textInput}
                      editable={false}
                    />
                  }
                >
                  <Menu.Item onPress={() => handleMuestraInputChange('tipoSuelo', 'Arcilla')} title="Arcilla" />
                  <Menu.Item onPress={() => handleMuestraInputChange('tipoSuelo', 'Arena')} title="Arena" />
                  <Menu.Item onPress={() => handleMuestraInputChange('tipoSuelo', 'Limo')} title="Limo" />
                  <Menu.Item onPress={() => handleMuestraInputChange('tipoSuelo', 'Grava')} title="Grava" />
                  <Menu.Item onPress={() => handleMuestraInputChange('tipoSuelo', 'Mezcla')} title="Mezcla" />
                </Menu>
              </View>

              {/* Tipo de Árido */}
              <View style={styles.fieldContainer}>
                <Text style={styles.fieldLabel}>Tipo de Árido</Text>
                <Menu
                  visible={menuStates.tipoArido}
                  onDismiss={() => toggleMenu('tipoArido')}
                  anchor={
                    <TextInput
                      mode="outlined"
                      value={nuevaMuestra.tipoArido}
                      onFocus={() => toggleMenu('tipoArido')}
                      right={<TextInput.Icon icon="chevron-down" />}
                      style={styles.textInput}
                      editable={false}
                    />
                  }
                >
                  <Menu.Item onPress={() => handleMuestraInputChange('tipoArido', 'Grueso')} title="Grueso" />
                  <Menu.Item onPress={() => handleMuestraInputChange('tipoArido', 'Fino')} title="Fino" />
                  <Menu.Item onPress={() => handleMuestraInputChange('tipoArido', 'Mixto')} title="Mixto" />
                  <Menu.Item onPress={() => handleMuestraInputChange('tipoArido', 'N/A')} title="N/A" />
                </Menu>
              </View>

              {/* Origen del Material */}
              <View style={styles.fieldContainer}>
                <Text style={styles.fieldLabel}>Origen del Material</Text>
                <TextInput
                  mode="outlined"
                  value={nuevaMuestra.origenMaterial}
                  onChangeText={(value) => handleMuestraInputChange('origenMaterial', value)}
                  style={styles.textInput}
                  placeholder="Ej: Cantera El Roble, Km 25"
                />
              </View>

              {/* Representatividad */}
              <View style={styles.fieldContainer}>
                <Text style={styles.fieldLabel}>Representatividad</Text>
                <Menu
                  visible={menuStates.representatividadModal}
                  onDismiss={() => toggleMenu('representatividadModal')}
                  anchor={
                    <TextInput
                      mode="outlined"
                      value={nuevaMuestra.representatividad}
                      onFocus={() => toggleMenu('representatividadModal')}
                      right={<TextInput.Icon icon="chevron-down" />}
                      style={styles.textInput}
                      editable={false}
                    />
                  }
                >
                  <Menu.Item onPress={() => handleMuestraInputChange('representatividad', 'Por km')} title="Por km" />
                  <Menu.Item onPress={() => handleMuestraInputChange('representatividad', 'Por m3')} title="Por m3" />
                </Menu>
              </View>

              {/* Observaciones */}
              <View style={styles.fieldContainer}>
                <Text style={styles.fieldLabel}>Observaciones</Text>
                <TextInput
                  mode="outlined"
                  value={nuevaMuestra.observaciones}
                  onChangeText={(value) => handleMuestraInputChange('observaciones', value)}
                  style={styles.textInput}
                  multiline
                  numberOfLines={3}
                  placeholder="Observaciones adicionales..."
                />
              </View>
            </ScrollView>

            <View style={styles.modalButtons}>
              <Button
                mode="outlined"
                onPress={() => setModalRegistroVisible(false)}
                style={[styles.modalButton, styles.cancelButton]}
              >
                Cancelar
              </Button>
              <Button
                mode="contained"
                onPress={registrarMuestra}
                style={[styles.modalButton, styles.confirmButton]}
              >
                Registrar
              </Button>
            </View>
          </Card.Content>
        </Card>
      </Modal>

      {/* Modal Ensayos */}
      <Modal
        visible={modalEnsayosVisible}
        onDismiss={() => setModalEnsayosVisible(false)}
        contentContainerStyle={styles.modalContainer}
      >
        <Card style={styles.modalCard}>
          <Card.Content>
            <View style={styles.modalHeader}>
              <Title style={styles.modalTitle}>Asociar Ensayos a Muestras</Title>
              <IconButton
                icon="close"
                size={24}
                onPress={() => setModalEnsayosVisible(false)}
              />
            </View>
            <Divider style={styles.modalDivider} />

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.ensayosDescription}>
                Seleccione un ensayo y la muestra correspondiente:
              </Text>

              {/* Selección de Ensayo */}
              <View style={styles.fieldContainer}>
                <Text style={styles.fieldLabel}>Tipo de Ensayo</Text>
                <Menu
                  visible={menuStates.ensayoSeleccionado}
                  onDismiss={() => toggleMenu('ensayoSeleccionado')}
                  anchor={
                    <TextInput
                      mode="outlined"
                      value={ensayoSeleccionado}
                      onFocus={() => toggleMenu('ensayoSeleccionado')}
                      right={<TextInput.Icon icon="chevron-down" />}
                      style={styles.textInput}
                      editable={false}
                      placeholder="Seleccionar ensayo..."
                    />
                  }
                >
                  {ensayosDisponibles.map((ensayo, index) => (
                    <Menu.Item
                      key={index}
                      onPress={() => {
                        setEnsayoSeleccionado(ensayo);
                        toggleMenu('ensayoSeleccionado');
                      }}
                      title={ensayo}
                    />
                  ))}
                </Menu>
              </View>

              {/* Selección de Muestra */}
              <View style={styles.fieldContainer}>
                <Text style={styles.fieldLabel}>Muestra</Text>
                <Menu
                  visible={menuStates.muestraSeleccionada}
                  onDismiss={() => toggleMenu('muestraSeleccionada')}
                  anchor={
                    <TextInput
                      mode="outlined"
                      value={muestraSeleccionada}
                      onFocus={() => toggleMenu('muestraSeleccionada')}
                      right={<TextInput.Icon icon="chevron-down" />}
                      style={styles.textInput}
                      editable={false}
                      placeholder="Seleccionar muestra..."
                    />
                  }
                >
                  {muestrasRegistradas.map((muestra, index) => (
                    <Menu.Item
                      key={index}
                      onPress={() => {
                        setMuestraSeleccionada(muestra.id);
                        toggleMenu('muestraSeleccionada');
                      }}
                      title={`${muestra.id} - ${muestra.tipoSuelo}`}
                    />
                  ))}
                </Menu>
              </View>

              {/* Botón para asociar */}
              <Button
                mode="contained"
                onPress={asociarEnsayo}
                style={[styles.actionButton, { backgroundColor: '#4CAF50' }]}
                disabled={!ensayoSeleccionado || !muestraSeleccionada}
              >
                Asociar Ensayo
              </Button>

              {/* Lista de asociaciones actuales */}
              {ensayosMuestras.length > 0 && (
                <View style={styles.asociacionesActuales}>
                  <Text style={styles.asociacionesTitle}>Asociaciones Actuales:</Text>
                  {ensayosMuestras.map((asociacion, index) => (
                    <View key={index} style={styles.asociacionItem}>
                      <Text style={styles.asociacionText}>
                        {asociacion.ensayo} → {asociacion.muestraId}
                      </Text>
                      <IconButton
                        icon="delete"
                        size={20}
                        onPress={() => {
                          const nuevasAsociaciones = ensayosMuestras.filter((_, i) => i !== index);
                          setEnsayosMuestras(nuevasAsociaciones);
                        }}
                      />
                    </View>
                  ))}
                </View>
              )}
            </ScrollView>

            <View style={styles.modalButtons}>
              <Button
                mode="outlined"
                onPress={() => setModalEnsayosVisible(false)}
                style={[styles.modalButton, styles.cancelButton]}
              >
                Cerrar
              </Button>
            </View>
          </Card.Content>
        </Card>
      </Modal>

      {/* Date Picker Modal */}
      <DatePickerModal
        locale="es"
        mode="single"
        visible={datePickerVisible}
        onDismiss={() => setDatePickerVisible(false)}
        date={formData.fechaMuestreo}
        onConfirm={(date) => {
          if (date.date) {
            handleInputChange('fechaMuestreo', date.date);
          }
          setDatePickerVisible(false);
        }}
      />

      {/* Time Picker Modals */}
      <TimePickerModal
        visible={timePickerVisible.inicio}
        onDismiss={() => setTimePickerVisible({ ...timePickerVisible, inicio: false })}
        onConfirm={(time) => {
          handleInputChange('horarioInicio', time);
          setTimePickerVisible({ ...timePickerVisible, inicio: false });
        }}
        hours={formData.horarioInicio.hours}
        minutes={formData.horarioInicio.minutes}
      />

      <TimePickerModal
        visible={timePickerVisible.termino}
        onDismiss={() => setTimePickerVisible({ ...timePickerVisible, termino: false })}
        onConfirm={(time) => {
          handleInputChange('horarioTermino', time);
          setTimePickerVisible({ ...timePickerVisible, termino: false });
        }}
        hours={formData.horarioTermino.hours}
        minutes={formData.horarioTermino.minutes}
      />

        </Surface>
      </Portal>
    </PaperProvider>
  );
};

// Componente para filas de detalle
const DetailRow = ({ label, value }) => (
  <View style={styles.detailRow}>
    <Text style={styles.detailLabel}>{label}:</Text>
    <Text style={styles.detailValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: 'center',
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
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  headerCode: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  statusChip: {
    backgroundColor: 'transparent',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  detailCard: {
    marginBottom: 16,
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
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
    flex: 1,
  },
  detailValue: {
    fontSize: 14,
    color: '#333333',
    flex: 1,
    textAlign: 'right',
  },
  actionButton: {
    marginVertical: 6,
    borderRadius: 8,
  },
  actionButtonContent: {
    height: 48,
  },
  // Nuevos estilos para formul   ario
  fieldContainer: {
    marginVertical: 8,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 4,
  },
  textInput: {
    backgroundColor: '#FFFFFF',
  },
  readOnlyInput: {
    backgroundColor: '#F5F5F5',
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  timeField: {
    flex: 0.48,
  },
  // Estilos para Datos del Cliente
  clientDataRow: {
    marginVertical: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  clientLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555555',
    marginBottom: 6,
  },
  clientValueContainer: {
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#1976D2',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  clientValue: {
    fontSize: 15,
    color: '#333333',
    fontWeight: '500',
    lineHeight: 20,
  },
  // Estilos para la tabla de ensayos
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  editButton: {
    minWidth: 80,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
  },
  tableHeaderCell: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1565C0',
    textAlign: 'center',
    paddingHorizontal: 4,
    backgroundColor: '#F3F4F6',
  },
  tableCell: {
    paddingHorizontal: 4,
    justifyContent: 'center',
  },
  tableCellText: {
    fontSize: 14,
    color: '#1F2937',
    textAlign: 'center',
    fontWeight: '500',
  },
  tableInput: {
    backgroundColor: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
  },
  removeButton: {
    minWidth: 30,
    margin: 0,
  },
  removeIcon: {
    fontSize: 18,
    color: '#EF4444',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  addButton: {
    marginTop: 12,
    borderColor: '#1976D2',
  },
  // Estilos para botones de secciones
  sectionButtonsContainer: {
    gap: 12,
  },
  sectionButton: {
    borderRadius: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3.84,
    marginVertical: 4,
  },
  sectionButtonContent: {
    height: 50,
    paddingHorizontal: 16,
  },
  sectionButtonLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  // Estilos para muestras
  muestrasContainer: {
    marginTop: 16,
  },
  muestrasTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 8,
  },
  muestraCard: {
    marginBottom: 8,
    backgroundColor: '#F8F9FA',
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  muestraId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 4,
  },
  muestraDetail: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 2,
  },
  // Estilos para asociaciones ensayo-muestra
  asociacionesContainer: {
    marginTop: 16,
  },
  asociacionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#F0F4FF',
    borderRadius: 8,
    marginBottom: 4,
  },
  asociacionEnsayo: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#1976D2',
  },
  asociacionFlecha: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#666666',
    marginHorizontal: 8,
  },
  asociacionMuestra: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4CAF50',
  },
  // Estilos para modales
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 500,
    maxHeight: '90%',
    borderRadius: 12,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1976D2',
    flex: 1,
  },
  modalDivider: {
    marginBottom: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    gap: 12,
  },
  modalButton: {
    flex: 1,
  },
  cancelButton: {
    borderColor: '#999999',
  },
  confirmButton: {
    backgroundColor: '#4CAF50',
  },
  ensayosDescription: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 16,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  asociacionesActuales: {
    marginTop: 20,
    padding: 12,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
  },
  asociacionesTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 8,
  },
  asociacionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    marginBottom: 4,
  },
  asociacionText: {
    fontSize: 13,
    color: '#333333',
    flex: 1,
  },
});

export default OTDetailScreen;