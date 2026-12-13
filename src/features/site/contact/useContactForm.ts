import { useState, type FormEvent } from 'react'
import { sendContact, type ContactResult } from '@/services/contactService'

export type ContactStatus = ContactResult | 'idle'

export function useContactForm() {
  const [status, setStatus] = useState<ContactStatus>('idle')
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    const result = sendContact({
      name: String(fd.get('name') ?? ''),
      email: String(fd.get('email') ?? ''),
      message: String(fd.get('message') ?? ''),
    })
    setStatus(result)
    if (result === 'whatsapp') form.reset()
  }
  return { status, submit }
}
