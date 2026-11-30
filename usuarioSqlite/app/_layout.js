import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { inicializarBaseDeDatos } from '../services/usuariosService';

export default function RootLayout() {
  const [dbLista, setDbLista] = useState(false);
  const [errorDB, setErrorDB] = useState('');

  useEffect(() => {
    const prepararDB = async () => {
      const resultado = await inicializarBaseDeDatos();
      if (resultado.ok) {
        setDbLista(true);
      } else {
        setErrorDB(resultado.mensaje);
      }
    };

    prepararDB();
  }, []);

  if (errorDB) {
    return (
      <View style={styles.centrado}>
        <Text style={styles.error}>{errorDB}</Text>
      </View>
    );
  }

  if (!dbLista) {
    return (
      <View style={styles.centrado}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.texto}>Iniciando base de datos SQLite...</Text>
      </View>
    );
  }

  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="detalle"
        options={{ title: 'Detalle de usuario' }}
      />

      <Stack.Screen
        name="actualiza"
        options={{ title: 'Cambios del usuario' }}
      />
    </Stack>
  );
}

const styles = StyleSheet.create({
  centrado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
    padding: 20,
  },
  texto: {
    marginTop: 12,
    fontSize: 16,
    color: '#374151',
  },
  error: {
    fontSize: 16,
    color: '#DC2626',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
