import {
  guardarUsuarios,
  obtenerUsuarios,
  eliminarAlmacenamiento,
} from '../storage/localStorage';

// Validaciones de nombre y edad
export function validarUsuario(nombre, edad) {
  if (!nombre || nombre.trim().length === 0) {
    return { valido: false, mensaje: 'El nombre es obligatorio.' };
  }

  if (nombre.trim().length < 2) {
    return {
      valido: false,
      mensaje: 'El nombre debe tener al menos 2 caracteres.',
    };
  }

  if (edad === '' || edad === null || edad === undefined) {
    return { valido: false, mensaje: 'La edad es obligatoria.' };
  }

  const edadNumero = Number(edad);
  if (
    Number.isNaN(edadNumero) ||
    !Number.isInteger(edadNumero) ||
    edadNumero <= 0 ||
    edadNumero > 120
  ) {
    return {
      valido: false,
      mensaje: 'La edad debe ser un número entero entre 1 y 120.',
    };
  }

  return { valido: true };
}

// Obtener todos los usuarios
export async function listarUsuarios() {
  return await obtenerUsuarios();
}

// Crear y guardar un nuevo usuario
export async function crearUsuario(nombre, edad) {
  const validacion = validarUsuario(nombre, edad);
  if (!validacion.valido) {
    return { ok: false, mensaje: validacion.mensaje };
  }

  const usuarios = await obtenerUsuarios();
  const nuevoUsuario = {
    id: Date.now().toString(),
    nombre: nombre.trim(),
    edad: Number(edad),
  };

  const listaActualizada = [...usuarios, nuevoUsuario];
  await guardarUsuarios(listaActualizada);

  return { ok: true, usuario: nuevoUsuario };
}

// Actualizar un usuario existente por id
export async function actualizarUsuario(id, nombre, edad) {
  const validacion = validarUsuario(nombre, edad);
  if (!validacion.valido) {
    return { ok: false, mensaje: validacion.mensaje };
  }

  const usuarios = await obtenerUsuarios();
  const listaActualizada = usuarios.map((usuario) =>
    String(usuario.id) === String(id)
      ? { ...usuario, nombre: nombre.trim(), edad: Number(edad) }
      : usuario
  );

  await guardarUsuarios(listaActualizada);
  return { ok: true };
}

// Eliminar un usuario por id
export async function eliminarUsuario(id) {
  const usuarios = await obtenerUsuarios();
  const listaActualizada = usuarios.filter(
    (usuario) => String(usuario.id) !== String(id)
  );

  if (listaActualizada.length === 0) {
    await eliminarAlmacenamiento();
  } else {
    await guardarUsuarios(listaActualizada);
  }

  return { ok: true };
}

// Limpiar todo el almacenamiento de usuarios
export async function limpiarUsuarios() {
  await eliminarAlmacenamiento();
  return { ok: true };
}
