import { useLocalSearchParams } from 'expo-router';
import CategoriaFormScreen from '../screens/CategoriaFormScreen';

export default function Ruta() {
  const { categoryId } = useLocalSearchParams();
  return <CategoriaFormScreen categoryId={categoryId} />;
}
