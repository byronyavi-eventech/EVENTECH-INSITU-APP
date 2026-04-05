# Gestión de Muestras de Laboratorio

Una aplicación móvil desarrollada con **Expo React Native** para la gestión eficiente de toma de muestras de laboratorio.

## Características Principales

- **Formulario completo de gestión**: Registro detallado de información de pacientes, muestras y técnicos
- **Generación automática de IDs**: Generación de identificadores únicos para las muestras
- **Múltiples tipos de muestra**: Soporte para sangre, orina, saliva y tejido
- **Almacenamiento local**: Las muestras se guardan localmente usando AsyncStorage
- **Interface intuitiva**: Diseño Material Design con React Native Paper
- **Validaciones**: Verificación de campos obligatorios antes de guardar
- **Condiciones especiales**: Marcadores para ayuno, procesamiento urgente y control de temperatura

## Campos del Formulario

### Información del Paciente
- ID del Paciente
- Nombre del Paciente (obligatorio)
- Edad
- Género (M/F)

### Información de la Muestra
- ID de Muestra (obligatorio, con generación automática)
- Tipo de Muestra (sangre, orina, saliva, tejido)
- Fecha y hora de recolección
- Estado de la muestra (recolectada, en proceso, completada)

### Información del Técnico
- Nombre del Técnico (obligatorio)
- ID del Técnico

### Condiciones Especiales
- Ayuno requerido
- Procesamiento urgente
- Control de temperatura
- Observaciones adicionales

## Instalación y Configuración

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn
- Expo CLI
- Dispositivo móvil con la app Expo Go o emulador

### Pasos de Instalación

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Iniciar el servidor de desarrollo**:
   ```bash
   npm start
   ```

3. **Ejecutar en dispositivo/emulador**:
   - **Android**: `npm run android`
   - **iOS**: `npm run ios`
   - **Web**: `npm run web`

### Scripts Disponibles

- `npm start`: Inicia el servidor de desarrollo de Expo
- `npm run android`: Ejecuta la app en Android
- `npm run ios`: Ejecuta la app en iOS
- `npm run web`: Ejecuta la app en el navegador web

## Tecnologías Utilizadas

- **React Native**: Framework para desarrollo móvil
- **Expo**: Plataforma de desarrollo y herramientas
- **React Native Paper**: Componentes Material Design
- **React Navigation**: Navegación entre pantallas
- **AsyncStorage**: Almacenamiento local persistente
- **React Native Vector Icons**: Iconos para la interfaz

## Estructura del Proyecto

```
├── App.js                    # Componente principal y navegación
├── app.json                  # Configuración de Expo
├── package.json              # Dependencias y scripts
├── babel.config.js           # Configuración de Babel
├── screens/
│   └── SampleFormScreen.js   # Pantalla del formulario principal
├── components/               # Componentes reutilizables (futuro)
├── assets/                   # Recursos (imágenes, iconos)
└── .github/
    └── copilot-instructions.md # Instrucciones para desarrollo
```

## Funcionalidades

### Gestión de Muestras
- Formulario completo con validaciones
- Generación automática de IDs únicos
- Guardado persistente en dispositivo
- Limpieza de formulario después de guardar

### Validaciones
- Nombres de paciente y técnico son obligatorios
- ID de muestra es obligatorio
- Alertas informativas para el usuario

### Almacenamiento
Las muestras se almacenan localmente usando AsyncStorage en el formato:
```json
{
  "id": "timestamp_único",
  "patientName": "nombre_del_paciente",
  "sampleId": "LAB123456ABC",
  "sampleType": "blood",
  "technicianName": "nombre_técnico",
  "createdAt": "2026-04-05T10:30:00.000Z",
  // ... otros campos
}
```

## Próximas Mejoras

- [ ] Lista de muestras guardadas
- [ ] Funcionalidad de búsqueda
- [ ] Exportación de datos
- [ ] Sincronización con servidor
- [ ] Reportes y estadísticas
- [ ] Código de barras/QR para IDs
- [ ] Fotos de muestras
- [ ] Notificaciones programadas

## Contribución

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## Soporte

Para reportar bugs o solicitar nuevas funcionalidades, por favor abre un issue en el repositorio.

---

**Desarrollado con ❤️ usando Expo y React Native**