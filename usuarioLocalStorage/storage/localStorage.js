const KEY_USUARIOS = 'usuarios';

// 1. Guardar el arreglo de usuarios en LocalStorage
export async function guardarUsuarios(usuarios) {
    try {
        const json = JSON.stringify(usuarios);
        localStorage.setItem(KEY_USUARIOS, json);
    } catch (error) {
        console.error('Error al guardar en LocalStorage:', error);
        throw error;
    }
}

// 2. Recuperar el arreglo de usuarios desde LocalStorage
export async function obtenerUsuarios() {
    try {
        const data = localStorage.getItem(KEY_USUARIOS);
        if (data !== null) {
            return JSON.parse(data);
        }
        return [];
    } catch (error) {
        console.error('Error al leer de LocalStorage:', error);
        return [];
    }
}

// 3. Eliminar todos los usuarios guardados en LocalStorage
export async function eliminarAlmacenamiento() {
    try {
        localStorage.removeItem(KEY_USUARIOS);
    } catch (error) {
        console.error('Error al eliminar de LocalStorage:', error);
        throw error;
    }
}