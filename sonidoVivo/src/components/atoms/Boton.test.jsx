import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Boton from './Boton'

describe('Componente Atom: Boton', () => {

  it('7. renderiza y muestra el texto del boton correctamente', () => {

    // Arrange
    const textoBoton = 'INICIAR SESIÓN'
    const variante = 'purple'

    // Act
    render(<Boton textoBoton={textoBoton} variante={variante} />)

    // Assert
    expect(screen.getByText(textoBoton)).toBeInTheDocument()
  })

  it('8. ejecuta la funcion de evento al hacer clic', async () => {

    // Arrange
    const alHacerClicMock = vi.fn()

    render(
      <Boton
        textoBoton="Guardar"
        alHacerClic={alHacerClicMock}
      />
    )

    const boton = screen.getByRole('button', { name: /guardar/i })

    // Act
    await userEvent.click(boton)

    // Assert
    expect(alHacerClicMock).toHaveBeenCalledTimes(1)
  })
})