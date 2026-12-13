import { useTranslation } from 'react-i18next'
import { Download, Mail, MapPin } from 'lucide-react'
import { cn } from '@/lib'
import { siteConfig } from '@/config/site'
import { SECTIONS, type SectionId } from '@/config/sections'
import { mailtoFallback, whatsappChatUrl } from '@/services/contactService'
import { useSiteNav } from '../SiteNavContext'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcons'

/** Secciones que aparecen en "Enlaces rápidos" (las demás se alcanzan desde el menú superior). */
const QUICK: readonly SectionId[] = [
  'inicio',
  'sobre-mi',
  'proyectos',
  'habilidades',
  'experiencia',
]

const h4 = 'mb-4 text-[15px] font-bold text-tx'
const link =
  'inline-flex items-center gap-2 text-[14px] text-mu no-underline transition-colors hover:text-ac'
const social =
  'grid h-10 w-10 place-items-center rounded-full border border-ln text-mu transition hover:-translate-y-0.5 hover:border-ac hover:text-ac'

export function SiteFooter() {
  const { t } = useTranslation()
  const goTo = useSiteNav()
  const wa = whatsappChatUrl()
  const quick = SECTIONS.filter((s) => QUICK.includes(s.id))
  return (
    <footer className="mt-[70px] border-t border-ln pb-10 pt-12 max-sm:pb-24 max-sm:pt-10">
      <div className="grid gap-10 max-sm:gap-8 max-sm:text-center sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr]">
        <div>
          <h4 className="text-lg font-bold text-tx">{siteConfig.name}</h4>
          <p className="mt-2 max-w-[340px] max-sm:mx-auto text-[14px] leading-[1.65] text-mu">
            {t('footer.tagline')}
          </p>
          <p className="mt-3 inline-flex items-center justify-center gap-1.5 text-[13px] text-mu">
            <MapPin size={15} aria-hidden /> {t('footer.location')}
          </p>
          <div className="mt-5 flex gap-2.5 max-sm:justify-center">
            <a
              className={social}
              href={siteConfig.github.url}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <GithubIcon />
            </a>
            {siteConfig.linkedin && (
              <a
                className={social}
                href={siteConfig.linkedin.url}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedinIcon />
              </a>
            )}
            <a className={social} href={wa} target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <WhatsappIcon />
            </a>
            <a
              className={social}
              href={`mailto:${siteConfig.email}`}
              onClick={() => mailtoFallback(siteConfig.email)}
              aria-label={t('footer.email')}
            >
              <Mail size={19} aria-hidden />
            </a>
          </div>
        </div>

        <nav aria-label={t('footer.quick')} className="max-sm:hidden">
          <h4 className={h4}>{t('footer.quick')}</h4>
          <ul className="grid gap-2.5 max-sm:flex max-sm:flex-wrap max-sm:justify-center max-sm:gap-2">
            {quick.map((s) => (
              <li key={s.id}>
                <a
                  className={cn(
                    link,
                    'max-sm:rounded-full max-sm:border max-sm:border-ln max-sm:px-3.5 max-sm:py-1.5',
                  )}
                  href={`#${s.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    goTo(s.id)
                  }}
                >
                  {t(s.navKey)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="max-sm:border-t max-sm:border-ln max-sm:pt-7">
          <h4 className={h4}>{t('footer.contact')}</h4>
          <ul className="grid gap-2.5 max-sm:justify-items-center">
            <li>
              <a
                className={link}
                href={`mailto:${siteConfig.email}`}
                onClick={() => mailtoFallback(siteConfig.email)}
              >
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a className={link} href={wa} target="_blank" rel="noreferrer">
                WhatsApp · {siteConfig.phone.label}
              </a>
            </li>
            <li>
              <a className={link} href={siteConfig.github.url} target="_blank" rel="noreferrer">
                {siteConfig.github.label}
              </a>
            </li>
            <li>
              <a className={link} href={siteConfig.cvUrl} download>
                <Download size={15} aria-hidden /> {t('footer.cv')}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-10 border-t border-ln pt-6 text-center text-[13px] text-mu">
        <span>
          © {new Date().getFullYear()} {siteConfig.name}. {t('footer.rights')}
        </span>
      </div>
    </footer>
  )
}
