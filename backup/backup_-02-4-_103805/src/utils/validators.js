// Utilidades para validación de formularios
export const validatePatient = (patientData) => {
  const errors = [];
  
  if (!patientData.patientName?.trim()) {
    errors.push('El nombre del paciente es obligatorio');
  }
  
  if (patientData.patientAge && (isNaN(patientData.patientAge) || patientData.patientAge < 0)) {
    errors.push('La edad debe ser un número válido');
  }
  
  return errors;
};

export const validateSample = (sampleData) => {
  const errors = [];
  
  if (!sampleData.sampleId?.trim()) {
    errors.push('El ID de muestra es obligatorio');
  }
  
  if (!sampleData.collectionDate) {
    errors.push('La fecha de recolección es obligatoria');
  }
  
  return errors;
};

export const validateTechnician = (technicianData) => {
  const errors = [];
  
  if (!technicianData.technicianName?.trim()) {
    errors.push('El nombre del técnico es obligatorio');
  }
  
  return errors;
};

// Utilidades de formateo
export const formatDateTime = (date = new Date()) => {
  return {
    date: date.toISOString().split('T')[0],
    time: date.toTimeString().split(' ')[0].substring(0, 5)
  };
};

export const generateUniqueId = (prefix = 'LAB') => {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `${prefix}${timestamp}${random}`;
};

// Utilidades de texto
export const capitalizeFirst = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const formatPatientName = (name) => {
  if (!name) return '';
  return name
    .split(' ')
    .map(word => capitalizeFirst(word))
    .join(' ');
};