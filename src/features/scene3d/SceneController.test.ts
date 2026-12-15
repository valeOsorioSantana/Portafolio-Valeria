import { SceneController } from './SceneController'

describe('SceneController.pinch (zoom por pellizco)', () => {
  it('separar los dedos acerca la cámara y juntarlos la aleja', () => {
    const c = new SceneController()
    c.s.r = 10
    c.pinch(2) // dedos al doble de distancia
    expect(c.s.r).toBeCloseTo(5)
    c.pinch(0.5) // dedos a la mitad de distancia
    expect(c.s.r).toBeCloseTo(10)
  })

  it('respeta los mismos límites que la rueda del mouse (4.5 a 14)', () => {
    const c = new SceneController()
    c.s.r = 5
    c.pinch(10)
    expect(c.s.r).toBe(4.5)
    c.s.r = 13
    c.pinch(0.1)
    expect(c.s.r).toBe(14)
  })

  it('ignora valores inválidos (sin NaN ni saltos)', () => {
    const c = new SceneController()
    c.s.r = 8
    c.pinch(0)
    c.pinch(-1)
    c.pinch(Number.NaN)
    c.pinch(Number.POSITIVE_INFINITY)
    expect(c.s.r).toBe(8)
  })
})
