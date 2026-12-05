import { useRouter, useSegments } from 'expo-router';
import { rutas } from './rutas';

const rutaDe = (pantalla) => {
  const ruta = rutas[pantalla];
  if (!ruta) throw new Error(`No hay ruta para "${pantalla}". Agregala en rutas.js`);
  return ruta;
};

// Misma API que antes (navegar, reemplazar, regresar...), pero ahora sobre Expo Router.
export const useNavigation = () => {
  const router = useRouter();
  const segments = useSegments();
  const enTabs = segments[0] === '(tabs)';

  const navegar = (pantalla, parametros = {}) =>
    router.push({ pathname: rutaDe(pantalla), params: parametros });

  // "Reemplazar" = volver a esa pantalla si ya esta en la pila, o abrirla si no.
  const reemplazar = (pantalla, parametros = {}) => {
    const destino = { pathname: rutaDe(pantalla), params: parametros };
    if (router.dismissTo) router.dismissTo(destino);
    else router.replace(destino);
  };

  const regresar = () => (router.canGoBack() ? router.back() : router.replace('/home'));
  const irAlInicio = () => router.replace('/home');
  const cerrarSesion = () => router.replace('/login');

  return {
    navegar,
    reemplazar,
    regresar,
    irAlInicio,
    cerrarSesion,
    enTabs,
    puedeRegresar: !enTabs && router.canGoBack(),
  };
};
