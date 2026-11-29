import { describe, it, expect } from 'vitest'
import { validarCorreo, validarContrasena } from './validaciones'

describe('Validaciones de Formulario', () => {

  // TEST FALLIDO
  it('1. retorna mensaje de error si el correo no incluye @', () => {

    // Arrange
    const correo = 'correo-invalido'
    const mensajeEsperado = 'El correo esta mal'

    // Act
    const resultado = validarCorreo(correo)

    // Assert
    expect(resultado).toBe(mensajeEsperado)
  })

  it('2. retorna texto vacio si el correo es valido', () => {

    // Arrange
    const correo = 'juan@correo.cl'

    // Act
    const resultado = validarCorreo(correo)

    // Assert
    expect(resultado).toBe('')
  })

  it('3. retorna mensaje de error si la contraseña esta vacia', () => {

    // Arrange
    const contrasena = ''

    // Act
    const resultado = validarContrasena(contrasena)

    // Assert
    expect(resultado).not.toBe('')
  })

  it('4. retorna texto vacio si la contraseña es valida', () => {

    // Arrange
    const contrasena = '123456'

    // Act
    const resultado = validarContrasena(contrasena)

    // Assert
    expect(resultado).toBe('')
  })

})