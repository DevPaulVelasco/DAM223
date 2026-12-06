import { useLocalSearchParams } from 'expo-router';
import CalificarScreen from '../screens/CalificarScreen';

export default function Ruta() {
  const { exchangeId } = useLocalSearchParams();
  return <CalificarScreen exchangeId={exchangeId} />;
}
