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
  Divider,
  Button,
  TextInput,
  Text,
} from 'react-native-paper';

import { DatePickerModal, TimePickerModal } from 'react-native-paper-dates';
import TopBar from '../src/components/layout/TopBar';
import Sidebar from '../src/components/layout/Sidebar';
import useMainMenu from '../src/hooks/useMainMenu';
import { theme } from '../src/theme';
import FormAccordion from '../src/components/common/FormAccordion';
import FormInput from '../src/components/common/FormInput';
import TimeField from '../src/components/common/TimeField';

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

  // Estados para acordeones
  const [accordionStates, setAccordionStates] = useState({
    tipoMuestra: false,
    transporte: false,
    colocacion: false,
    compactacion: false,
    tipoCemento: false,
    tipoProbetas: false,
    compactacionMuestra: false,
    curadoInicial: false,
  });
  // Función para alternar acordeones
  const toggleAccordion = (name) => {
    setAccordionStates(prev => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  // Handler para los cambios de input
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Estados para pickers
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [timePickerOpen, setTimePickerOpen] = useState({
    muestreo: false,
    salidaPlanta: false,
    llegadaInsitu: false,
    salidaInsitu: false,
    inicioVaciado: false,
  });
  const openTimePicker = (field) => setTimePickerOpen(prev => ({ ...prev, [field]: true }));
  const closeTimePicker = (field) => setTimePickerOpen(prev => ({ ...prev, [field]: false }));

  // Sidebar
  const closeSidebar = () => setSidebarVisible(false);
  const handleSidebarNavigation = (route) => {
    handleMenuNavigation(route);
    setSidebarVisible(false);
  };

  return (
    <Surface style={styles.container}>
      <TopBar
        onMenuPress={() => setSidebarVisible(true)}
        onLogout={handleLogout}
        showBackButton={true}
        onBackPress={() => navigation && navigation.goBack ? navigation.goBack() : null}
      />
      <ScrollView style={styles.scrollView}>
        <Card style={styles.detailCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>Datos del Hormigón y Muestra</Title>
            <Divider style={styles.divider} />

            <View style={styles.section}>
              <FormAccordion
                title="Seleccionar tipo de muestra"
                expanded={accordionStates.tipoMuestra}
                onPress={() => toggleAccordion('tipoMuestra')}
                options={["Fabricación", "En Sitio", "Especial/Fuente de Extracción"]}
                value={formData.tipoMuestra}
                onSelect={val => { handleInputChange('tipoMuestra', val); toggleAccordion('tipoMuestra'); }}
                style={{ backgroundColor: '#fff', borderColor: '#222', borderWidth: 1 }}
                titleStyle={{ color: '#111', fontWeight: 'bold' }}
                itemStyle={{ backgroundColor: '#fff', borderBottomColor: '#eee', borderBottomWidth: 1 }}
                itemTitleStyle={{ color: '#111' }}
              />
              <FormInput
                label="Proveedor de hormigón"
                value={formData.proveedorHormigon}
                onChangeText={text => handleInputChange('proveedorHormigon', text)}
              />
              <FormInput
                label="Tipo de hormigón"
                value={formData.tipoHormigon}
                onChangeText={text => handleInputChange('tipoHormigon', text)}
              />
              <FormInput
                label="Elemento hormigonado"
                value={formData.elementoHormigonado}
                onChangeText={text => handleInputChange('elementoHormigonado', text)}
              />
              <FormAccordion
                title="Seleccionar transporte"
                expanded={accordionStates.transporte}
                onPress={() => toggleAccordion('transporte')}
                options={["Camión mixer", "Carretilla"]}
                value={formData.transporte}
                onSelect={val => { handleInputChange('transporte', val); toggleAccordion('transporte'); }}
                style={{ backgroundColor: '#fff', borderColor: '#222', borderWidth: 1 }}
                titleStyle={{ color: '#111', fontWeight: 'bold' }}
                itemStyle={{ backgroundColor: '#fff', borderBottomColor: '#eee', borderBottomWidth: 1 }}
                itemTitleStyle={{ color: '#111' }}
              />
              <FormAccordion
                title="Seleccionar colocación"
                expanded={accordionStates.colocacion}
                onPress={() => toggleAccordion('colocacion')}
                options={["Bomba telescópica", "Carretilla", "Canoa de mixer", "Pala de mano"]}
                value={formData.colocacion}
                onSelect={val => { handleInputChange('colocacion', val); toggleAccordion('colocacion'); }}
                style={{ backgroundColor: '#fff', borderColor: '#222', borderWidth: 1 }}
                titleStyle={{ color: '#111', fontWeight: 'bold' }}
                itemStyle={{ backgroundColor: '#fff', borderBottomColor: '#eee', borderBottomWidth: 1 }}
                itemTitleStyle={{ color: '#111' }}
              />
              <FormAccordion
                title="Seleccionar compactación"
                expanded={accordionStates.compactacion}
                onPress={() => toggleAccordion('compactacion')}
                options={["Vibrado", "Apisonado"]}
                value={formData.compactacion}
                onSelect={val => { handleInputChange('compactacion', val); toggleAccordion('compactacion'); }}
                style={{ backgroundColor: '#fff', borderColor: '#222', borderWidth: 1 }}
                titleStyle={{ color: '#111', fontWeight: 'bold' }}
                itemStyle={{ backgroundColor: '#fff', borderBottomColor: '#eee', borderBottomWidth: 1 }}
                itemTitleStyle={{ color: '#111' }}
              />
              <FormInput
                label="N° de camión"
                value={formData.numeroCamion}
                onChangeText={text => handleInputChange('numeroCamion', text)}
                keyboardType="numeric"
              />
              <FormInput
                label="Patente"
                value={formData.patente}
                onChangeText={text => handleInputChange('patente', text)}
              />
              <FormAccordion
                title="Seleccionar tipo de cemento"
                expanded={accordionStates.tipoCemento}
                onPress={() => toggleAccordion('tipoCemento')}
                options={["Alta resistencia", "Corriente"]}
                value={formData.tipoCemento}
                onSelect={val => { handleInputChange('tipoCemento', val); toggleAccordion('tipoCemento'); }}
                style={{ backgroundColor: '#fff', borderColor: '#222', borderWidth: 1 }}
                titleStyle={{ color: '#111', fontWeight: 'bold' }}
                itemStyle={{ backgroundColor: '#fff', borderBottomColor: '#eee', borderBottomWidth: 1 }}
                itemTitleStyle={{ color: '#111' }}
              />
              <FormInput
                label="Aditivos Empleados"
                value={formData.aditivosEmpleados}
                onChangeText={text => handleInputChange('aditivosEmpleados', text)}
                multiline
                numberOfLines={2}
              />
            </View>

            <View style={styles.section}>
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
              <FormInput
                label="Cantidad de probetas"
                value={formData.cantidadProbetas}
                onChangeText={text => handleInputChange('cantidadProbetas', text)}
                keyboardType="numeric"
              />
              <Button
                mode="contained"
                icon="image"
                onPress={() => alert('Adjuntar foto de probetas...')}
                style={styles.photoButton}
              />
              <FormAccordion
                title="Seleccionar tipo de probetas"
                expanded={accordionStates.tipoProbetas}
                onPress={() => toggleAccordion('tipoProbetas')}
                options={["Cilíndricas 15x30", "Cúbicas 20x30", "Cúbicas 15x15", "Prismática 15x15x63", "Prismática 4x4x16", "Cúbicas 5x5"]}
                value={formData.tipoProbetas}
                onSelect={val => { handleInputChange('tipoProbetas', val); toggleAccordion('tipoProbetas'); }}
                style={{ backgroundColor: '#fff', borderColor: '#222', borderWidth: 1 }}
                titleStyle={{ color: '#111', fontWeight: 'bold' }}
                itemStyle={{ backgroundColor: '#fff', borderBottomColor: '#eee', borderBottomWidth: 1 }}
                itemTitleStyle={{ color: '#111' }}
              />
              <FormInput
                label="Temperatura del hormigón (°C)"
                value={formData.temperaturaHormigon}
                onChangeText={text => handleInputChange('temperaturaHormigon', text)}
                keyboardType="numeric"
              />
              <FormInput
                label="Ambiente (°C)"
                value={formData.ambiente}
                onChangeText={text => handleInputChange('ambiente', text)}
                keyboardType="numeric"
              />
              <FormInput
                label="Guía de despacho"
                value={formData.guiaDespacho}
                onChangeText={text => handleInputChange('guiaDespacho', text)}
              />
              <FormInput
                label="Procedencia de áridos"
                value={formData.procedenciaAridos}
                onChangeText={text => handleInputChange('procedenciaAridos', text)}
              />
              <FormInput
                label="Volumen de la amasada (m³)"
                value={formData.volumenAmasada}
                onChangeText={text => handleInputChange('volumenAmasada', text)}
                keyboardType="numeric"
              />
              <View style={styles.timeContainer}>
                <View style={styles.timeField}>
                  <TimeField
                    label="* Hora de muestreo"
                    value={`${String(formData.horaMuestreo.hours).padStart(2, '0')}:${String(formData.horaMuestreo.minutes).padStart(2, '0')}`}
                    onPress={() => openTimePicker('muestreo')}
                  />
                </View>
                <View style={styles.timeField}>
                  <TimeField
                    label="* Hora salida de planta"
                    value={`${String(formData.horaSalidaPlanta.hours).padStart(2, '0')}:${String(formData.horaSalidaPlanta.minutes).padStart(2, '0')}`}
                    onPress={() => openTimePicker('salidaPlanta')}
                  />
                </View>
              </View>

              <View style={styles.timeContainer}>
                <View style={styles.timeField}>
                  <TimeField
                    label="* Hora llegada insitu"
                    value={`${String(formData.horaLlegadaInsitu.hours).padStart(2, '0')}:${String(formData.horaLlegadaInsitu.minutes).padStart(2, '0')}`}
                    onPress={() => openTimePicker('llegadaInsitu')}
                  />
                </View>
                <View style={styles.timeField}>
                  <TimeField
                    label="* Hora salida de insitu"
                    value={`${String(formData.horaSalidaInsitu.hours).padStart(2, '0')}:${String(formData.horaSalidaInsitu.minutes).padStart(2, '0')}`}
                    onPress={() => openTimePicker('salidaInsitu')}
                  />
                </View>
              </View>

              <View style={styles.timeContainer}>
                <View style={styles.timeField}>
                  <TimeField
                    label="* Hora inicio vaciado"
                    value={`${String(formData.horaInicioVaciado.hours).padStart(2, '0')}:${String(formData.horaInicioVaciado.minutes).padStart(2, '0')}`}
                    onPress={() => openTimePicker('inicioVaciado')}
                  />
                </View>
                <View style={styles.timeField}>
                  <TimeField
                    label="* Hora de muestreo"
                    value={`${String(formData.horaMuestreo.hours).padStart(2, '0')}:${String(formData.horaMuestreo.minutes).padStart(2, '0')}`}
                    onPress={() => openTimePicker('muestreo')}
                  />
                </View>
              </View>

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
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  detailCard: {
    borderRadius: 16,
    backgroundColor: theme.colors.surface,
    elevation: 4,
    marginBottom: 24,
    paddingVertical: 16,
    paddingHorizontal: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 16,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  divider: {
    marginBottom: 18,
    backgroundColor: '#E0E0E0',
    height: 1.5,
  },
  section: {
    marginBottom: 24,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
    elevation: 2,
    shadowColor: '#1976D2',
    shadowOpacity: 0.04,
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
  accordion: {
    backgroundColor: '#F5F8FE', // Fondo suave
    borderRadius: 8,
    marginBottom: 2,
    borderWidth: 1,
    borderColor: '#E3EAFD',
    elevation: 0,
    shadowColor: 'transparent',
    minHeight: 48,
    paddingLeft: 0,
    paddingRight: 0,
  },
  accordionTitle: {
    color: '#1976D2',
    fontWeight: 'bold',
    fontSize: 15,
  },
  accordionItem: {
    backgroundColor: '#E3EAFD', // Fondo más contrastante para items desplegados
    borderBottomWidth: 1,
    borderBottomColor: '#B0C4DE',
  },
  accordionItemTitle: {
    color: '#1A237E', // Texto azul oscuro
    fontWeight: '500',
    fontSize: 15,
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