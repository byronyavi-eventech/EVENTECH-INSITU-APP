export const SAMPLE_TYPES = [
  { value: 'blood', label: 'Sangre' },
  { value: 'urine', label: 'Orina' },
  { value: 'saliva', label: 'Saliva' },
  { value: 'tissue', label: 'Tejido' },
];

export const SAMPLE_STATUS = [
  { value: 'collected', label: 'Recolectada' },
  { value: 'processing', label: 'En Proceso' },
  { value: 'completed', label: 'Completada' },
];

export const GENDER_OPTIONS = [
  { value: 'M', label: 'M' },
  { value: 'F', label: 'F' },
];

export const SPECIAL_CONDITIONS = {
  FASTING_REQUIRED: 'fastingRequired',
  URGENT_PROCESSING: 'urgentProcessing',
  TEMPERATURE_CONTROLLED: 'temperatureControlled',
};