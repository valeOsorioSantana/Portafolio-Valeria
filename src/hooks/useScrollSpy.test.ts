import { pickActive } from './useScrollSpy'

const tops = [
  { id: 'inicio' as const, top: 0 },
  { id: 'proyectos' as const, top: 800 },
  { id: 'contacto' as const, top: 2000 },
]
describe('pickActive', () => {
  it('elige la última sección superada', () => {
    expect(pickActive(tops, 0)).toBe('inicio')
    expect(pickActive(tops, 700)).toBe('proyectos')
    expect(pickActive(tops, 5000)).toBe('contacto')
  })
  it('al llegar al final marca la última sección aunque no la supere', () => {
    expect(pickActive(tops, 1500, 120, true)).toBe('contacto')
  })
})
