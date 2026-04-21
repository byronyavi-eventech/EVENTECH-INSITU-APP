import { useState } from 'react';

const useFormData = () => {
  const [formData, setFormData] = useState({
    // Información del paciente
    patientId: '',
    patientName: '',
    patientAge: '',
    patientGender: 'M',
    
    // Información de la muestra
    sampleType: 'blood',
    sampleId: '',
    collectionDate: new Date().toISOString().split('T')[0],
    collectionTime: new Date().toTimeString().split(' ')[0].substring(0, 5),
    
    // Información del técnico
    technicianName: '',
    technicianId: '',
    
    // Estado y observaciones
    sampleStatus: 'collected',
    observations: '',
    
    // Condiciones especiales
    fastingRequired: false,
    urgentProcessing: false,
    temperatureControlled: false,
  });

  const handleInputChange = (field, value) => {
    setFormData(prevState => ({
      ...prevState,
      [field]: value
    }));
  };

  const generateSampleId = () => {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.random().toString(36).substring(2, 5).toUpperCase();
    const newId = `LAB${timestamp}${random}`;
    setFormData(prevState => ({
      ...prevState,
      sampleId: newId
    }));
  };

  const clearForm = () => {
    setFormData({
      patientId: '',
      patientName: '',
      patientAge: '',
      patientGender: 'M',
      sampleType: 'blood',
      sampleId: '',
      collectionDate: new Date().toISOString().split('T')[0],
      collectionTime: new Date().toTimeString().split(' ')[0].substring(0, 5),
      technicianName: '',
      technicianId: '',
      sampleStatus: 'collected',
      observations: '',
      fastingRequired: false,
      urgentProcessing: false,
      temperatureControlled: false,
    });
  };

  const validateForm = () => {
    const requiredFields = ['patientName', 'sampleId', 'technicianName'];
    const missingFields = requiredFields.filter(field => !formData[field]);
    
    return {
      isValid: missingFields.length === 0,
      missingFields,
      errorMessage: missingFields.length > 0 
        ? `Por favor complete los campos obligatorios: ${missingFields.map(field => {
            const fieldNames = {
              patientName: 'Nombre del paciente',
              sampleId: 'ID de muestra',
              technicianName: 'Nombre del técnico'
            };
            return fieldNames[field];
          }).join(', ')}.`
        : ''
    };
  };

  return {
    formData,
    handleInputChange,
    generateSampleId,
    clearForm,
    validateForm
  };
};

export default useFormData;