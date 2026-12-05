import { useLocalSearchParams } from 'expo-router';
import HabilidadFormScreen from '../screens/HabilidadFormScreen';

export default function Ruta() {
  const { skillId } = useLocalSearchParams();
  return <HabilidadFormScreen skillId={skillId} />;
}
