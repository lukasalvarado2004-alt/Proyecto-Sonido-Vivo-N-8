import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('../services/api', () => ({
  api: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn(),
  },
}));

import { api } from '../services/api';

import {
  autenticarUsuario,
  listarUsuarios,
  eliminarUsuario
} from './usuarioService';

beforeEach(() => {
  vi.clearAllMocks();
  sessionStorage.clear();
  localStorage.clear();
});

describe('Servicio de Usuarios con Axios', () => {

  it('lista usuarios desde la API y convierte email a correo', async () => {

    // Arrange
    const usuarioMock = {
      id: 1,
      email: 'cliente@test.cl',
      rol: 'CLIENTE'
    };

    api.get.mockResolvedValue({
      data: [usuarioMock]
    });

    // Act
    const usuarios = await listarUsuarios();

    // Assert
    expect(api.get).toHaveBeenCalledWith('/usuarios', {
      signal: undefined
    });

    expect(usuarios[0].correo).toBe('cliente@test.cl');
  });

  it('guarda el token al autenticar y consulta el perfil', async () => {

    // Arrange
    const correo = 'test@correo.cl';
    const contrasena = 'clave-segura';
    const token = 'token-prueba';

    api.post.mockResolvedValue({
      data: {
        token: token
      }
    });

    api.get.mockResolvedValue({
      data: {
        id: 1,
        nombre: 'Prueba',
        email: correo,
        rol: 'CLIENTE'
      }
    });

    // Act
    const resultado = await autenticarUsuario(correo, contrasena);

    // Assert
    expect(resultado.exito).toBe(true);
    expect(sessionStorage.getItem('sv_token')).toBe(token);
  });

  it('elimina mediante DELETE sin exigir cuerpo', async () => {

    // Arrange
    const idUsuario = 2;

    api.delete.mockResolvedValue({
      status: 204
    });

    // Act
    await eliminarUsuario(idUsuario);

    // Assert
    expect(api.delete).toHaveBeenCalledWith('/usuarios/2');
  });

});