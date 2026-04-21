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
  Menu,
  Divider,
} from 'react-native-paper';
import { DatePickerModal, TimePickerModal } from 'react-native-paper-dates';
import TopBar from '../src/components/layout/TopBar';
import Sidebar from '../src/components/layout/Sidebar';
import useMainMenu from '../src/hooks/useMainMenu';

const HormigonMuestraScreen = ({ navigation, route }) => {
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const { handleMenuNavigation, handleLogout } = useMainMenu(navigation);

  // Estados del formulario
  const [formData, setFormData] = useState({
    tipoMuestra: '',
    proveedorHormigon: '',
    tipoHormigon: '',
    elementoHormigonado: '',
    transporte: '',
    colocacion: '',
    compactacion: '',
    numeroCamion: '',
    patente: '',
    tipoCemento: '',
    aditivosEmpleados: '',
    fechaMuestreo: new Date(),
    cantidadProbetas: '',
    tipoProbetas: '',
    temperaturaHormigon: '',
    ambiente: '',
    guiaDespacho: '',
    procedenciaAridos: '',
    volumenAmasada: '',
    horaMuestreo: { hours: 8, minutes: 0 },
    compactacionMuestra: '',
    asentamientoConoAbrams: '',
    curadoInicial: '',
    curadoInicialOtro: '',
    temperaturaInicioCurado: '',
    horaSalidaPlanta: { hours: 6, minutes: 0 },
    horaLlegadaInsitu: { hours: 8, minutes: 0 },
    horaSalidaInsitu: { hours: 17, minutes: 0 },
    horaInicioVaciado: { hours: 9, minutes: 0 },
  });

  // Estados para menús
  const [menuStates, setMenuStates] = useState({
    tipoMuestra: false,
    transporte: false,
    colocacion: false,
    compactacion: false,
    tipoCemento: false,
    tipoProbetas: false,
    compactacionMuestra: false,
    curadoInicial: false,
  });

  // Estados para pickers
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [timePickerOpen, setTimePickerOpen] = useState({
    muestreo: false,
    salidaPlanta: false,
    llegadaInsitu: false,
    salidaInsitu: false,
    inicioVaciado: false,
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

  const openTimePicker = (timeField) => {
    setTimePickerOpen(prev => ({
      ...prev,
      [timeField]: true
    }));
  };

  const closeTimePicker = (timeField) => {
    setTimePickerOpen(prev => ({
      ...prev,
      [timeField]: false
    }));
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
            <Title style={styles.cardTitle}>DATOS DEL HORMIGÓN Y MUESTRA</Title>
            <Divider style={styles.divider} />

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
                  handleInputChange('tipoMuestra', 'Fabricación');
                  toggleMenu('tipoMuestra');
                }} title="Fabricación" />
                <Menu.Item onPress={() => {
                  handleInputChange('tipoMuestra', 'En Sitio');
                  toggleMenu('tipoMuestra');
                }} title="En Sitio" />
                <Menu.Item onPress={() => {
                  handleInputChange('tipoMuestra', 'Especial/Fuente de Extracción');
                  toggleMenu('tipoMuestra');
                }} title="Especial/Fuente de Extracción" />
              </Menu>
            </View>

            {/* Proveedor del hormigón */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>* Proveedor del hormigón</Text>
              <TextInput
                mode="outlined"
                value={formData.proveedorHormigon}
                onChangeText={(text) => handleInputChange('proveedorHormigon', text)}
                style={styles.textInput}
                theme={{ colors: { text: '#000' } }}
              />
            </View>

            {/* Tipo de hormigón */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>* Tipo de hormigón</Text>
              <TextInput
                mode="outlined"
                value={formData.tipoHormigon}
                onChangeText={(text) => handleInputChange('tipoHormigon', text)}
                style={styles.textInput}
              />
            </View>

            {/* Elemento hormigonado */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>* Elemento hormigonado</Text>
              <TextInput
                mode="outlined"
                value={formData.elementoHormigonado}
                onChangeText={(text) => handleInputChange('elementoHormigonado', text)}
                style={styles.textInput}
              />
            </View>

            {/* Transporte */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>* Transporte</Text>
              <Menu
                visible={menuStates.transporte}
                onDismiss={() => toggleMenu('transporte')}
                anchor={
                  <TextInput
                    mode="outlined"
                    value={formData.transporte}
                    onFocus={() => toggleMenu('transporte')}
                    right={<TextInput.Icon icon="chevron-down" />}
                    style={styles.textInput}
                    editable={false}
                  />
                }
              >
                <Menu.Item onPress={() => {
                  handleInputChange('transporte', 'Camión mixer');
                  toggleMenu('transporte');
                }} title="Camión mixer" />
                <Menu.Item onPress={() => {
                  handleInputChange('transporte', 'Carretilla');
                  toggleMenu('transporte');
                }} title="Carretilla" />
              </Menu>
            </View>

            {/* Colocación */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Colocación</Text>
              <Menu
                visible={menuStates.colocacion}
                onDismiss={() => toggleMenu('colocacion')}
                anchor={
                  <TextInput
                    mode="outlined"
                    value={formData.colocacion}
                    onFocus={() => toggleMenu('colocacion')}
                    right={<TextInput.Icon icon="chevron-down" />}
                    style={styles.textInput}
                    editable={false}
                  />
                }
              >
                <Menu.Item onPress={() => {
                  handleInputChange('colocacion', 'Bomba telescópica');
                  toggleMenu('colocacion');
                }} title="Bomba telescópica" />
                <Menu.Item onPress={() => {
                  handleInputChange('colocacion', 'Carretilla');
                  toggleMenu('colocacion');
                }} title="Carretilla" />
                <Menu.Item onPress={() => {
                  handleInputChange('colocacion', 'Canoa de mixer');
                  toggleMenu('colocacion');
                }} title="Canoa de mixer" />
                <Menu.Item onPress={() => {
                  handleInputChange('colocacion', 'Pala de mano');
                  toggleMenu('colocacion');
                }} title="Pala de mano" />
              </Menu>
            </View>

            {/* Compactación */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Compactación</Text>
              <Menu
                visible={menuStates.compactacion}
                onDismiss={() => toggleMenu('compactacion')}
                anchor={
                  <TextInput
                    mode="outlined"
                    value={formData.compactacion}
                    onFocus={() => toggleMenu('compactacion')}
                    right={<TextInput.Icon icon="chevron-down" />}
                    style={styles.textInput}
                    editable={false}
                  />
                }
              >
                <Menu.Item onPress={() => {
                  handleInputChange('compactacion', 'Vibrado');
                  toggleMenu('compactacion');
                }} title="Vibrado" />
                <Menu.Item onPress={() => {
                  handleInputChange('compactacion', 'Apisonado');
                  toggleMenu('compactacion');
                }} title="Apisonado" />
              </Menu>
            </View>

            {/* N° de camión */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>N° de camión</Text>
              <TextInput
                mode="outlined"
                value={formData.numeroCamion}
                onChangeText={(text) => handleInputChange('numeroCamion', text)}
                style={styles.textInput}
                keyboardType="numeric"
              />
            </View>

            {/* Patente */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Patente</Text>
              <TextInput
                mode="outlined"
                value={formData.patente}
                onChangeText={(text) => handleInputChange('patente', text)}
                style={styles.textInput}
              />
            </View>

            {/* Tipo de cemento */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Tipo de cemento</Text>
              <Menu
                visible={menuStates.tipoCemento}
                onDismiss={() => toggleMenu('tipoCemento')}
                anchor={
                  <TextInput
                    mode="outlined"
                    value={formData.tipoCemento}
                    onFocus={() => toggleMenu('tipoCemento')}
                    right={<TextInput.Icon icon="chevron-down" />}
                    style={styles.textInput}
                    editable={false}
                  />
                }
              >
                <Menu.Item onPress={() => {
                  handleInputChange('tipoCemento', 'Alta resistencia');
                  toggleMenu('tipoCemento');
                }} title="Alta resistencia" />
                <Menu.Item onPress={() => {
                  handleInputChange('tipoCemento', 'Corriente');
                  toggleMenu('tipoCemento');
                }} title="Corriente" />
              </Menu>
            </View>

            {/* Aditivos Empleados */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Aditivos Empleados</Text>
              <TextInput
                mode="outlined"
                value={formData.aditivosEmpleados}
                onChangeText={(text) => handleInputChange('aditivosEmpleados', text)}
                style={styles.textInput}
                multiline
                numberOfLines={2}
              />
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

            {/* Cantidad de probetas */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>* Cantidad de probetas</Text>
              <TextInput
                mode="outlined"
                value={formData.cantidadProbetas}
                onChangeText={(text) => handleInputChange('cantidadProbetas', text)}
                style={styles.textInput}
                keyboardType="numeric"
              />
            </View>

            {/* Adjuntar foto Probetas */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>* Adjuntar foto Probetas</Text>
              <Button
                mode="outlined"
                icon="camera"
                onPress={() => alert('Funcionalidad de cámara en desarrollo')}
                style={styles.photoButton}
              >
                Tomar/Seleccionar Fotos
              </Button>
            </View>

            {/* Tipo de probetas */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Tipo de probetas</Text>
              <Menu
                visible={menuStates.tipoProbetas}
                onDismiss={() => toggleMenu('tipoProbetas')}
                anchor={
                  <TextInput
                    mode="outlined"
                    value={formData.tipoProbetas}
                    onFocus={() => toggleMenu('tipoProbetas')}
                    right={<TextInput.Icon icon="chevron-down" />}
                    style={styles.textInput}
                    editable={false}
                  />
                }
              >
                <Menu.Item title="Cilíndricas 15x30" onPress={() => {
                  handleInputChange('tipoProbetas', 'Cilíndricas 15x30');
                  toggleMenu('tipoProbetas');
                }} />
                <Menu.Item title="Cúbicas 20x30" onPress={() => {
                  handleInputChange('tipoProbetas', 'Cúbicas 20x30');
                  toggleMenu('tipoProbetas');
                }} />
                <Menu.Item title="Cúbicas 15x15" onPress={() => {
                  handleInputChange('tipoProbetas', 'Cúbicas 15x15');
                  toggleMenu('tipoProbetas');
                }} />
                <Menu.Item title="Prismática 15x15x63" onPress={() => {
                  handleInputChange('tipoProbetas', 'Prismática 15x15x63');
                  toggleMenu('tipoProbetas');
                }} />
                <Menu.Item title="Prismática 4x4x16" onPress={() => {
                  handleInputChange('tipoProbetas', 'Prismática 4x4x16');
                  toggleMenu('tipoProbetas');
                }} />
                <Menu.Item title="Cúbicas 5x5" onPress={() => {
                  handleInputChange('tipoProbetas', 'Cúbicas 5x5');
                  toggleMenu('tipoProbetas');
                }} />
              </Menu>
            </View>

            {/* Temperatura del hormigón */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>* Temperatura del hormigón</Text>
              <TextInput
                mode="outlined"
                value={formData.temperaturaHormigon}
                onChangeText={(text) => handleInputChange('temperaturaHormigon', text)}
                style={styles.textInput}
                placeholder="°C"
                keyboardType="numeric"
              />
            </View>

            {/* Ambiente */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>* Ambiente</Text>
              <TextInput
                mode="outlined"
                value={formData.ambiente}
                onChangeText={(text) => handleInputChange('ambiente', text)}
                style={styles.textInput}
                placeholder="°C"
                keyboardType="numeric"
              />
            </View>

            {/* Guía de despacho */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>* Guía de despacho</Text>
              <TextInput
                mode="outlined"
                value={formData.guiaDespacho}
                onChangeText={(text) => handleInputChange('guiaDespacho', text)}
                style={styles.textInput}
              />
            </View>

            {/* Procedencia de áridos */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>* Procedencia de áridos</Text>
              <TextInput
                mode="outlined"
                value={formData.procedenciaAridos}
                onChangeText={(text) => handleInputChange('procedenciaAridos', text)}
                style={styles.textInput}
              />
            </View>

            {/* Volumen de la amasada */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>* Volumen de la amasada</Text>
              <TextInput
                mode="outlined"
                value={formData.volumenAmasada}
                onChangeText={(text) => handleInputChange('volumenAmasada', text)}
                style={styles.textInput}
                placeholder="m³"
                keyboardType="numeric"
              />
            </View>

            {/* Hora de muestreo */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>* Hora de muestreo</Text>
              <TextInput
                mode="outlined"
                value={`${String(formData.horaMuestreo.hours).padStart(2, '0')}:${String(formData.horaMuestreo.minutes).padStart(2, '0')}`}
                onFocus={() => openTimePicker('muestreo')}
                right={<TextInput.Icon icon="clock-outline" />}
                style={styles.textInput}
                editable={false}
              />
            </View>

            {/* Compactación de muestra */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Compactación de muestra</Text>
              <Menu
                visible={menuStates.compactacionMuestra}
                onDismiss={() => toggleMenu('compactacionMuestra')}
                anchor={
                  <TextInput
                    mode="outlined"
                    value={formData.compactacionMuestra}
                    onFocus={() => toggleMenu('compactacionMuestra')}
                    right={<TextInput.Icon icon="chevron-down" />}
                    style={styles.textInput}
                    editable={false}
                  />
                }
              >
                <Menu.Item onPress={() => {
                  handleInputChange('compactacionMuestra', 'Apisonado');
                  toggleMenu('compactacionMuestra');
                }} title="Apisonado" />
                <Menu.Item onPress={() => {
                  handleInputChange('compactacionMuestra', 'Vibrado');
                  toggleMenu('compactacionMuestra');
                }} title="Vibrado" />
              </Menu>
            </View>

            {/* Asentamiento de Cono Abrams */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>* Asentamiento de Cono Abrams</Text>
              <TextInput
                mode="outlined"
                value={formData.asentamientoConoAbrams}
                onChangeText={(text) => handleInputChange('asentamientoConoAbrams', text)}
                style={styles.textInput}
                placeholder="cm"
                keyboardType="numeric"
              />
            </View>

            {/* Adjuntar foto de Cono Abrams */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>* Adjuntar foto de Cono Abrams</Text>
              <Button
                mode="outlined"
                icon="camera"
                onPress={() => alert('Funcionalidad de cámara en desarrollo')}
                style={styles.photoButton}
              >
                Tomar/Seleccionar Fotos
              </Button>
            </View>

            {/* Curado inicial */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>* Curado inicial</Text>
              <Menu
                visible={menuStates.curadoInicial}
                onDismiss={() => toggleMenu('curadoInicial')}
                anchor={
                  <TextInput
                    mode="outlined"
                    value={formData.curadoInicial}
                    onFocus={() => toggleMenu('curadoInicial')}
                    right={<TextInput.Icon icon="chevron-down" />}
                    style={styles.textInput}
                    editable={false}
                  />
                }
              >
                <Menu.Item title="Superficie cubierta con material impermeable" onPress={() => {
                  handleInputChange('curadoInicial', 'Superficie cubierta con material impermeable');
                  toggleMenu('curadoInicial');
                }} />
                <Menu.Item title="Protección de los lados con arena" onPress={() => {
                  handleInputChange('curadoInicial', 'Protección de los lados con arena');
                  toggleMenu('curadoInicial');
                }} />
                <Menu.Item title="Otro" onPress={() => {
                  handleInputChange('curadoInicial', 'Otro');
                  toggleMenu('curadoInicial');
                }} />
              </Menu>
              
              {formData.curadoInicial === 'Otro' && (
                <TextInput
                  mode="outlined"
                  label="Especificar otro método"
                  value={formData.curadoInicialOtro}
                  onChangeText={(text) => handleInputChange('curadoInicialOtro', text)}
                  style={[styles.textInput, { marginTop: 8 }]}
                />
              )}
            </View>

            {/* Temperatura inicio curado */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>* Temperatura inicio curado</Text>
              <TextInput
                mode="outlined"
                value={formData.temperaturaInicioCurado}
                onChangeText={(text) => handleInputChange('temperaturaInicioCurado', text)}
                style={styles.textInput}
                placeholder="°C"
                keyboardType="numeric"
              />
            </View>

            {/* Horarios */}
            <View style={styles.timeContainer}>
              <View style={styles.timeField}>
                <Text style={styles.fieldLabel}>* Hora salida de planta</Text>
                <TextInput
                  mode="outlined"
                  value={`${String(formData.horaSalidaPlanta.hours).padStart(2, '0')}:${String(formData.horaSalidaPlanta.minutes).padStart(2, '0')}`}
                  onFocus={() => openTimePicker('salidaPlanta')}
                  right={<TextInput.Icon icon="clock-outline" />}
                  style={styles.textInput}
                  editable={false}
                />
              </View>
              <View style={styles.timeField}>
                <Text style={styles.fieldLabel}>* Hora llegada insitu</Text>
                <TextInput
                  mode="outlined"
                  value={`${String(formData.horaLlegadaInsitu.hours).padStart(2, '0')}:${String(formData.horaLlegadaInsitu.minutes).padStart(2, '0')}`}
                  onFocus={() => openTimePicker('llegadaInsitu')}
                  right={<TextInput.Icon icon="clock-outline" />}
                  style={styles.textInput}
                  editable={false}
                />
              </View>
            </View>

            <View style={styles.timeContainer}>
              <View style={styles.timeField}>
                <Text style={styles.fieldLabel}>* Hora salida de insitu</Text>
                <TextInput
                  mode="outlined"
                  value={`${String(formData.horaSalidaInsitu.hours).padStart(2, '0')}:${String(formData.horaSalidaInsitu.minutes).padStart(2, '0')}`}
                  onFocus={() => openTimePicker('salidaInsitu')}
                  right={<TextInput.Icon icon="clock-outline" />}
                  style={styles.textInput}
                  editable={false}
                />
              </View>
              <View style={styles.timeField}>
                <Text style={styles.fieldLabel}>* Hora inicio vaciado</Text>
                <TextInput
                  mode="outlined"
                  value={`${String(formData.horaInicioVaciado.hours).padStart(2, '0')}:${String(formData.horaInicioVaciado.minutes).padStart(2, '0')}`}
                  onFocus={() => openTimePicker('inicioVaciado')}
                  right={<TextInput.Icon icon="clock-outline" />}
                  style={styles.textInput}
                  editable={false}
                />
              </View>
            </View>

            {/* Botones de acción */}
            <View style={styles.actionContainer}>
              <Button
                mode="contained"
                icon="content-save"
                onPress={() => alert('Guardando datos del hormigón y muestra...')}
                style={styles.saveButton}
              >
                Guardar Datos
              </Button>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>

      {/* Date Picker */}
      <DatePickerModal
        locale="es"
        mode="single"
        visible={datePickerOpen}
        onDismiss={() => setDatePickerOpen(false)}
        date={formData.fechaMuestreo}
        onConfirm={(params) => {
          setDatePickerOpen(false);
          if (params.date) {
            handleInputChange('fechaMuestreo', params.date);
          }
        }}
      />

      {/* Time Pickers */}
      <TimePickerModal
        visible={timePickerOpen.muestreo}
        onDismiss={() => closeTimePicker('muestreo')}
        onConfirm={(params) => {
          closeTimePicker('muestreo');
          handleInputChange('horaMuestreo', { hours: params.hours, minutes: params.minutes });
        }}
        hours={formData.horaMuestreo.hours}
        minutes={formData.horaMuestreo.minutes}
      />

      <TimePickerModal
        visible={timePickerOpen.salidaPlanta}
        onDismiss={() => closeTimePicker('salidaPlanta')}
        onConfirm={(params) => {
          closeTimePicker('salidaPlanta');
          handleInputChange('horaSalidaPlanta', { hours: params.hours, minutes: params.minutes });
        }}
        hours={formData.horaSalidaPlanta.hours}
        minutes={formData.horaSalidaPlanta.minutes}
      />

      <TimePickerModal
        visible={timePickerOpen.llegadaInsitu}
        onDismiss={() => closeTimePicker('llegadaInsitu')}
        onConfirm={(params) => {
          closeTimePicker('llegadaInsitu');
          handleInputChange('horaLlegadaInsitu', { hours: params.hours, minutes: params.minutes });
        }}
        hours={formData.horaLlegadaInsitu.hours}
        minutes={formData.horaLlegadaInsitu.minutes}
      />

      <TimePickerModal
        visible={timePickerOpen.salidaInsitu}
        onDismiss={() => closeTimePicker('salidaInsitu')}
        onConfirm={(params) => {
          closeTimePicker('salidaInsitu');
          handleInputChange('horaSalidaInsitu', { hours: params.hours, minutes: params.minutes });
        }}
        hours={formData.horaSalidaInsitu.hours}
        minutes={formData.horaSalidaInsitu.minutes}
      />

      <TimePickerModal
        visible={timePickerOpen.inicioVaciado}
        onDismiss={() => closeTimePicker('inicioVaciado')}
        onConfirm={(params) => {
          closeTimePicker('inicioVaciado');
          handleInputChange('horaInicioVaciado', { hours: params.hours, minutes: params.minutes });
        }}
        hours={formData.horaInicioVaciado.hours}
        minutes={formData.horaInicioVaciado.minutes}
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
    color: '#000000', // Forzar texto negro en el input
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  timeField: {
    flex: 0.48,
  },
  photoButton: {
    borderColor: '#1976D2',
    marginVertical: 4,
  },
  actionContainer: {
    marginTop: 24,
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 32,
  },
});

export default HormigonMuestraScreen;