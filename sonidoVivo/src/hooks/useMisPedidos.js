import { useState, useEffect } from 'react';
import { listarMisPedidos, listarPedidosGestion } from '../service/pedidoService';
import { obtenerMensajeError } from '../services/obtenerMensajeError';

export function useMisPedidos() {
  return usePedidos(listarMisPedidos, 'Esta cuenta aún no tiene pedidos.');
}

export function usePedidosGestion() {
  return usePedidos(listarPedidosGestion, 'Todavía no se han registrado pedidos.');
}

function usePedidos(consultar, vacio) {
  const [pedidos, setPedidos] = useState([]);
  const [mensaje, setMensaje] = useState('Cargando pedidos…');
  useEffect(() => {
    const controller = new AbortController();
    consultar(controller.signal).then(lista => {
      if (controller.signal.aborted) return;
      setPedidos(lista);
      setMensaje(lista.length ? '' : vacio);
    }).catch(e => {
      if (!controller.signal.aborted) setMensaje(obtenerMensajeError(e));
    });
    return () => controller.abort();
  }, [consultar, vacio]);
  return { pedidos, mensaje };
}
