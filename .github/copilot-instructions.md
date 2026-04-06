# Proyecto: Gestión de Muestras de Laboratorio

Este es un proyecto **Expo React Native** para la gestión eficiente de toma de muestras de laboratorio.

## Estado del Proyecto

- [x] Verificar creación del archivo copilot-instructions.md
- [x] Clarificar requisitos del proyecto
- [x] Estructurar el proyecto 
- [x] Personalizar para gestión de muestras de laboratorio
- [x] Instalar extensiones requeridas
- [x] Compilar el proyecto
- [x] Crear y ejecutar tareas
- [x] Lanzar el proyecto
- [x] Implementar layout sidebar con navegación moderna

## Información del Proyecto

**Tipo:** Aplicación móvil React Native con Expo  
**Propósito:** Gestión de toma de muestras de laboratorio  
**Estado:** ✅ Proyecto con layout sidebar y área principal limpia, listo para desarrollo

## Características Implementadas

### Funcionalidades Core
- Formulario completo de gestión de muestras
- Información de pacientes, muestras y técnicos
- Generación automática de IDs únicos
- Almacenamiento local con AsyncStorage
- Interface Material Design con React Native Paper
- Validaciones de campos obligatorios
- Condiciones especiales (ayuno, urgente, temperatura)
- **Interfaz Ejecutar OT** - Sistema de gestión de órdenes de trabajo
- **Detalle de OT** - Visualización completa de información técnica con formulario de datos de muestra
- **Formulario de Muestras** - Campos especializados para datos del cliente y datos de la muestra

### Nuevo Layout y Navegación
- **TopBar moderno:** Header azul con botón de menú hamburguesa y avatar de usuario
- **Sidebar azul:** Panel lateral deslizable con navegación principal
- **Área principal limpia:** Pantalla principal sin contenido, lista para desarrollo futuro
- **Navegación consistente:** Botón de regreso en formularios
- **Diseño responsive:** Layout profesional basado en Material Design

### Estructura de Componentes
```
screens/
├── LoginScreen.js             # Pantalla de autenticación
├── MainMenuScreen.js          # Dashboard principal con botón central
├── SampleFormScreen.js        # Formulario de gestión de muestras
├── ExecuteOTScreen.js         # Interfaz de ejecución de OT
├── OTDetailScreen.js          # Detalle completo de órdenes de trabajo con formulario de datos
src/
├── components/
│   ├── layout/
│   │   ├── TopBar.js          # Barra superior con menú y avatar
│   │   └── Sidebar.js         # Panel lateral de navegación
│   ├── forms/                 # Componentes de formulario
│   ├── common/                # Componentes reutilizables
│   └── menu/                  # Componentes de menú (legacy)
├── hooks/                     # Hooks personalizados
├── services/                  # Servicios de datos
└── utils/                     # Utilidades
```

## Comandos Disponibles

- `npm start`: Iniciar servidor de desarrollo Expo
- `npm run android`: Ejecutar en Android
- `npm run ios`: Ejecutar en iOS  
- `npm run web`: Ejecutar en navegador

## Estado Actual

✅ **Servidor de desarrollo iniciado**: El proyecto está ejecutándose en `exp://192.168.0.7:8083`

### Nuevo Layout Implementado
- **TopBar:** Barra superior azul (#1976D2) con menú hamburguesa y avatar
- **Sidebar:** Panel lateral azul con opciones de navegación y logout
- **Área principal:** Pantalla principal limpia sin contenido específico
- **SampleForm:** Formulario con nueva navegación y botón de regreso

### Para probar la aplicación:
1. Instalar **Expo Go** en tu dispositivo móvil
2. Escanear el código QR mostrado en la terminal
3. ¡La aplicación se abrirá con el nuevo layout sidebar!

### Funcionalidades del Sidebar:
- Dashboard (pantalla principal limpia)
- Interfaz Ejecutar OT (gestión de órdenes de trabajo)
- Gestión de Muestras (navegación al formulario)
- Pacientes, Reportes, Inventario, Configuración (en desarrollo)
- Cerrar Sesión (funcional)

## Navegación
- **Login → MainMenu:** Login con credenciales admin/insitu2026  
- **MainMenu → ExecuteOT:** Desde botón "Interfaz Ejecutar OT" o sidebar
- **ExecuteOT → OTDetail:** Desde botón "detalle" en cada OT
- **MainMenu → SampleForm:** Desde sidebar "Gestión de Muestras"
- **Cualquier pantalla → MainMenu:** Botón de regreso en TopBar

Para desarrollo adicional, consultar [README.md](../README.md) para más detalles.