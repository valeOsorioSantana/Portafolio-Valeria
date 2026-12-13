import { useTranslation } from 'react-i18next'
import { siteConfig } from '@/config/site'
import { mailtoFallback, whatsappChatUrl } from '@/services/contactService'

const row =
  'flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl border border-ln bg-card px-[18px] py-3.5 text-left text-[15px] font-medium text-tx no-underline hover:border-ac max-[480px]:flex-col max-[480px]:items-start max-[480px]:gap-1'
const sub = 'min-w-0 break-all font-mono text-xs text-mu'

export function ContactLinks() {
  const { t } = useTranslation('contact')
  return (
    <div className="grid grid-cols-1 gap-2.5">
      <a className={row} href={siteConfig.github.url} target="_blank" rel="noreferrer">
        <b>GitHub</b>
        <span className={sub}>{siteConfig.github.label}</span>
      </a>
      {siteConfig.linkedin && (
        <a className={row} href={siteConfig.linkedin.url} target="_blank" rel="noreferrer">
          <b>LinkedIn</b>
          <span className={sub}>{siteConfig.linkedin.label}</span>
        </a>
      )}
      <a
        className={row}
        href={`mailto:${siteConfig.email}`}
        onClick={() => mailtoFallback(siteConfig.email)}
      >
        <b>{t('sendEmail')}</b>
        <span className={sub}>{siteConfig.email}</span>
      </a>
      {siteConfig.phone && (
        <>
          <a className={row} href={whatsappChatUrl()} target="_blank" rel="noreferrer">
            <b>WhatsApp</b>
            <span className={sub}>{siteConfig.phone.label}</span>
          </a>
          <a className={row} href={`tel:${siteConfig.phone.tel}`}>
            <b>{t('call')}</b>
            <span className={sub}>{siteConfig.phone.label}</span>
          </a>
        </>
      )}
    </div>
  )
}
