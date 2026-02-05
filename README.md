# Dynamicore React Native — Prueba técnica

Aplicación móvil multiplataforma (Android, iOS, Web) desarrollada como prueba técnica para **DynamiCore**. Incluye una pantalla de lista (Home) y una pantalla de mapa con ubicación actual.

---

## Contenido

- [Descripción](#descripción)
- [Qué se hizo](#qué-se-hizo)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Ejecución](#ejecución)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Licencia](#licencia)

---

## Descripción

La app está basada en una plantilla **Expo** con **Expo Router** (enrutamiento por archivos). Sobre esa base se implementaron:

1. **Pantalla Home**: lista de elementos que el usuario puede agregar desde un campo de texto, con soporte para tema claro/oscuro y teclado adaptable.
2. **Pantalla Mapa**: muestra un mapa centrado en la ubicación actual del usuario, con solicitud de permisos de ubicación y manejo de errores.

La pestaña "Explore" del template se mantiene en el código pero está oculta en la barra de tabs.

---

## Qué se hizo

### 1. Pantalla Home (`app/(tabs)/index.tsx`)

- **Lista dinámica**: estado local con `useState` para un array de ítems (`id`, `text`).
- **Formulario**: `TextInput` + botón "Agregar"; al agregar se hace trim del texto y se limpia el input.
- **Tema**: uso de `useThemeColor` para fondo, tint, icono y texto, de modo que la pantalla respete modo claro/oscuro.
- **Teclado**: `KeyboardAvoidingView` con `behavior` según plataforma (iOS: `padding`, Android: `height`) para que el teclado no tape el input.
- **Lista vacía**: mensaje cuando no hay elementos; lista con `FlatList` y estilos para ítems y contenedor.

### 2. Pantalla Mapa (`app/(tabs)/map.tsx`)

- **Permisos**: al montar la pantalla se pide permiso de ubicación en primer plano con `expo-location`.
- **Ubicación**: se obtiene la posición actual con `getCurrentPositionAsync` (precisión `Balanced`).
- **Estados**: carga (`loading`), error (permiso denegado o fallo al obtener ubicación) y éxito con coordenadas.
- **UI**: durante la carga se muestra un `ActivityIndicator`; en error, un mensaje; en éxito, un `MapView` centrado en la ubicación con `Marker` y `showsUserLocation` / `showsMyLocationButton`.

### 3. Navegación por tabs (`app/(tabs)/_layout.tsx`)

- **Tabs visibles**: "Home" (ícono casa) y "Mapa" (ícono mapa).
- **Explore**: pantalla existente del template con `href: null` para no mostrarla en la barra.
- **Tema**: color de la tab activa según `useColorScheme` y `Colors` del tema.
- **Iconos**: `IconSymbol` (SF Symbols en iOS) para Home y Mapa; feedback háptico con `HapticTab`.

---

## Tecnologías utilizadas

| Tecnología | Uso |
|------------|-----|
| **React** 19.x | UI y estado |
| **React Native** 0.81.x | Componentes nativos y layout |
| **Expo** ~54 | SDK, build y herramientas (Expo Go, dev client) |
| **Expo Router** ~6 | Enrutamiento basado en archivos (`app/`) |
| **TypeScript** ~5.9 | Tipado estático |
| **expo-location** | Permisos y obtención de ubicación |
| **react-native-maps** | Mapa y marcador de ubicación |
| **react-native-safe-area-context** | SafeAreaView para notch/barra de estado |
| **@react-navigation/native** + **bottom-tabs** | Navegación y tabs |
| **expo-haptics** | Feedback háptico en tabs (HapticTab) |
| **expo-symbols** | Iconos SF Symbols en iOS (IconSymbol) |

---

## Requisitos

- **Node.js** 18+ (recomendado LTS)
- **npm** o **yarn**
- Para **Android**: Android Studio y emulador o dispositivo con USB debugging
- Para **iOS**: Xcode y simulador (solo en macOS)
- Para **Expo Go**: app [Expo Go](https://expo.dev/go) en el dispositivo

---

## Instalación

1. Clonar el repositorio (o descomprimir el código de la prueba).

2. Instalar dependencias:

   ```bash
   npm install
   ```

3. (Opcional) Si usas **Expo Go**, no hace falta instalar nada más. Para builds nativos o módulos que no soporta Expo Go (por ejemplo ciertas configuraciones de `react-native-maps`), necesitarías un [development build](https://docs.expo.dev/develop/development-builds/introduction/).

---

## Ejecución

- Iniciar el servidor de desarrollo:

  ```bash
  npx expo start
  ```

- Luego:
  - **Android**: `npm run android` o pulsar `a` en la terminal.
  - **iOS**: `npm run ios` o pulsar `i` en la terminal (solo macOS).
  - **Web**: `npm run web` o pulsar `w` en la terminal.
  - **Expo Go**: escanear el código QR con la app Expo Go.

---

## Estructura del proyecto

```
app/
  _layout.tsx          # Layout raíz: tema y Stack (tabs + modal)
  (tabs)/
    _layout.tsx        # Tabs: Home, Explore (oculta), Mapa
    index.tsx          # Pantalla Home (lista)
    map.tsx            # Pantalla Mapa (ubicación actual)
    explore.tsx        # Pantalla Explore (template, oculta en tabs)
  modal.tsx            # Modal de ejemplo
components/            # Componentes reutilizables (ThemedText, ThemedView, etc.)
constants/theme.ts     # Colores y fuentes por tema
hooks/                 # useColorScheme, useThemeColor
```

Los archivos principales de la prueba son:

- `app/(tabs)/index.tsx` — lógica y UI de la lista en Home.
- `app/(tabs)/map.tsx` — permisos, ubicación y mapa.
- `app/(tabs)/_layout.tsx` — configuración de las tabs (Home y Mapa visibles).

---

## Licencia

Proyecto de prueba técnica. Uso según criterios de DynamiCore.
