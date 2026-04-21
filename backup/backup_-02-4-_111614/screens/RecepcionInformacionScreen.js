import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  ScrollView,
  View,
  Dimensions,
  Alert,
} from 'react-native';
import {
  Surface,
  Card,
  Title,
  Text,
  Button,
  TextInput,
  Divider,
  IconButton,
} from 'react-native-paper';
import SignaturePad from '../src/components/common/SignaturePad';
import TopBar from '../src/components/layout/TopBar';
import Sidebar from '../src/components/layout/Sidebar';
import useMainMenu from '../src/hooks/useMainMenu';

const { width } = Dimensions.get('window');

const RecepcionInformacionScreen = ({ navigation, route }) => {
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const { handleMenuNavigation, handleLogout } = useMainMenu(navigation);

  // Referencias para los componentes de firma
  const supervisorRef = useRef();
  const laboratistaRef = useRef();
  const jefeOperacionesRef = useRef();

  // Estados del formulario
  const [formData, setFormData] = useState({
    supervisorNombre: '',
    supervisorFirma: null,
    laboratoristaNombre: '',
    laboratistaFirma: null,
    jefeOperacionesNombre: '',
    jefeOperacionesFirma: null,
  });

  // Estado para controlar qué firma está activa
  const [activeSignature, setActiveSignature] = useState(null);

  const toggleSidebar = () => setSidebarVisible(!sidebarVisible);
  const closeSidebar = () => setSidebarVisible(false);

  const handleSidebarNavigation = (screen) => {
    if (screen === 'Login') {
      handleLogout();
    } else {
      handleMenuNavigation(screen);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Manejar cuando se confirma una firma
  const handleOK = (signature, signatureType) => {
    console.log(`Firma capturada para ${signatureType}:`, signature);
    
    setFormData(prev => ({
      ...prev,
      [`${signatureType}Firma`]: signature
    }));
    
    setActiveSignature(null);
    
    Alert.alert(
      'Firma Capturada', 
      `La firma del ${getSignatureLabel(signatureType)} ha sido guardada correctamente.`,
      [{ text: 'OK' }]
    );
  };

  // Manejar cuando se cancela una firma
  const handleEmpty = (signatureType) => {
    console.log(`Canvas vacío para ${signatureType}`);
    Alert.alert(
      'Firma Vacía', 
      'No se detectó ninguna firma. Por favor dibuje su firma antes de confirmar.',
      [{ text: 'OK' }]
    );
  };

  // Manejar limpiar firma desde el canvas
  const handleCanvasClear = (signatureType) => {
    console.log(`Canvas limpiado para ${signatureType}`);
  };

  // Manejar limpiar firma
  const handleClear = (signatureType) => {
    setFormData(prev => ({
      ...prev,
      [`${signatureType}Firma`]: null
    }));
    
    Alert.alert(
      'Firma Eliminada', 
      `La firma del ${getSignatureLabel(signatureType)} ha sido eliminada.`,
      [{ text: 'OK' }]
    );
  };

  // Obtener etiqueta del tipo de firma
  const getSignatureLabel = (signatureType) => {
    const labels = {
      supervisor: 'Supervisor de la Obra',
      laboratorista: 'Laboratorista Insitu',
      jefeOperaciones: 'Jefe de Operaciones'
    };
    return labels[signatureType] || signatureType;
  };

  // Abrir modal de firma
  const openSignature = (signatureType) => {
    setActiveSignature(signatureType);
  };

  // Cerrar modal de firma
  const closeSignature = () => {
    setActiveSignature(null);
  };

  // Validar y guardar documento
  const saveDocument = () => {
    // Validar nombres obligatorios
    const requiredNames = ['supervisorNombre', 'laboratoristaNombre', 'jefeOperacionesNombre'];
    const missingNames = requiredNames.filter(field => !formData[field]);
    
    if (missingNames.length > 0) {
      Alert.alert(
        'Campos Incompletos',
        'Por favor complete todos los nombres requeridos.',
        [{ text: 'OK' }]
      );
      return;
    }

    // Validar firmas obligatorias
    const requiredSignatures = ['supervisorFirma', 'laboratistaFirma', 'jefeOperacionesFirma'];
    const missingSignatures = requiredSignatures.filter(field => !formData[field]);
    
    if (missingSignatures.length > 0) {
      Alert.alert(
        'Firmas Incompletas',
        'Por favor complete todas las firmas digitales requeridas.',
        [{ text: 'OK' }]
      );
      return;
    }

    // Simular guardado exitoso
    Alert.alert(
      'Documento Completado',
      'El documento ha sido firmado correctamente por todas las partes y ha sido guardado en el sistema.',
      [
        {
          text: 'Generar PDF',
          onPress: () => Alert.alert('Generando PDF...', 'El documento PDF será generado y enviado por correo.')
        },
        { text: 'OK' }
      ]
    );
    
    console.log('Documento completo:', formData);
  };

  // Renderizar fila de firma
  const renderSignatureRow = (signatureType, label, nombre, firma) => {
    return (
      <View style={styles.signatureRow}>
        <View style={styles.nameSection}>
          <Text style={styles.roleLabel}>{label}</Text>
          <TextInput
            mode="outlined"
            label="Nombre completo"
            value={nombre}
            onChangeText={(text) => handleInputChange(`${signatureType}Nombre`, text)}
            style={styles.nameInput}
            placeholder={`Ingrese el nombre del ${label}`}
          />
        </View>
        
        <View style={styles.signatureSection}>
          <Text style={styles.signatureLabel}>Firma Digital</Text>
          
          {firma ? (
            <View style={styles.signaturePreview}>
              <Text style={styles.signatureConfirmed}>✓ Firma confirmada</Text>
              <View style={styles.signatureActions}>
                <Button
                  mode="outlined"
                  icon="eye"
                  onPress={() => Alert.alert('Vista Previa', 'Funcionalidad de vista previa en desarrollo')}
                  style={styles.previewButton}
                  compact
                >
                  Ver
                </Button>
                <Button
                  mode="outlined"
                  icon="delete"
                  onPress={() => handleClear(signatureType)}
                  style={styles.clearButton}
                  compact
                >
                  Limpiar
                </Button>
              </View>
            </View>
          ) : (
            <Button
              mode="contained"
              icon="draw"
              onPress={() => openSignature(signatureType)}
              style={styles.signButton}
            >
              Firmar Aquí
            </Button>
          )}
        </View>
      </View>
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
            <Title style={styles.cardTitle}>RECEPCIÓN DE INFORMACIÓN Y SERVICIO</Title>
            <Divider style={styles.divider} />
            
            <Text style={styles.description}>
              Documento de Firmas Digitales - Validación de Recepción de Servicio
            </Text>
            
            <View style={styles.infoContainer}>
              <Text style={styles.infoText}>
                Este documento requiere la firma digital de las tres partes responsables para validar 
                la recepción de información y autorización del servicio de laboratorio.
              </Text>
            </View>
          </Card.Content>
        </Card>

        {/* Tabla de Firmas */}
        <Card style={styles.signaturesCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Firmas de Autorización</Title>
            <Divider style={styles.sectionDivider} />

            {/* Supervisor de la Obra */}
            {renderSignatureRow(
              'supervisor', 
              'Supervisor de la Obra',
              formData.supervisorNombre,
              formData.supervisorFirma
            )}

            <Divider style={styles.rowDivider} />

            {/* Laboratorista Insitu */}
            {renderSignatureRow(
              'laboratorista', 
              'Laboratorista Insitu',
              formData.laboratoristaNombre,
              formData.laboratistaFirma
            )}

            <Divider style={styles.rowDivider} />

            {/* Jefe de Operaciones */}
            {renderSignatureRow(
              'jefeOperaciones', 
              'Jefe de Operaciones Laboratorio Insitu',
              formData.jefeOperacionesNombre,
              formData.jefeOperacionesFirma
            )}
          </Card.Content>
        </Card>

        {/* Estado del Documento */}
        <Card style={styles.statusCard}>
          <Card.Content>
            <Title style={styles.statusTitle}>Estado del Documento</Title>
            <Divider style={styles.statusDivider} />
            
            <View style={styles.statusContainer}>
              <View style={styles.statusItem}>
                <Text style={styles.statusNumber}>
                  {Object.values(formData).filter(value => value && typeof value === 'string' && value.length > 0).length}
                </Text>
                <Text style={styles.statusLabel}>Nombres Completados</Text>
              </View>
              
              <View style={styles.statusItem}>
                <Text style={styles.statusNumber}>
                  {[formData.supervisorFirma, formData.laboratistaFirma, formData.jefeOperacionesFirma].filter(Boolean).length}
                </Text>
                <Text style={styles.statusLabel}>Firmas Digitales</Text>
              </View>
              
              <View style={styles.statusItem}>
                <Text style={[
                  styles.statusNumber,
                  { color: Object.values(formData).every(Boolean) ? '#4CAF50' : '#FF9800' }
                ]}>
                  {Object.values(formData).every(Boolean) ? '100%' : Math.round((Object.values(formData).filter(Boolean).length / 6) * 100) + '%'}
                </Text>
                <Text style={styles.statusLabel}>Completado</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Botones de Acción */}
        <View style={styles.actionContainer}>
          <Button
            mode="outlined"
            icon="refresh"
            onPress={() => {
              Alert.alert(
                'Limpiar Documento',
                '¿Está seguro que desea limpiar todas las firmas y nombres? Esta acción no se puede deshacer.',
                [
                  { text: 'Cancelar', style: 'cancel' },
                  { 
                    text: 'Limpiar', 
                    style: 'destructive',
                    onPress: () => {
                      setFormData({
                        supervisorNombre: '',
                        supervisorFirma: null,
                        laboratoristaNombre: '',
                        laboratistaFirma: null,
                        jefeOperacionesNombre: '',
                        jefeOperacionesFirma: null,
                      });
                      Alert.alert('Documento Limpiado', 'Todas las firmas y nombres han sido eliminados.');
                    }
                  }
                ]
              );
            }}
            style={styles.clearAllButton}
          >
            Limpiar Todo
          </Button>
          
          <Button
            mode="contained"
            icon="file-document-check"
            onPress={saveDocument}
            style={styles.saveButton}
            disabled={!Object.values(formData).every(Boolean)}
          >
            Finalizar Documento
          </Button>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Modal de Firma */}
      {activeSignature && (
        <View style={styles.signatureModal}>
          <View style={styles.signatureHeader}>
            <Title style={styles.signatureTitle}>
              Firma Digital - {getSignatureLabel(activeSignature)}
            </Title>
            <IconButton
              icon="close"
              onPress={closeSignature}
              iconColor="#FFFFFF"
            />
          </View>
          
          <View style={styles.signatureCanvas}>
            <SignaturePad
              ref={activeSignature === 'supervisor' ? supervisorRef : 
                   activeSignature === 'laboratorista' ? laboratistaRef : jefeOperacionesRef}
              onOK={(signature) => handleOK(signature, activeSignature)}
              onEmpty={() => handleEmpty(activeSignature)}
              onClear={() => handleCanvasClear(activeSignature)}
              style={styles.signaturePadContainer}
            />
          </View>
        </View>
      )}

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
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3.84,
    marginBottom: 16,
  },
  signaturesCard: {
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3.84,
    marginBottom: 16,
  },
  statusCard: {
    borderRadius: 12,
    backgroundColor: '#E8F5E8',
    elevation: 2,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 12,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 8,
    textAlign: 'center',
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
    textAlign: 'center',
  },
  divider: {
    marginBottom: 16,
    backgroundColor: '#E0E0E0',
  },
  sectionDivider: {
    marginBottom: 20,
    backgroundColor: '#1976D2',
    opacity: 0.3,
  },
  statusDivider: {
    marginVertical: 12,
    backgroundColor: '#4CAF50',
    opacity: 0.5,
  },
  rowDivider: {
    marginVertical: 20,
    backgroundColor: '#E0E0E0',
  },
  description: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  infoContainer: {
    backgroundColor: '#E3F2FD',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#1976D2',
  },
  infoText: {
    fontSize: 13,
    color: '#1976D2',
    lineHeight: 18,
  },
  signatureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 8,
  },
  nameSection: {
    flex: 0.5,
    paddingRight: 12,
  },
  signatureSection: {
    flex: 0.5,
    paddingLeft: 12,
  },
  roleLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  signatureLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  nameInput: {
    backgroundColor: '#FFFFFF',
  },
  signaturePreview: {
    padding: 12,
    backgroundColor: '#E8F5E8',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  signatureConfirmed: {
    fontSize: 14,
    color: '#2E7D32',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  signatureActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  previewButton: {
    borderColor: '#1976D2',
    flex: 0.4,
  },
  clearButton: {
    borderColor: '#F44336',
    flex: 0.4,
  },
  signButton: {
    backgroundColor: '#1976D2',
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statusItem: {
    alignItems: 'center',
    flex: 1,
  },
  statusNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  statusLabel: {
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
  clearAllButton: {
    borderColor: '#FF9800',
    flex: 0.4,
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    flex: 0.4,
  },
  signatureModal: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.8)',
    zIndex: 1000,
  },
  signatureHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1976D2',
    padding: 16,
    paddingTop: 48,
  },
  signatureTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  signatureCanvas: {
    flex: 1,
    margin: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  signaturePadContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomSpacer: {
    height: 80,
  },
});

export default RecepcionInformacionScreen;