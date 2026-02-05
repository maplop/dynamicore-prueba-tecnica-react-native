/**
 * Pantalla principal (Home): lista de elementos que el usuario puede agregar.
 * Respeta tema claro/oscuro y usa teclado adaptable en iOS/Android.
 */
import { useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';

/** Elemento de la lista: id único y texto mostrado */
type ListItem = {
  id: string;
  text: string;
};

export default function HomeScreen() {
  const [items, setItems] = useState<ListItem[]>([]);
  const [inputText, setInputText] = useState('');

  // Colores del tema actual (claro/oscuro) para inputs, botones y fondo
  const backgroundColor = useThemeColor({}, 'background');
  const tintColor = useThemeColor({}, 'tint');
  const iconColor = useThemeColor({}, 'icon');
  const textColor = useThemeColor({}, 'text');

  /** Añade un elemento si el texto no está vacío y limpia el input */
  const handleAddItem = () => {
    const trimmedText = inputText.trim();
    if (trimmedText) {
      setItems((prev) => [
        ...prev,
        { id: Date.now().toString(), text: trimmedText },
      ]);
      setInputText('');
    }
  };

  /** Renderiza cada ítem de la lista con borde según el tema */
  const renderItem = ({ item }: { item: ListItem }) => (
    <ThemedView
      style={[
        styles.listItem,
        { borderColor: iconColor + '30' },
      ]}>
      <ThemedText>{item.text}</ThemedText>
    </ThemedView>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]} edges={['top']}>
      {/* En iOS usa padding, en Android height para que el teclado no tape el input */}
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}>
        <ThemedView style={styles.header}>
          <ThemedText type="title">Mi Lista</ThemedText>
          <ThemedText type="default" style={styles.subtitle}>
            {items.length} elemento{items.length !== 1 ? 's' : ''}
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.form}>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: iconColor + '15',
                color: textColor,
                borderColor: iconColor + '50',
              },
            ]}
            placeholder="Escribe un nuevo elemento..."
            placeholderTextColor={iconColor + '99'}
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={handleAddItem}
            returnKeyType="done"
          />
          <TouchableOpacity
            style={[styles.button, { backgroundColor: tintColor }]}
            onPress={handleAddItem}
            activeOpacity={0.8}>
            <ThemedText
              lightColor="#fff"
              darkColor="#111"
              style={styles.buttonText}>
              Agregar
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>

        <FlatList
          data={items}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[
            styles.list,
            items.length === 0 && styles.emptyList,
          ]}
          ListEmptyComponent={
            <ThemedText style={styles.emptyText}>
              No hay elementos. ¡Agrega uno arriba!
            </ThemedText>
          }
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  subtitle: {
    marginTop: 4,
    opacity: 0.7,
  },
  form: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 12,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
  },
  button: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  list: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  emptyList: {
    flex: 1,
    justifyContent: 'center',
  },
  emptyText: {
    textAlign: 'center',
    opacity: 0.6,
  },
  listItem: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
  },
});
