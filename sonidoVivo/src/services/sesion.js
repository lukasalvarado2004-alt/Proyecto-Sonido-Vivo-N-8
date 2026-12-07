// Utilidades de sesión sin dependencias de React ni de los servicios HTTP.
// Viven aparte para que api.js y usuarioService.js puedan usarlas sin import circular.

export const CLAVE_TOKEN = 'sv_token';
export const EVENTO_SESION_EXPIRADA = 'sv:sesion-expirada';

export function limpiarSesion() {
  sessionStorage.removeItem(CLAVE_TOKEN);
  sessionStorage.removeItem('sv_sesion');
  localStorage.removeItem('sv_sesion');
  localStorage.removeItem('usuarioSesion');
}

// Avisa a la UI (que sí tiene acceso al router) de que la sesión venció.
export function notificarSesionExpirada() {
  window.dispatchEvent(new CustomEvent(EVENTO_SESION_EXPIRADA));
}
