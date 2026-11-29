import React, { useState } from 'react';
import { obtenerImagenUrl, imagenLocal } from '../../utils/obtenerImagen';

function Foto(props) {
  const urlIndicada = obtenerImagenUrl(props.urlImagen);
  const local = imagenLocal(props.urlImagen, (props.altTexto === undefined ? 'Imagen de producto' : props.altTexto));
  const [fallidas, setFallidas] = useState([]);
  const url = [local.url, urlIndicada].find(src => src && !fallidas.includes(src));
  if (!url) return <span className={(props.className === undefined ? 'imagen-producto' : props.className)}>Imagen no disponible</span>;

  const referencia = url === local.url && local.referencia;
  return <>
    <img src={url} alt={referencia ? 'Imagen referencial de guitarra eléctrica' : (props.altTexto === undefined ? 'Imagen de producto' : props.altTexto)}
      className={(props.className === undefined ? 'imagen-producto' : props.className)} onError={() => setFallidas(prev => [...prev, url])} />
    {referencia && <small className="text-secondary">Imagen referencial</small>}
  </>;
}

export default function ImagenProducto(props) {
  return <Foto key={JSON.stringify([props.urlImagen, props.altTexto])} {...props} />;
}
