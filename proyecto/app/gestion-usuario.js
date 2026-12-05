import { useLocalSearchParams } from 'expo-router';
import GestionUsuarioScreen from '../screens/GestionUsuarioScreen';

export default function Ruta() {
  const { userId } = useLocalSearchParams();
  return <GestionUsuarioScreen userId={userId} />;
}
