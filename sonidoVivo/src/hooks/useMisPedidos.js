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
  const [consultado, setConsultado] = useState(false);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    consultar(controller.signal).then(lista => {
      if (controller.signal.aborted) return;
      setConsultado(true);
      setPedidos(lista);
      setMensaje(lista.length ? '' : vacio);
    }).catch(e => {
      if (!controller.signal.aborted) { setConsultado(false); setMensaje(obtenerMensajeError(e)); }
    });
    return () => controller.abort();
  }, [consultar, vacio, revision]);
  return {
    pedidos, mensaje, consultado,
    recargar: () => setRevision(v => v + 1),
    reemplazar: actualizado => setPedidos(lista => lista.map(p =>
      p.idPedido === actualizado.idPedido ? actualizado : p))
  };
}
