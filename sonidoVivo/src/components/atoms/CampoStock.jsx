import React from 'react';

export default function CampoStock({ valor, alCambiar, ...atributos }) {
  return <input {...atributos} type="text" inputMode="numeric" pattern="[0-9]*"
    value={valor} onChange={e => {
      const texto = e.target.value;
      if (/^\d*$/.test(texto) && Number(texto) <= 2147483647) alCambiar(texto);
    }} />;
}
