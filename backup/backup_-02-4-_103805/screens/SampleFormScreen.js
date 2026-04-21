import React, { useState } from 'react';
import { ScrollView, StyleSheet, Alert } from 'react-native';
import { Surface } from 'react-native-paper';

// Componentes de layout
import TopBar from '../src/components/layout/TopBar';
import Sidebar from '../src/components/layout/Sidebar';

// Componentes modulares
import PatientInfoCard from '../src/components/forms/PatientInfoCard';
import SampleInfoCard from '../src/components/forms/SampleInfoCard';
import TechnicianInfoCard from '../src/components/forms/TechnicianInfoCard';
import StatusAndConditionsCard from '../src/components/forms/StatusAndConditionsCard';
import ActionButtons from '../src/components/common/ActionButtons';

// Hooks y servicios
import useFormData from '../src/hooks/useFormData';
import { storageService } from '../src/services/storageService';

const SampleFormScreen = ({ navigation, route }) => {
  const [saving, setSaving] = useState(false);
  const [sidebarVisible, setSidebarVisible] = useState(false);
  
  const { 
    formData, 
    handleInputChange, 
    generateSampleId, 
    clearForm, 
    validateForm 
  } = useFormData();

  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  };

  const closeSidebar = () => {
    setSidebarVisible(false);
  };

  const handleSidebarNavigation = (screen) => {
    if (screen === 'Login') {
      navigation.navigate('Login');
    } else {
      navigation.navigate(screen);
    }
  };

  const handleSaveSample = async () => {
    const validation = validateForm();
    
    if (!validation.isValid) {
      Alert.alert('Error', validation.errorMessage);
      return;
    }

    setSaving(true);
    
    try {
      await storageService.saveSample(formData);
      Alert.alert('Éxito', 'Muestra guardada correctamente', [
        { text: 'OK', onPress: clearForm }
      ]);
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleClearForm = () => {
    Alert.alert(
      'Limpiar Formulario',
      '¿Estás seguro de que quieres limpiar todos los campos?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Limpiar', onPress: clearForm }
      ]
    );
  };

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
      <ScrollView style={styles.scrollView}>
        <PatientInfoCard 
          formData={formData} 
          handleInputChange={handleInputChange}
        />
        
        <SampleInfoCard 
          formData={formData} 
          handleInputChange={handleInputChange}
          generateSampleId={generateSampleId}
        />
        
        <TechnicianInfoCard 
          formData={formData} 
          handleInputChange={handleInputChange}
        />
        
        <StatusAndConditionsCard 
          formData={formData} 
          handleInputChange={handleInputChange}
        />

        <ActionButtons 
          onSave={handleSaveSample}
          onClear={handleClearForm}
          saving={saving}
        />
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
  scrollView: {
    flex: 1,
    padding: 16,
  },
});

export default SampleFormScreen;