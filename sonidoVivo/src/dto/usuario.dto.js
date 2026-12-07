// Los nombres corresponden al contrato Spring Boot, no a los campos de React.
export function crearUsuarioRequestDto(formulario) {
  return {
    nombre: formulario.nombre.trim(),
    correo: formulario.correo.trim().toLowerCase(),
    contrasena: formulario.contrasena,
    telefono: formulario.telefono.trim(),
    direccion: formulario.direccion.trim(),
  };
}
// Contrato de POST /usuarios/admin: los mismos campos del registro más el rol.
const ROLES_API = { administrador: 'ADMINISTRADOR', admin: 'ADMINISTRADOR', vendedor: 'VENDEDOR', ventas: 'VENDEDOR', cliente: 'CLIENTE' };
export function rolParaApi(rol) {
  return ROLES_API[String(rol || '').trim().toLowerCase()];
}
export function crearUsuarioAdminRequestDto(formulario, rol) {
  const rolApi = rolParaApi(rol);
  if (!rolApi) throw new Error('Rol no válido.');
  return { ...crearUsuarioRequestDto(formulario), rol: rolApi };
}
export function actualizarUsuarioRequestDto(formulario) {
  return {
    nombre: formulario.nombre.trim(),
    telefono: formulario.telefono.trim(),
    direccion: formulario.direccion.trim(),
  };
}
export function normalizarUsuario(datos) {
  return { ...datos, correo: datos.email ?? datos.correo, rol: (datos.rol || 'CLIENTE').toLowerCase() };
}
