import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './Button'
import { Chip } from './Chip'
import { Modal } from './Modal'
import { SectionHeading } from '../common/SectionHeading'

describe('UI base', () => {
  it('Button ejecuta onClick y soporta asChild', async () => {
    const fn = vi.fn()
    render(<Button onClick={fn}>Hola</Button>)
    await userEvent.click(screen.getByRole('button', { name: 'Hola' }))
    expect(fn).toHaveBeenCalled()
    render(
      <Button asChild>
        <a href="#x">enlace</a>
      </Button>,
    )
    expect(screen.getByRole('link', { name: 'enlace' })).toHaveAttribute('href', '#x')
  })
  it('Chip renderiza su texto', () => {
    render(<Chip>React</Chip>)
    expect(screen.getByText('React')).toBeInTheDocument()
  })
  it('Modal se muestra abierto y cierra con el botón', async () => {
    const close = vi.fn()
    render(
      <Modal open title="Detalle" onClose={close}>
        contenido
      </Modal>,
    )
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Cerrar' }))
    expect(close).toHaveBeenCalled()
  })
  it('SectionHeading muestra eyebrow y título', () => {
    render(<SectionHeading eyebrow="01 · X" title="Titulo" />)
    expect(screen.getByRole('heading', { name: 'Titulo' })).toBeInTheDocument()
    expect(screen.getByText('01 · X')).toBeInTheDocument()
  })
})
