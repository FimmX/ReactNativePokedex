# Pokédex — React Native Expo

Aplicación móvil Pokédex desarrollada con **React Native** y **Expo SDK 54**. Consulta Pokémon desde la [PokeAPI](https://pokeapi.co/) y los muestra con una interfaz moderna y gradientes dinámicos según su tipo.

## ✨ Funcionalidades

- **Listado de Pokémon** — Obtiene los primeros 9 Pokémon desde la PokeAPI y los presenta en una vista scrollable con tarjetas.
- **Gradientes por tipo** — Cada tarjeta muestra un fondo degradado cuyo color varía según el tipo del Pokémon (planta, fuego, agua, veneno, bicho, volador).
- **Sprites shiny** — Muestra las imágenes frontal y trasera en versión shiny de cada Pokémon.
- **Navegación por router** — Uso de **Expo Router** con enlace a una pantalla de detalle con presentación `formSheet` (detentes anclados en 30%, 50% y 80%).
- **Badges de tipo** — Etiquetas visuales semitransparentes que indican los tipos de cada Pokémon.
- **Arquitectura moderna** — Proyecto configurado con **TypeScript**, **New Architecture** habilitada y **React Compiler** experimental activado.

## 🛠 Tecnologías

| Tecnología | Versión |
|---|---|
| [React Native](https://reactnative.dev/) | 0.81.5 |
| [Expo](https://expo.dev/) (SDK) | 54 |
| [Expo Router](https://docs.expo.dev/router/introduction/) | 6.x (file-based routing) |
| [TypeScript](https://www.typescriptlang.org/) | 5.9 |
| [expo-linear-gradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient/) | Gradientes en tarjetas |
| [expo-haptics](https://docs.expo.dev/versions/latest/sdk/haptics/) | Retroalimentación háptica |
| [react-native-reanimated](https://docs.swmansion.com/react-native-reanimated/) | Animaciones fluidas |
| [react-native-gesture-handler](https://docs.swmansion.com/react-native-gesture-handler/) | Gestos nativos |
| [PokeAPI](https://pokeapi.co/) | API pública de datos Pokémon |
| [pnpm](https://pnpm.io/) | Gestor de paquetes |

## 📁 Estructura del proyecto

```
pokedex/
├── app/
│   ├── _layout.tsx      — Layout raíz con Stack navigator
│   ├── index.tsx         — Pantalla principal (listado de Pokémon)
│   └── details.tsx       — Pantalla de detalle (formSheet)
├── assets/
│   └── images/           — Iconos, splash, favicon
├── app.json              — Configuración de Expo
├── tsconfig.json         — Configuración de TypeScript
├── eslint.config.js      — ESLint con configuración de Expo
└── package.json          — Dependencias y scripts
```

## 🚀 Cómo ejecutar

```bash
# Instalar dependencias
pnpm install

# Iniciar el servidor de desarrollo
npx expo start
```

Escanear el código QR con **Expo Go** o abrir en un emulador Android / iOS.

## 📱 Scripts disponibles

| Comando | Descripción |
|---|---|
| `pnpm start` | Inicia el servidor de desarrollo |
| `pnpm android` | Abre en Android |
| `pnpm ios` | Abre en iOS |
| `pnpm web` | Abre en navegador web |
| `pnpm lint` | Ejecuta ESLint |
