# Arquitectura del Proyecto - Gestión de Muestras de Laboratorio

## 🏗️ Estructura Optimizada

```
src/
├── components/
│   ├── forms/              # Componentes específicos de formularios
│   │   ├── PatientInfoCard.js
│   │   ├── SampleInfoCard.js  
│   │   ├── TechnicianInfoCard.js
│   │   └── StatusAndConditionsCard.js
│   └── common/             # Componentes reutilizables
│       └── ActionButtons.js
├── hooks/                  # Custom hooks
│   └── useFormData.js
├── services/               # Servicios y APIs
│   └── storageService.js
├── utils/                  # Utilidades
│   └── validators.js
└── constants/              # Constantes
    └── sampleTypes.js
```

## 🎯 Principios de Diseño

### 1. **Separación de Responsabilidades**
- **Components**: Solo UI y presentación
- **Hooks**: Lógica de estado y efectos
- **Services**: Operaciones de datos y API
- **Utils**: Funciones puras y auxiliares

### 2. **Componentes Modulares**
- Cada card del formulario es un componente independiente
- Props claramente definidas (`formData`, `handleInputChange`)
- Estilos encapsulados en cada componente

### 3. **Hooks Personalizados**
- `useFormData`: Maneja todo el estado del formulario
- Lógica de validación centralizada
- Funciones reutilizables (generate, clear, validate)

### 4. **Servicios Centralizados**
- `storageService`: Todas las operaciones AsyncStorage
- Manejo de errores consistente
- API clara y predecible

## 🚀 Ventajas de esta Arquitectura

### ✅ **Mantenibilidad**
- Código organizado y predecible
- Cambios aislados por módulo
- Fácil localización de bugs

### ✅ **Reutilización**
- Componentes modulares reutilizables
- Hooks compartibles entre screens
- Servicios independientes del UI

### ✅ **Testabilidad**
- Funciones puras fáciles de testear
- Mocks simples de servicios
- Componentes aislados

### ✅ **Escalabilidad**
- Fácil agregar nuevos formularios
- Estructura preparada para crecimiento
- Patrones consistentes

## 🎯 Cómo Hacer Cambios Precisos

### **Para agregar un nuevo campo:**
1. **Constantes**: Agregar en `constants/sampleTypes.js`
2. **Hook**: Actualizar estado inicial en `useFormData.js`
3. **Componente**: Modificar el card correspondiente
4. **Validación**: Agregar regla en `utils/validators.js`

### **Para nuevo tipo de muestra:**
1. Solo modificar `SAMPLE_TYPES` en constants
2. El resto se actualiza automáticamente

### **Para nueva funcionalidad de storage:**
1. Agregar método en `storageService.js`
2. Mantener la misma estructura de error handling

## 🔄 Flujo de Datos

```
Component → Hook → Service → AsyncStorage
    ↓         ↓        ↓
  Props ← State ← Response ← Storage
```

## 📝 Guías de Contribución

### **Modificar Componente:**
```javascript
// ✅ Correcto - Props claras
const PatientInfoCard = ({ formData, handleInputChange }) => {
  // Lógica mínima, solo UI
};

// ❌ Incorrecto - Lógica de negocio en componente
const PatientInfoCard = ({ formData, setFormData, saveToStorage }) => {
  // Demasiada responsabilidad
};
```

### **Agregar Validación:**
```javascript
// ✅ Correcto - En utils/validators.js
export const validateNewField = (value) => {
  return value ? [] : ['Campo requerido'];
};

// ❌ Incorrecto - En componente
const Component = () => {
  const validate = () => { /* lógica aquí */ };
};
```

### **Nueva Operación de Storage:**
```javascript
// ✅ Correcto - En storageService.js
async searchSamples(query) {
  try {
    const samples = await this.getAllSamples();
    return samples.filter(/* lógica búsqueda */);
  } catch (error) {
    throw new Error(`Error en búsqueda: ${error.message}`);
  }
}
```

Esta arquitectura hace que cualquier cambio sea **predecible**, **localizado** y **fácil de mantener**.