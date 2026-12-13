import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { PortfolioPage } from './PortfolioPage'
import { SECTIONS } from '@/config/sections'

const setup = () =>
  render(
    <MemoryRouter initialEntries={['/portafolio']}>
      <PortfolioPage />
    </MemoryRouter>,
  )

describe('PortfolioPage', () => {
  it('renderiza todas las secciones registradas', () => {
    setup()
    for (const s of SECTIONS) expect(document.getElementById(s.id)).toBeInTheDocument()
  })

  it('filtra proyectos por categoría', async () => {
    setup()
    const section = document.getElementById('proyectos')!
    await userEvent.click(within(section).getByRole('button', { name: 'Frontend' }))
    const aqui = within(section)
      .getByText(/AquíCreamos · CRM/)
      .closest('button')!
    const mad = within(section)
      .getByText(/MAD Soluciones Eléctricas · Landing/)
      .closest('button')!
    expect(aqui.classList.contains('hidden')).toBe(true)
    expect(mad.classList.contains('hidden')).toBe(false)
  })

  it('abre el modal de un proyecto con su resultado', async () => {
    setup()
    const section = document.getElementById('proyectos')!
    await userEvent.click(
      within(section)
        .getByText(/TicketLite · Gestión/)
        .closest('button')!,
    )
    const dialog = await screen.findByRole('dialog')
    expect(within(dialog).getByText(/presentada a docentes/)).toBeInTheDocument()
  })

  it('resalta el punto del radar al pasar por una habilidad', async () => {
    setup()
    await userEvent.hover(screen.getByRole('button', { name: /^Aprendizaje continuo\s*Aprendo/ }))
    expect(screen.getByTestId('pt-3').getAttribute('class')).toContain('hl')
  })

  it('muestra el porcentaje al hacer clic en un punto del radar y lo oculta al repetir', async () => {
    setup()
    const point = screen.getByTestId('pt-0')
    expect(screen.queryByText('86 %')).toBeNull()
    await userEvent.click(point)
    expect(screen.getByText('86 %')).toBeInTheDocument()
    await userEvent.click(point)
    expect(screen.queryByText('86 %')).toBeNull()
  })

  it('no muestra el selector de idioma mientras la bandera esté apagada', () => {
    setup()
    expect(screen.queryByLabelText('Idioma')).toBeNull()
  })
})
