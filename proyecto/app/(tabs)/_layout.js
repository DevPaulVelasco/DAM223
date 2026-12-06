import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colores } from '../../components';

const icono = (nombre) => ({ color, size }) => <Ionicons name={nombre} size={size} color={color} />;

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colores.boton,
        tabBarInactiveTintColor: '#75839A',
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}
    >
      <Tabs.Screen name="home" options={{ title: 'Inicio', tabBarIcon: icono('home') }} />
      <Tabs.Screen name="explorar" options={{ title: 'Explorar', tabBarIcon: icono('search') }} />
      <Tabs.Screen name="favoritos" options={{ title: 'Favoritos', tabBarIcon: icono('heart') }} />
      <Tabs.Screen name="perfil" options={{ title: 'Perfil', tabBarIcon: icono('person') }} />
      <Tabs.Screen name="menu" options={{ title: 'Menú', tabBarIcon: icono('apps') }} />
    </Tabs>
  );
}
