import { useLocalSearchParams } from 'expo-router';
import DarServicioScreen from '../screens/DarServicioScreen';

export default function Ruta() {
  const { serviceId } = useLocalSearchParams();
  return <DarServicioScreen serviceId={serviceId} />;
}
