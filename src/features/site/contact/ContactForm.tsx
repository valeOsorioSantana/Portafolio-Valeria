import { useTranslation } from 'react-i18next'
import { useContactForm } from './useContactForm'

const field =
  'w-full rounded-[11px] border border-ln bg-white/[.04] px-[15px] py-[13px] text-tx outline-none focus:border-ac'

export function ContactForm() {
  const { t } = useTranslation('contact')
  const { status, submit } = useContactForm()
  return (
    <form onSubmit={submit} className="grid gap-3" noValidate>
      <input
        name="name"
        className={field}
        placeholder={t('form.name')}
        aria-label={t('form.name')}
        required
      />
      <input
        name="email"
        type="email"
        className={field}
        placeholder={t('form.email')}
        aria-label={t('form.email')}
        required
      />
      <textarea
        name="message"
        rows={5}
        className={field}
        placeholder={t('form.message')}
        aria-label={t('form.message')}
        required
      />
      <button
        type="submit"
        className="cursor-pointer rounded-[11px] border-0 bg-gradient-to-br from-ac2 to-[#6d4ae0] p-3.5 text-[15px] font-semibold text-white"
      >
        {t('form.send')}
      </button>
      {/* En celular no se muestra el aviso "Abriendo WhatsApp…" (WhatsApp ya se abre solo);
          el mensaje de error de validación sí se mantiene. */}
      <div
        role="status"
        className={`min-h-[18px] text-[13px] text-ac ${status === 'whatsapp' ? 'max-md:hidden' : ''}`}
      >
        {status !== 'idle' ? t(`status.${status}`) : ''}
      </div>
    </form>
  )
}
