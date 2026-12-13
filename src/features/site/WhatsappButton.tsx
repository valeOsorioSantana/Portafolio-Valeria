import { useTranslation } from 'react-i18next'
import { whatsappChatUrl } from '@/services/contactService'
import { WhatsappIcon } from './footer/BrandIcons'

/** Botón flotante que abre el chat de WhatsApp con un saludo ya escrito. */
export function WhatsappButton() {
  const { t } = useTranslation()
  return (
    <a
      href={whatsappChatUrl(t('whatsapp.text'))}
      target="_blank"
      rel="noreferrer"
      aria-label={t('whatsapp.label')}
      title={t('whatsapp.label')}
      className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-8px_rgba(37,211,102,.7)] transition duration-200 hover:scale-110 hover:shadow-[0_14px_32px_-8px_rgba(37,211,102,.9)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <WhatsappIcon width={30} height={30} />
    </a>
  )
}
