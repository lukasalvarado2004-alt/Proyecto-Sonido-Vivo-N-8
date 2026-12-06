import React from 'react';
import CampoFormulario from '../molecules/CampoFormulario';
import CampoStock from '../atoms/CampoStock';
import CampoMensaje from '../molecules/CampoMensaje'; 
import Boton from '../atoms/Boton';
import ImagenProducto from '../atoms/ImagenProducto';

export default function FormularioProducto(props) {
  const {
    categoria, setCategoria,
    nombre, setNombre,
    marca, setMarca, modelo, setModelo,
    stock, setStock,
    precio, setPrecio,
    descripcion, setDescripcion,
    imagen, setImagen,
    idEnEdicion,
    errores, setErrores,
    guardando, categoriasCatalogo, estadoCategorias,
    onGuardar,
    onCancelar
  } = props;

  function cambiarPrecio(evento) {
    const valor = evento.target.value.replace(',', '.');
    if (valor !== '' && !/^\d{1,8}(?:\.\d{0,2})?$/.test(valor)) {
      setErrores(prev => ({ ...prev, precio: 'Ingresa un precio positivo con hasta 8 enteros y 2 decimales.' }));
      return;
    }
    setPrecio(valor);
    setErrores(prev => ({ ...prev, precio: '' }));
  }

  return (
    <div className="card p-4 shadow-sm border-0 bg-white">
      <h5 className="fw-bold border-bottom pb-2 mb-3 text-dark">
        {idEnEdicion !== null ? 'Editar Producto' : 'Añadir Producto'}
      </h5>
      
      <form onSubmit={onGuardar} noValidate>

        <div className="formulario-grupo-input mb-3">
          <label htmlFor="prod-categoria" className="form-label text-dark fw-bold small">Categoría</label>
          <select id="prod-categoria" className="form-select" value={categoria} disabled={!categoriasCatalogo.length}
            onChange={e => { setCategoria(e.target.value); setErrores(p => ({ ...p, categoria: '' })); }}>
            <option value="">Selecciona una categoría</option>
            {categoriasCatalogo.map(cat => <option key={cat.idCategoria} value={cat.idCategoria}>{cat.nombre}</option>)}
          </select>
          {estadoCategorias && <small role="status">{estadoCategorias}</small>}
          {errores.categoria && <small role="alert" className="text-danger">{errores.categoria}</small>}
        </div>

        <CampoFormulario 
          id="prod-nombre" 
          etiqueta="Nombre del Producto" 
          valor={nombre} 
          alCambiar={(v) => { setNombre(v); setErrores(p => ({ ...p, nombre: '' })); }} 
          error={errores.nombre} 
          placeholder="Guitarra Acústica Folk" 
        />
        <CampoFormulario id="prod-marca" etiqueta="Marca" valor={marca} error={errores.marca}
          placeholder="Yamaha" alCambiar={v => { setMarca(v); setErrores(p => ({ ...p, marca: '' })); }} />
        <CampoFormulario id="prod-modelo" etiqueta="Modelo" valor={modelo} error={errores.modelo}
          placeholder="F310" alCambiar={v => { setModelo(v); setErrores(p => ({ ...p, modelo: '' })); }} />

        <div className="formulario-grupo-input mb-3">
          <label htmlFor="prod-stock" className="form-label text-dark fw-bold small">Stock</label>
          <CampoStock id="prod-stock" className="formulario-input-nativo" placeholder="8" valor={stock}
            alCambiar={v => { setStock(v); setErrores(p => ({ ...p, stock: '' })); }} />
          {errores.stock && <small role="alert" className="text-danger">{errores.stock}</small>}
        </div>

        <div className="formulario-grupo-input mb-3 text-start">
          <label htmlFor="prod-precio" className="form-label text-dark fw-bold small mb-1">Precio</label>
          <input id="prod-precio" type="text" inputMode="decimal" className="formulario-input-nativo"
            placeholder="129990" value={precio} onChange={cambiarPrecio}
            aria-invalid={Boolean(errores.precio)} aria-describedby={errores.precio ? 'error-precio' : undefined} />
          {errores.precio && <small id="error-precio" role="alert" className="text-danger">{errores.precio}</small>}
        </div>

        
        <label className="d-block mb-3"><input type="checkbox" checked={props.esOferta} onChange={e => props.setEsOferta(e.target.checked)} /> Mostrar el precio vigente como oferta</label>
        <CampoMensaje
          id="prod-descripcion"
          etiqueta="Descripción"
          valor={descripcion}
          alCambiar={(v) => { setDescripcion(v); setErrores(p => ({ ...p, descripcion: '' })); }}
          error={errores.descripcion}
          placeholder="Detalles del producto..."
          filas={2}
          colorEtiqueta="text-dark" 
        />

      
        <div className="mb-3 text-start">
          <label className="form-label text-dark fw-bold small">Imagen del Producto</label>
          <input type="text" maxLength={255} value={imagen} onChange={e => setImagen(e.target.value)} className="form-control" placeholder="URL o nombre de imagen" />
          {errores.imagen && (
            <div className="invalid-feedback d-block text-danger small mt-1">
              {errores.imagen}
            </div>
          )}
          
          
          {imagen && (
            <div className="mt-2 text-center border p-2 rounded bg-light">
              <ImagenProducto 
                urlImagen={imagen} 
                altTexto="Vista previa" 
                className="img-fluid rounded imagen-preview" 
              />
            </div>
          )}
        </div>
        
        <div className="d-grid gap-2 mt-4">
          <Boton 
            tipo="submit"
            disabled={guardando} 
            variante={idEnEdicion !== null ? 'warning' : 'purple'} 
            textoBoton={idEnEdicion !== null ? 'Guardar Cambios' : 'Añadir Producto'} 
            esBloque={true} 
          />
          {idEnEdicion !== null && (
            <Boton 
              tipo="button" 
              variante="secondary" 
              textoBoton="Cancelar Edición" 
              esBloque={true} 
              alHacerClic={onCancelar} 
            />
          )}
        </div>
      </form>
    </div>
  );
}
