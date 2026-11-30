import * as SQLite from 'expo-sqlite';

let db = null;

export async function obtenerDB() {
  if (!db) {
    db = await SQLite.openDatabaseAsync('usuarios.db');
  }
  return db;
}

export async function inicializarDB() {
  const database = await obtenerDB();
  await database.execAsync(
    'CREATE TABLE IF NOT EXISTS usuarios (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT NOT NULL, edad INTEGER NOT NULL);'
  );
}
