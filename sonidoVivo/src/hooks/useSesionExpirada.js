import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { EVENTO_SESION_EXPIRADA } from '../services/sesion';

// Debe usarse dentro de <BrowserRouter>. Cuando el interceptor de Axios detecta
// un token vencido (401), lleva al usuario a /login con un aviso.
export function useSesionExpirada() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const alExpirar = () => {
      if (location.pathname === '/login') return;
      navigate('/login', {
        replace: true,
        state: { origen: location.pathname, sesionExpirada: true }
      });
    };
    window.addEventListener(EVENTO_SESION_EXPIRADA, alExpirar);
    return () => window.removeEventListener(EVENTO_SESION_EXPIRADA, alExpirar);
  }, [navigate, location.pathname]);
}
