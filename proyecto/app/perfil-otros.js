import { useLocalSearchParams } from 'expo-router';
import PerfilOtrosScreen from '../screens/PerfilOtrosScreen';

export default function Ruta() {
  const { userId } = useLocalSearchParams();
  return <PerfilOtrosScreen userId={userId} />;
}
