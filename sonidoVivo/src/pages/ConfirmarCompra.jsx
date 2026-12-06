import { puntosRetiro } from '../service/puntosRetiro';
import React, { useState, useEffect } from "react"; 
import { Container, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useContenidoCarrito } from "../context/ContenidoCarrito";
import { useProductos } from "../context/ProductosContext";
import PlantillaPublica from "../components/templates/PlantillaPublica";
import { useTituloPagina } from "../hooks/useTituloPagina";
import Boton from "../components/atoms/Boton";
import CampoFormulario from "../components/molecules/CampoFormulario";
import { validarNombre, validarCorreo } from "../utils/validaciones.js";
import { ResumenPedido } from "../components/molecules/ResumenPedido";

import { crearPedido, resumenPedido } from '../service/pedidoService';
import { obtenerMensajeError } from '../services/obtenerMensajeError';

function ConfirmarCompra(props) {
  const { items, precioTotal, vaciarCarrito } = useContenidoCarrito();
  const { recargarProductos, cargando, error: errorCatalogo } = useProductos();
  
  const [modalidad, setModalidad] = useState('DESPACHO');
  const [punto, setPunto] = useState(0);
  const despacho = modalidad === 'DESPACHO';
  const [enviando, setEnviando] = useState(false);
  const [errores, setErrores] = useState({});
  const [compraExitosa, setCompraExitosa] = useState(false);
  const navigate = useNavigate();
  useTituloPagina(props.titulo);

  const [datosOrdenFinal, setDatosOrdenFinal] = useState(null);

  const [formulario, setFormulario] = useState({
    nombreCompleto: "", correoElectronico: "", direccionEnvio: "", ciudadComuna: ""
  });

  useEffect(() => {
    const sesion = sessionStorage.getItem("sv_sesion");
    if (sesion) {
      const user = JSON.parse(sesion);
      setFormulario(p => ({
        ...p,
        nombreCompleto: user.nombre || "",
        correoElectronico: user.correo || user.email || ""
      }));
    }
  }, []);

  async function ejecutarCompraManual() {
    if (enviando || cargando || errorCatalogo) return;
    let err = {};
    const errNom = validarNombre(formulario.nombreCompleto);
    const errCor = validarCorreo(formulario.correoElectronico);

    if (errNom) err.nombreCompleto = errNom;
    if (errCor) err.correoElectronico = errCor;
    if (despacho && !formulario.direccionEnvio.trim()) err.direccionEnvio = "La dirección de envío es obligatoria.";
    if (despacho && !formulario.ciudadComuna.trim()) err.ciudadComuna = "La ciudad o comuna es obligatoria.";

    setErrores(err);
    if (Object.keys(err).length > 0) return;

    const direccion = !despacho ? puntosRetiro[punto].nombre + ", " + puntosRetiro[punto].direccion : [formulario.direccionEnvio.trim(), formulario.ciudadComuna.trim()].join(', ');
    if (direccion.length > 500) {
      setErrores({ direccionEnvio: 'La dirección con la comuna debe tener hasta 500 caracteres.' });
      return;
    }
    setEnviando(true);
    try {
      const pedido = await crearPedido(direccion, items, modalidad);
      setDatosOrdenFinal(resumenPedido(pedido, items.map(item => item.producto), {
        nombre: formulario.nombreCompleto, correo: formulario.correoElectronico
      }));
      setCompraExitosa(true);
      vaciarCarrito();
      void recargarProductos();
    } catch (error) {
      setErrores({ general: obtenerMensajeError(error) });
      if (error.response?.status === 409) void recargarProductos();
    } finally {
      setEnviando(false);
    }
  }

  return (
    <PlantillaPublica>
      <Container className="py-5 text-white">
        <h1 className="mb-4 text-warning fw-bold text-center">📦 Finalizar tu Compra</h1>
        
        {compraExitosa ? (
          <div className="card p-4 p-md-5 shadow-lg compra-tarjeta-oscura compra-tarjeta-exito text-center mx-auto">
            <h2 className="text-success fw-bold mb-2">🎉 ¡Compra Realizada con Éxito!</h2>
            <p className="text-white-50 mb-4">Muchas gracias por comprar en Sonido Vivo.</p>
            
            <ResumenPedido compra={datosOrdenFinal} />

            <div className="mt-4">
              <Boton 
                textoBoton="Ver Seguimiento de mi Pedido" 
                variante="purple w-100 fw-bold py-2 fs-5 text-white" 
                alHacerClic={() => navigate("/seguimiento")} 
              />
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-5">
            <p className="fs-4 text-white-50">No tienes productos en el carrito para procesar un pago.</p>
            <button className="btn btn-warning mt-3 text-white fw-bold" onClick={() => navigate("/")}>Volver al Catálogo</button>
          </div>
        ) : (
          <Row className="g-4 justify-content-center">
            <Col lg={6}>
              <div className="card p-4 shadow-lg compra-tarjeta-oscura">
                <h3 className="text-center m-0 fs-5 fw-normal">Bienvenid@ a</h3>
                <h2 className="login-titulo-marca text-center mb-4">Sonido <span className="text-purple-brand">Vivo</span></h2>
                
                <form onSubmit={(e) => e.preventDefault()}>
                  <CampoFormulario
                    valor={formulario.nombreCompleto}
                    alCambiar={(v) => {
                      setFormulario(p => ({ ...p, nombreCompleto: v }));
                      setErrores(p => ({ ...p, nombreCompleto: '' }));
                    }}
                    placeholder="Nombre Completo"
                    error={errores.nombreCompleto}
                  />

                  <CampoFormulario
                    valor={formulario.correoElectronico}
                    alCambiar={(v) => {
                      setFormulario(p => ({ ...p, correoElectronico: v }));
                      setErrores(p => ({ ...p, correoElectronico: '' }));
                    }}
                    tipo="email"
                    placeholder="Correo Electrónico"
                    error={errores.correoElectronico}
                  />

                  <label className="d-block mb-3">Modalidad de entrega
                    <select className="form-select" value={modalidad} onChange={e => setModalidad(e.target.value)}>
                      <option value="DESPACHO">Despacho a domicilio</option><option value="RETIRO">Retiro en tienda o punto de retiro</option>
                    </select>
                  </label>
                  {!despacho && <label className="d-block">Punto de retiro
                    <select className="form-select" value={punto} onChange={e => setPunto(Number(e.target.value))}>
                      {puntosRetiro.map((p,i) => <option key={p.nombre} value={i}>{p.nombre} · {p.direccion}</option>)}
                    </select>
                  </label>}
                  {despacho && <><CampoFormulario
                    valor={formulario.direccionEnvio}
                    alCambiar={(v) => {
                      setFormulario(p => ({ ...p, direccionEnvio: v }));
                      setErrores(p => ({ ...p, direccionEnvio: '' }));
                    }}
                    placeholder="Dirección de Envío"
                    error={errores.direccionEnvio}
                  />

                  <CampoFormulario
                    valor={formulario.ciudadComuna}
                    alCambiar={(v) => {
                      setFormulario(p => ({ ...p, ciudadComuna: v }));
                      setErrores(p => ({ ...p, ciudadComuna: '' }));
                    }}
                    placeholder="Ciudad / Comuna"
                    error={errores.ciudadComuna}
                  /></>}

                  {errorCatalogo && <p role="alert">{errorCatalogo}</p>}
                  {errores.general && <p role="alert" className="text-warning">{errores.general}</p>}
                  <div className="mt-4">
                    <Boton 
                      disabled={enviando || cargando || Boolean(errorCatalogo)}
                      textoBoton={enviando ? "Enviando pedido…" : "CONFIRMAR PEDIDO"} 
                      variante="purple w-100 fw-bold py-2 fs-5 text-white" 
                      tipo="button" 
                      alHacerClic={ejecutarCompraManual} 
                    />
                  </div>
                </form>
              </div>
            </Col>

            <Col lg={5}>
              <div className="card p-4 shadow-lg compra-tarjeta-oscura">
                <h3 className="h5 mb-4 text-warning fw-bold">🧾 Resumen del Pedido</h3>
                <div className="d-flex flex-column gap-3 mb-4">
  {items.map((item, index) => {
    const claveItem = item.producto.id || item.producto.codigo || index;
    return (
      <div key={claveItem} className="d-flex justify-content-between align-items-center pb-2 compra-borde-resumen">
        <div>
          <span className="fw-semibold">{item.producto.nombre}</span>
          <small className="text-white-50 d-block">Cantidad: {item.cantidad}</small>
        </div>
        <span className="fw-bold">{`$${(item.producto.precio * item.cantidad).toLocaleString('es-CL')}`}</span>
      </div>
    );
  })}
</div>
                <div className="d-flex justify-content-between align-items-center pt-2">
                  <span className="fs-5 text-white-50">Total a Pagar:</span>
                  <strong className="fs-3 text-warning">{`$${precioTotal.toLocaleString('es-CL')}`}</strong>
                </div>
              </div>
            </Col>
          </Row>
        )}
      </Container>
    </PlantillaPublica>
  );
} 

export default ConfirmarCompra;
