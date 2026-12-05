import { useLocalSearchParams } from 'expo-router';
import UsarServicioScreen from '../screens/UsarServicioScreen';

export default function Ruta() {
  const { serviceId } = useLocalSearchParams();
  return <UsarServicioScreen serviceId={serviceId} />;
}
