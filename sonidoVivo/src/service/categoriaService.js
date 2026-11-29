import { productosApi } from '../services/api';

const RUTA = '/productos/categorias';

export async function listarCategorias(signal) {
    const { data } = await productosApi.get(RUTA, { signal });
    return data;
}

export async function crearCategoria(nombre) {
    const { data } = await productosApi.post(RUTA, {
        nombre: nombre.trim()
    });

    return data;
}

export async function actualizarCategoria(id, nombre) {
    const { data } = await productosApi.put(`${RUTA}/${id}`, {
        nombre: nombre.trim()
    });

    return data;
}

export async function eliminarCategoria(id) {
    await productosApi.delete(`${RUTA}/${id}`);
}