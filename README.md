# 🔥 EL DESMADRE TOTAL 🔥

MVP de aplicación móvil híbrida para iOS y Android - Juego de fiesta con retos, verdades y bebidas.

## 📱 Características

- **Turnos rotativos**: Sistema circular de jugadores
- **20 cartas únicas**: Retos, verdades, bebidas y reglas de la casa
- **Sin repeticiones**: Sistema anti-repetición que garantiza variedad
- **Diseño neón fiestero**: Interfaz oscura con colores llamativos
- **Duración**: 40-60 minutos de juego continuo

## 🚀 Instalación y Ejecución

### Requisitos previos
- Node.js instalado (v16 o superior)
- npm o yarn

### Pasos para ejecutar la app

1. **Las dependencias ya están instaladas**, pero si necesitas reinstalarlas:
   ```bash
   npm install
   ```

2. **Iniciar la aplicación con Expo**:
   ```bash
   npm start
   ```
   o
   ```bash
   npx expo start
   ```

3. **Abrir la app en tu dispositivo**:
   - **iOS**: Escanea el QR con la app de Cámara y abre con Expo Go
   - **Android**: Escanea el QR con la app Expo Go
   - **Web**: Presiona `w` en la terminal

### Instalar Expo Go en tu móvil

- **iOS**: [Descargar Expo Go en App Store](https://apps.apple.com/app/expo-go/id982107779)
- **Android**: [Descargar Expo Go en Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

## 🎮 Cómo Jugar

1. Abre la app y agrega los nombres de los jugadores (mínimo 2)
2. Presiona "¡EMPEZAR EL DESMADRE!"
3. Cada turno, el jugador debe:
   - Completar el reto, responder la verdad o beber según la carta
   - Si se niega, cumple la penalización
4. Presiona "¡DALE PARA QUE ARDA!" para pasar al siguiente turno
5. El juego continúa hasta que decidan terminar

## 📂 Estructura del Proyecto

```
Desmadre/
├── App.js              # Navegación principal
├── HomeScreen.js       # Pantalla de ingreso de jugadores
├── GameScreen.js       # Motor del juego
├── data/
│   └── cards.json      # Base de datos de 20 cartas
├── package.json        # Dependencias
├── app.json            # Configuración de Expo
└── babel.config.js     # Configuración de Babel
```

## 🎨 Categorías de Cartas

- **VERDAD_CANDENTE** (7 cartas) - Verde neón (#00FFCC)
- **RETO_ÉPICO** (7 cartas) - Rosa neón (#FF00AA)
- **BEBIDA_RÁPIDA** (4 cartas) - Blanco (#FFFFFF)
- **REGLA_DE_LA_CASA** (2 cartas) - Amarillo (#FFCC00)

## 🛠️ Stack Tecnológico

- **Framework**: React Native con Expo
- **Lenguaje**: JavaScript (ES6+)
- **Base de datos**: JSON local
- **Estado**: React Hooks (useState, useEffect)
- **Navegación**: Renderizado condicional

## 📝 Notas

- La app funciona 100% offline
- No requiere registro ni conexión a internet
- Las cartas se mezclan automáticamente y no se repiten hasta agotar el mazo
- MVP listo para ser probado en 4 horas o menos

## 🎉 ¡Disfruta el desmadre!

Creado con React Native + Expo para máxima velocidad de desarrollo.
