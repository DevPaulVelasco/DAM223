import { useLocalSearchParams } from 'expo-router';
import ServiciosScreen from '../screens/ServiciosScreen';

export default function Ruta() {
  const { modo, categoria } = useLocalSearchParams();
  return <ServiciosScreen modo={modo} categoria={categoria} />;
}
