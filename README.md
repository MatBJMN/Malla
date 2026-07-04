# Malla Smart

App móvil multiplataforma para gestionar materias, prerrequisitos, promedios y evaluaciones.

## Tecnologías
- Expo (React Native)
- Android, iOS, Web
- AsyncStorage para persistencia local
- Navegación con React Navigation

## Estructura
- `App.js`: entrada principal con navegación y persistencia de datos
- `src/screens/WelcomeScreen.js`: pantalla de bienvenida
- `src/screens/PlanScreen.js`: gestión de materias y prerrequisitos
- `src/screens/CalendarScreen.js`: calendario de evaluaciones
- `src/screens/SettingsScreen.js`: ajustes de tema y reinicio
- `android/`: proyecto nativo Android generado por Expo prebuild

## Cómo ejecutar
1. Instala dependencias:
   ```bash
   npm install
   ```
2. Ejecuta en desarrollo:
   ```bash
   npm run android
   npm run ios
   npm run web
   ```
3. Para abrir en Android Studio, abre la carpeta `android/`.

## Notas
- El primer inicio muestra la pantalla de bienvenida.
- Las materias con prerrequisitos se bloquean hasta que las materias previas estén completadas.
- Al completar una materia, puedes ingresar un promedio opcional.
- El calendario permite registrar fecha, hora y notas para cada evaluación.
