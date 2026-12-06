import { puntosRetiro } from '../service/puntosRetiro';
import React from 'react';
import PlantillaPublica from '../components/templates/PlantillaPublica';
import FormularioContacto from '../components/organisms/FormularioContacto';
import { useTituloPagina } from '../hooks/useTituloPagina';

export default function Contacto(props) {
  const [indice, seleccionar] = React.useState(0);
  const direccion = encodeURIComponent(puntosRetiro[indice].direccion);
  useTituloPagina(props.titulo);

  return (
    <PlantillaPublica>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="text-center mb-4">
              <h1 className="display-6 fw-bold text-white mb-2">Contacto</h1>
              <p className="text-secondary lead fs-6">
                ¿Tienes alguna duda o necesitas asistencia con tu compra en <span className="text-purple-brand fw-bold">Sonido Vivo</span>? Completa el siguiente formulario y te responderemos a la brevedad.
              </p>
            </div>
            
            <section className="card bg-dark text-light p-3 mb-4">
              <h2 className="h4">Tienda y puntos de retiro</h2>
              <label htmlFor="mapa-punto">Ubicaciones de demostración en Viña del Mar</label>
              <select id="mapa-punto" className="form-select mb-2" value={indice} onChange={e => seleccionar(Number(e.target.value))}>
                {puntosRetiro.map((p, i) => <option key={p.nombre} value={i}>{p.nombre}</option>)}
              </select>
              <p>{puntosRetiro[indice].direccion}</p>
              <iframe title={'Mapa de ' + puntosRetiro[indice].nombre} height="310" loading="lazy"
                src={'https://maps.google.com/maps?q=' + direccion + '&output=embed'} />
              <a className="btn btn-warning mt-2" target="_blank" rel="noreferrer"
                href={'https://www.google.com/maps/dir/?api=1&destination=' + direccion}>Cómo llegar</a>
            </section>
            <FormularioContacto titulo="Envíanos un mensaje" />
            
          </div>
        </div>
      </div>
    </PlantillaPublica>
  );
}
