import React, { useState } from 'react';
import { actualizarEstadoPedido, estadosPedido, etiquetasEstado } from '../../service/pedidoService';
import { obtenerMensajeError } from '../../services/obtenerMensajeError';

export default function ControlSolicitudes({ gestion }) {
  const [ocupado, setOcupado] = useState(null);
  const [aviso, setAviso] = useState('');
  async function avanzar(pedido, siguiente) {
    setOcupado(pedido.idPedido);
    setAviso('');
    try {
      const actualizado = await actualizarEstadoPedido(pedido.idPedido, siguiente);
      gestion.reemplazar(actualizado);
      setAviso('Pedido #' + actualizado.idPedido + ' actualizado.');
    } catch (error) {
      setAviso(obtenerMensajeError(error));
      gestion.recargar();
    } finally {
      setOcupado(null);
    }
  }
  return <section className="card bg-dark text-light p-4">
    <h2 className="h4">Gestión de pedidos</h2>
    <button className="btn btn-outline-light align-self-start mb-3" disabled={ocupado !== null} onClick={gestion.recargar}>Actualizar lista</button>
    <p role="status">{aviso || gestion.mensaje}</p>
    <div className="table-responsive"><table className="table table-dark align-middle">
      <thead><tr><th>Pedido</th><th>Cliente</th><th>Entrega</th><th>Total</th><th>Estado</th><th>Acción</th></tr></thead>
      <tbody>{gestion.pedidos.map(p => {
        const pasos = estadosPedido(p);
        const actual = pasos.indexOf(p.estadoSeguimiento);
        const siguiente = actual >= 0 && pasos[actual + 1];
        return <tr key={p.idPedido}><td>#{p.idPedido}</td><td>#{p.idUsuario}</td>
          <td>{p.modalidad === 'RETIRO' ? 'Retiro' : 'Despacho'} · {p.direccionEnvio}<br/>{p.codigoSeguimiento}</td>
          <td>CLP {Number(p.total).toLocaleString('es-CL')}</td><td>{etiquetasEstado[p.estadoSeguimiento] || p.estadoSeguimiento}</td>
          <td>{siguiente && <button className="btn btn-sm btn-warning" disabled={ocupado !== null}
            onClick={() => avanzar(p, siguiente)}>Marcar como {etiquetasEstado[siguiente].toLowerCase()}</button>}</td></tr>;
      })}</tbody></table></div>
  </section>;
}
