import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LocalDataProvider, useAppData } from '../appData';

function Navegacion() {
  const { cargando } = useAppData();
  if (cargando) return null;

  // Cada pantalla ya dibuja su propio encabezado con PantallaBase / PantallaAuth
  return <Stack screenOptions={{ headerShown: false }} />;
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <LocalDataProvider>
        <StatusBar style="dark" />
        <Navegacion />
      </LocalDataProvider>
    </SafeAreaProvider>
  );
}
