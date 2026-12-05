import { useLocalSearchParams } from 'expo-router';
import CrearReporteScreen from '../screens/CrearReporteScreen';

export default function Ruta() {
  const { serviceId } = useLocalSearchParams();
  return <CrearReporteScreen serviceId={serviceId} />;
}
