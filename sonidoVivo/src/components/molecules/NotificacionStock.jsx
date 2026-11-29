import React from 'react';
import Error from '../atoms/Error';

export default function NotificacionStock(props) {

  if (!props.mensajeErrorStock) return null;

  return (
    <div className="position-fixed top-0 start-50 translate-middle-x mt-4 z-3 shadow-lg px-3 notificacion-stock-contenedor">
      <Error
        mensaje={props.mensajeErrorStock}
        variante="warning"
      />
    </div>
  );
}