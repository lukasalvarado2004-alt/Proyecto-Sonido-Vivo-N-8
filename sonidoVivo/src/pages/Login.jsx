// src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';

import CampoFormulario from '../components/molecules/CampoFormulario';
import Boton from '../components/atoms/Boton';
import Error from '../components/atoms/Error';
import PlantillaPublica from '../components/templates/PlantillaPublica';

import { autenticarUsuario } from '../service/usuarioService';
import { obtenerMensajeError } from '../services/obtenerMensajeError';
import { validarCorreo, validarContrasena } from '../utils/validaciones.js';

export default function Login(props) {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');

  const { state } = useLocation();

  const [errorGeneral, setErrorGeneral] = useState(
    state?.sesionExpirada ? 'Tu sesión venció. Inicia sesión nuevamente.' : ''
  );
  const [erroresCampos, setErroresCampos] = useState({});
  const [enviando, setEnviando] = useState(false);
  const navigate = useNavigate();

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setErrorGeneral('');
    setErroresCampos({});

    const errorCorreo = validarCorreo(correo);
    const errorClave = validarContrasena(contrasena);

    if (errorCorreo || errorClave) {
      setErroresCampos({
        correo: errorCorreo,
        contrasena: errorClave
      });
      return;
    }

    
    let resultado;
    setEnviando(true);
    try {
      resultado = await autenticarUsuario(correo, contrasena);
    } catch (error) {
      setErrorGeneral(obtenerMensajeError(error));
      setEnviando(false);
      return;
    }
    setEnviando(false);

    if (props.onLoginExitoso) {
      props.onLoginExitoso(resultado.usuario);
    }

   
const rolNormalizado = (resultado.usuario?.rol || '').toLowerCase();
const esAdmin = rolNormalizado === 'admin' || rolNormalizado === 'administrador';
const esVentas = rolNormalizado === 'ventas' || rolNormalizado === 'vendedor';

if (['/confirmar-compra', '/seguimiento'].includes(state?.origen)) {
  navigate(state.origen, { replace: true });
} else if (esAdmin) {
  navigate('/admin/productos');
} else if (esVentas) {
  navigate('/admin/ventas');
} else {
  navigate('/catalogo');
}
  };

  return (
    <PlantillaPublica>
      <div className="d-flex justify-content-center align-items-center py-5">
        <div className="login-tarjeta">
          <div className="login-encabezado mb-4 text-center">
            <h2 className="login-titulo-principal">Inicia Sesión en</h2>
            <h2 className="login-titulo-marca">
              SONIDO <div className="d-inline text-purple-brand">VIVO</div>
            </h2>
            <small className="login-subtitulo">Ingresa tus credenciales para continuar</small>
          </div>

          
          <Error mensaje={errorGeneral} variante={state?.sesionExpirada && !erroresCampos.correo ? "warning" : "danger"} />

          <form onSubmit={manejarEnvio} noValidate>
            <div className="login-formulario-campos">
              
              <CampoFormulario 
                valor={correo} 
                alCambiar={(v) => { 
                  setCorreo(v); 
                  setErroresCampos(prev => ({ ...prev, correo: '' })); 
                  setErrorGeneral('');
                }} 
                tipo="email" 
                placeholder="correo@electronico.cl" 
                error={erroresCampos.correo}
              />

              <CampoFormulario 
                valor={contrasena} 
                alCambiar={(v) => { 
                  setContrasena(v); 
                  setErroresCampos(prev => ({ ...prev, contrasena: '' })); 
                  setErrorGeneral('');
                }} 
                tipo="password" 
                placeholder="Contraseña" 
                error={erroresCampos.contrasena}
              />

            </div>

            <div className="w-100 mt-3">
              <Boton 
                tipo="submit" 
                textoBoton={enviando ? "INICIANDO..." : "INICIAR SESIÓN"}
                disabled={enviando} 
                variante="purple" 
              />
            </div>
          </form>

          <div className="text-center mt-4">
            <small className="text-light">
              ¿No tienes cuenta?{' '}
              <Link to="/registro" className="text-purple-brand text-decoration-none fw-bold">
                Regístrate aquí
              </Link>
            </small>
          </div>

        </div>
      </div>
    </PlantillaPublica>
  );
}
