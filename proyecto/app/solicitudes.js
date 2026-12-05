import { useLocalSearchParams } from 'expo-router';
import SolicitudesScreen from '../screens/SolicitudesScreen';

export default function Ruta() {
  const { modo } = useLocalSearchParams();
  return <SolicitudesScreen modo={modo} />;
}
