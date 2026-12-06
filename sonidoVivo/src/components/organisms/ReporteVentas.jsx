import React, { useState } from 'react';

const calendario = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Santiago' });
export default function ReporteVentas({ pedidos }) {
  const hoy = calendario.format(new Date());
  const [desde, setDesde] = useState(hoy.slice(0, 8) + '01');
  const [hasta, setHasta] = useState(hoy);
  const valido = desde && hasta && desde <= hasta;
  const lista = pedidos.filter(p => {
    const dia = calendario.format(new Date(p.fechaPedido + 'Z'));
    return dia >= desde && dia <= hasta;
  });
  return <section className="card bg-dark text-white p-4 my-3">
    <h2 className="h4">Ventas por período</h2>
    <div className="d-flex flex-wrap gap-3">
      <label>Desde <input type="date" value={desde} max={hasta} onChange={e => setDesde(e.target.value)} /></label>
      <label>Hasta <input type="date" value={hasta} min={desde} onChange={e => setHasta(e.target.value)} /></label>
    </div>
    {valido ? <p className="mt-3">Pedidos registrados: {lista.length} · Total: CLP {lista.reduce((s, p) => s + Number(p.total), 0).toLocaleString('es-CL')}</p>
      : <p role="alert">Selecciona un período válido.</p>}
  </section>;
}
