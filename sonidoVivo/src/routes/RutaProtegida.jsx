// src/routes/RutaProtegida.jsx
import React, { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { consultarSesion } from '../service/usuarioService';
import AccesoDenegado from '../pages/AccesoDenegado';

export default function RutaProtegida(props) {
  const location = useLocation();
  const [acceso, setAcceso] = useState({ estado: 'cargando' });

  useEffect(() => {

    const controller = new AbortController();

    async function consultarPerfil() {
      try {
        const perfil = await consultarSesion(controller.signal);
        if (controller.signal.aborted) return;
        setAcceso(perfil ? { estado: 'autenticado', rol: perfil.rol } : { estado: 'sinSesion' });
      } catch (error) {
        if (controller.signal.aborted) return;

        const codigo = error.response?.status;

        if (codigo === 401) {
          setAcceso({ estado: 'sinSesion' });
        } else if (codigo === 403) {
          setAcceso({ estado: 'denegado' });
        } else {
          setAcceso({ estado: 'error' });
        }
      }
    }

    consultarPerfil();
    return () => controller.abort();
  }, []);

  if (acceso.estado === 'cargando') {
    return (
      <p className="container py-5 text-center" role="status">
        Verificando acceso…
      </p>
    );
  }

  if (acceso.estado === 'sinSesion') {
    return <Navigate to="/login" state={{ origen: location.pathname }} replace />;
  }

  if (acceso.estado === 'error') {
    return (
      <p className="container py-5 text-center" role="alert">
        No se pudo verificar tu sesión. Recarga la página para volver a intentar.
      </p>
    );
  }

  if (acceso.estado === 'denegado' || (props.roles && !props.roles.includes(acceso.rol))) {
    return <AccesoDenegado rutaCatalogo="/catalogo" />;
  }

  return <Outlet />;
}
