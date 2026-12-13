import {
  buildWhatsappText,
  buildWhatsappUrl,
  whatsappChatUrl,
  gmailComposeUrl,
  sendContact,
  validateContact,
} from './contactService'

const good = { name: 'Ana', email: 'ana@empresa.co', message: 'Hola Valeria, tenemos una vacante' }

describe('contactService', () => {
  it('valida campos', () => {
    expect(validateContact(good)).toBe(true)
    expect(validateContact({ ...good, email: 'x' })).toBe(false)
    expect(validateContact({ ...good, name: ' ' })).toBe(false)
  })
  it('construye el enlace de redacción de Gmail con el destinatario', () => {
    const url = new URL(gmailComposeUrl('a@b.co'))
    expect(url.origin + url.pathname).toBe('https://mail.google.com/mail/')
    expect(url.searchParams.get('to')).toBe('a@b.co')
  })
  it('arma el texto de WhatsApp con nombre, correo y mensaje', () => {
    const text = buildWhatsappText(good)
    expect(text).toContain('Ana')
    expect(text).toContain('ana@empresa.co')
    expect(text).toContain('tenemos una vacante')
  })
  it('construye el enlace wa.me solo con dígitos y el texto codificado', () => {
    const url = new URL(buildWhatsappUrl(good, '+573126568098'))
    expect(url.origin + url.pathname).toBe('https://wa.me/573126568098')
    expect(url.searchParams.get('text')).toBe(buildWhatsappText(good))
  })
  it('enlace directo al chat, con o sin texto', () => {
    expect(whatsappChatUrl('', '+573126568098')).toBe('https://wa.me/573126568098')
    expect(whatsappChatUrl('Hola Vale', '+573126568098')).toBe(
      'https://wa.me/573126568098?text=Hola%20Vale',
    )
  })
  it('abre WhatsApp con datos válidos', () => {
    const open = vi.fn()
    expect(sendContact(good, open)).toBe('whatsapp')
    expect(open).toHaveBeenCalledOnce()
    expect(open.mock.calls[0]![0]).toContain('https://wa.me/')
  })
  it('rechaza datos inválidos sin abrir nada', () => {
    const open = vi.fn()
    expect(sendContact({ ...good, email: '' }, open)).toBe('invalid')
    expect(open).not.toHaveBeenCalled()
  })
})
