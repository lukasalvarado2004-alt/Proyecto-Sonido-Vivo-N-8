import React, { useState } from 'react';
import PlantillaAdmin from '../components/templates/PlantillaAdmin';
import ControlSolicitudes from '../components/organisms/ControlSolicitudes';
import TablaStockVentas from '../components/organisms/TablaStockVentas';
import { useProductos } from '../context/ProductosContext';
import { usePedidosGestion } from '../hooks/useMisPedidos';
import { obtenerMensajeError } from '../services/obtenerMensajeError';
import EncabezadoPanel from '../components/molecules/EncabezadoPanel';

export default function PanelVentas(props) {
  const { productos, error: errorCatalogo, actualizarStockProducto } = useProductos();

  
  const gestion = usePedidosGestion();
  const [error, setError] = useState('');
  async function manejarActualizarStock(id, stock) {
    setError('');
    try {
      await actualizarStockProducto(id, stock);
      return true;
    } catch (e) {
      setError(obtenerMensajeError(e));
      return false;
    }
  }

  return (
    <PlantillaAdmin>
      <div className="container py-2 d-flex flex-column gap-4">
        {errorCatalogo && <p role="alert">{errorCatalogo}</p>}
        <EncabezadoPanel 
          titulo={props.titulo} 
          subtitulo="Gestión de Solicitudes de Despacho, Control de Envíos e Inventario de Stock" 
        />

        <ControlSolicitudes gestion={gestion} />
        {error && <p role="alert">{error}</p>}

        <TablaStockVentas
          productos={productos}
          onActualizarStock={manejarActualizarStock}
        />
      </div>
    </PlantillaAdmin>
  );
}
