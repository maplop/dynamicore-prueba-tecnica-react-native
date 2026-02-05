/**
 * Pantalla de mapa que muestra la ubicación actual del usuario.
 * Usa expo-location para permisos y coordenadas, y react-native-maps para el mapa.
 */
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MapScreen() {
  // Estado: ubicación actual, mensaje de error y carga
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Al montar la pantalla: pedir permiso de ubicación y obtener coordenadas
  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setError('Permiso de ubicación denegado');
          setLoading(false);
          return;
        }

        const currentLocation = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        setLocation(currentLocation);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Error al obtener la ubicación'
        );
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Mientras se obtiene la ubicación, mostrar indicador de carga
  if (loading) {
    return (
      <SafeAreaView style={styles.centerContainer} edges={['top']}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Obteniendo tu ubicación...</Text>
      </SafeAreaView>
    );
  }

  // Si el usuario denegó permisos o hubo error, mostrar mensaje
  if (error) {
    return (
      <SafeAreaView style={styles.centerContainer} edges={['top']}>
        <Text style={styles.errorText}>{error}</Text>
      </SafeAreaView>
    );
  }

  if (!location) {
    return null;
  }

  const { latitude, longitude } = location.coords;

  // Mapa centrado en la ubicación actual, con marcador y botón "mi ubicación"
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        showsUserLocation
        showsMyLocationButton>
        <Marker
          coordinate={{ latitude, longitude }}
          title="Tu ubicación"
          description="Estás aquí"
        />
      </MapView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
  },
  errorText: {
    fontSize: 16,
    color: '#c00',
    textAlign: 'center',
  },
});
