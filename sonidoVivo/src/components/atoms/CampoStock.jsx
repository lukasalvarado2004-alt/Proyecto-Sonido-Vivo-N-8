import React from 'react';

export default function CampoStock(props) {
  const atributos = Object.fromEntries(Object.entries(props).filter(([clave]) => clave !== 'valor' && clave !== 'alCambiar'));
  return <input {...atributos} type="text" inputMode="numeric" pattern="[0-9]*"
    value={props.valor} onChange={e => {
      const texto = e.target.value;
      if (/^\d*$/.test(texto) && Number(texto) <= 2147483647) props.alCambiar(texto);
    }} />;
}
