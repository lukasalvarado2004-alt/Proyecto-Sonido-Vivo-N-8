import { pedidosApi } from '../services/api';

export async function crearPedido(direccionEnvio, items, modalidad = 'DESPACHO') {
  const detalles = items.map(({ producto, cantidad }) => ({ idProducto: producto.id, cantidad }));
  const { data } = await pedidosApi.post('/pedidos', { direccionEnvio, detalles, modalidad });
  return data;
}
export async function listarMisPedidos(signal) {
  const { data } = await pedidosApi.get('/pedidos', { signal });
  return data;
}
export function resumenPedido(pedido, productos, cliente = {}) {
  return {
    nroSolicitud: pedido.idPedido, codigoSeguimiento: pedido.codigoSeguimiento, modalidad: pedido.modalidad, total: pedido.total,
    direccion: pedido.direccionEnvio, nombre: cliente.nombre || `Usuario ${pedido.idUsuario}`,
    correo: cliente.correo, items: pedido.detalles.map(d => ({
      cantidad: d.cantidad, producto: { id: d.idProducto, precio: d.precioUnitario,
        nombre: productos.find(p => p.id === d.idProducto)?.nombre || `Producto ${d.idProducto}` }
    }))
  };
}

export async function listarPedidosGestion(signal) {
  const { data } = await pedidosApi.get('/pedidos/gestion', { signal });
  return data;
}

export async function actualizarEstadoPedido(id, estado) {
  const { data } = await pedidosApi.patch('/pedidos/' + id + '/estado', { estado });
  return data;
}

export function estadosPedido(pedido) {
  return pedido?.modalidad === 'RETIRO'
    ? ['PENDIENTE', 'PREPARANDO', 'LISTO PARA RETIRO', 'ENTREGADO']
    : ['PENDIENTE', 'PREPARANDO', 'DESPACHADO', 'EN CAMINO', 'ENTREGADO'];
}

export const etiquetasEstado = {
  PENDIENTE: 'Pendiente', PREPARANDO: 'En preparación', DESPACHADO: 'Despachado',
  'EN CAMINO': 'En ruta', 'LISTO PARA RETIRO': 'Listo para retiro', ENTREGADO: 'Entregado'
};
