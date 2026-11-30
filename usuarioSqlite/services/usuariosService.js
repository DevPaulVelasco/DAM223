import { inicializarDB } from '../database/database';
import * as repo from '../repositories/usuariosRepository';

export async function inicializarBaseDeDatos() {
  try {
    await inicializarDB();
    return { ok: true };
  } catch {
    return { ok: false, mensaje: 'Error al iniciar la base de datos.' };
  }
}

export async function listarUsuarios() {
  try {
    return { ok: true, datos: await repo.obtenerUsuarios() };
  } catch {
    return { ok: false, datos: [], mensaje: 'Error al cargar usuarios.' };
  }
}

export async function crearUsuario(nombre, edad) {
  const n = String(nombre || '').trim();
  const e = Number(String(edad || '').trim());
  if (!n || !e) return { ok: false, mensaje: 'Completa nombre y edad válidos.' };
  return { ok: true, usuario: await repo.crearUsuario(n, e) };
}

export async function actualizarUsuario(id, nombre, edad) {
  const n = String(nombre || '').trim();
  const e = Number(String(edad || '').trim());
  if (!id || !n || !e) return { ok: false, mensaje: 'Completa nombre y edad válidos.' };
  await repo.actualizarUsuario(Number(id), n, e);
  return { ok: true };
}

export async function eliminarUsuario(id) {
  if (!id) return { ok: false, mensaje: 'ID inválido.' };
  await repo.eliminarUsuario(Number(id));
  return { ok: true };
}
