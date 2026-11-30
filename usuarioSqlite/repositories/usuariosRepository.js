import { obtenerDB } from '../database/database';

export async function crearUsuario(nombre, edad) {
  const db = await obtenerDB();
  const res = await db.runAsync(
    'INSERT INTO usuarios (nombre, edad) VALUES (?, ?);',
    [nombre, edad]
  );
  return { id: res.lastInsertRowId, nombre, edad };
}

export async function obtenerUsuarios() {
  const db = await obtenerDB();
  return await db.getAllAsync('SELECT * FROM usuarios ORDER BY id DESC;');
}

export async function actualizarUsuario(id, nombre, edad) {
  const db = await obtenerDB();
  return await db.runAsync(
    'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?;',
    [nombre, edad, id]
  );
}

export async function eliminarUsuario(id) {
  const db = await obtenerDB();
  return await db.runAsync('DELETE FROM usuarios WHERE id = ?;', [id]);
}
