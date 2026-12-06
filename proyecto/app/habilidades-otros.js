import { useLocalSearchParams } from 'expo-router';
import HabilidadesOtrosScreen from '../screens/HabilidadesOtrosScreen';

export default function Ruta() {
  const { userId } = useLocalSearchParams();
  return <HabilidadesOtrosScreen userId={userId} />;
}
