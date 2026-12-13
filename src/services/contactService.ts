import { siteConfig } from '@/config/site'

export interface ContactPayload {
  name: string
  email: string
  message: string
}

export type ContactResult = 'whatsapp' | 'invalid'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateContact(p: ContactPayload): boolean {
  return p.name.trim().length > 1 && EMAIL_RE.test(p.email.trim()) && p.message.trim().length > 4
}

/** Texto que llega al chat de WhatsApp con los datos del formulario. */
export function buildWhatsappText(p: ContactPayload): string {
  return `Hola Valeria, soy ${p.name.trim()} (${p.email.trim()}).\n\n${p.message.trim()}`
}

/** Enlace `wa.me` al chat de Valeria; con `text`, el mensaje ya viene escrito (abre la app o WhatsApp Web). */
export function whatsappChatUrl(text = '', tel: string = siteConfig.phone.tel): string {
  const base = `https://wa.me/${tel.replace(/\D/g, '')}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}

/** Chat de WhatsApp con el mensaje del formulario ya escrito. */
export function buildWhatsappUrl(p: ContactPayload, tel: string = siteConfig.phone.tel): string {
  return whatsappChatUrl(buildWhatsappText(p), tel)
}

/** Valida y abre el chat de WhatsApp con el mensaje listo para enviar. */
export function sendContact(
  p: ContactPayload,
  openUrl: (url: string) => void = (url) => window.open(url, '_blank', 'noopener,noreferrer'),
): ContactResult {
  if (!validateContact(p)) return 'invalid'
  openUrl(buildWhatsappUrl(p))
  return 'whatsapp'
}

/** Redacción de Gmail en pestaña nueva con el destinatario puesto (respaldo cuando `mailto:` no abre nada). */
export function gmailComposeUrl(to: string, subject = ''): string {
  const q = new URLSearchParams({ view: 'cm', fs: '1', to })
  if (subject) q.set('su', subject)
  return `https://mail.google.com/mail/?${q.toString()}`
}

/**
 * Para el enlace `mailto:`: si el navegador no tiene ningún programa de correo asociado, no ocurre
 * nada. Si pasado un momento la página no perdió el foco (ninguna app se abrió), se abre Gmail.
 * Devuelve una función que cancela la comprobación.
 */
export function mailtoFallback(to: string, wait = 900): () => void {
  let handled = false
  const mark = () => {
    handled = true
  }
  window.addEventListener('blur', mark, { once: true })
  document.addEventListener('visibilitychange', mark, { once: true })
  const timer = window.setTimeout(() => {
    window.removeEventListener('blur', mark)
    document.removeEventListener('visibilitychange', mark)
    if (!handled) window.open(gmailComposeUrl(to), '_blank', 'noopener')
  }, wait)
  return () => {
    window.clearTimeout(timer)
    window.removeEventListener('blur', mark)
    document.removeEventListener('visibilitychange', mark)
  }
}
