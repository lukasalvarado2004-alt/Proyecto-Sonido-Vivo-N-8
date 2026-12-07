import axios from 'axios';
import { CLAVE_TOKEN, limpiarSesion, notificarSesionExpirada } from './sesion';

// Estas rutas manejan el 401 por su cuenta:
// - /auth/login: 401 = credenciales incorrectas, no sesión vencida.
// - /auth/me: lo consulta consultarSesion(), que ya limpia la sesión y devuelve null.
const RUTAS_SIN_REDIRECCION = ['/auth/login', '/auth/me'];

function manejarSesionVencida(error) {
  const config = error.config;
  if (error.response?.status !== 401 || !config) return;

  // Solo cuenta como "token vencido" si la petición viajó con el token actual.
  // Así un 401 anónimo, o la respuesta tardía de una sesión anterior
  // (el usuario ya volvió a iniciar sesión), no borran la sesión vigente.
  const tokenActual = sessionStorage.getItem(CLAVE_TOKEN);
  if (!tokenActual || config.headers?.Authorization !== `Bearer ${tokenActual}`) return;

  limpiarSesion(); // al borrar el token, los 401 simultáneos restantes ya no entran aquí

  const url = config.url || '';
  if (RUTAS_SIN_REDIRECCION.some(ruta => url.includes(ruta))) return;
  notificarSesionExpirada();
}

function cliente(baseURL) {
  const clienteApi = axios.create({ baseURL, timeout: 10000 });
  clienteApi.interceptors.request.use(config => {
    const token = sessionStorage.getItem(CLAVE_TOKEN);
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });
  clienteApi.interceptors.response.use(
    respuesta => respuesta,
    error => {
      manejarSesionVencida(error);
      return Promise.reject(error); // el error sigue llegando a quien llamó
    }
  );
  return clienteApi;
}

const usuariosURL = import.meta.env.VITE_API_URL || 'http://184.193.137.168:8081/api/v1';
function mismoServidor(puerto) {
  const url = new URL(usuariosURL, window.location.origin);
  url.port = puerto;
  return url.href;
}
export const api = cliente(usuariosURL);
export const productosApi = cliente(import.meta.env.VITE_PRODUCTOS_API_URL || mismoServidor('8082'));
export const pedidosApi = cliente(import.meta.env.VITE_PEDIDOS_API_URL || mismoServidor('8083'));
