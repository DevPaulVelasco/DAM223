import { useLocalSearchParams } from 'expo-router';
import HistorialScreen from '../screens/HistorialScreen';

export default function Ruta() {
  const { userId } = useLocalSearchParams();
  return <HistorialScreen userId={userId} />;
}
