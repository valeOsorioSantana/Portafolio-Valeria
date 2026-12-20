import { useTranslation } from 'react-i18next'
import { SECTIONS, MOBILE_KEEP, type SectionId } from '@/config/sections'
import { siteConfig } from '@/config/site'
import { cn } from '@/lib'

interface NavbarProps {
  active: SectionId
  progress: number
  onNavigate: (id: SectionId) => void
  onBack?: () => void
}

const CTA: SectionId = 'contacto'

/** Cabecera: volver + marca a la izquierda, enlaces al centro y llamada a la acción a la derecha. */
export function Navbar({ active, progress, onNavigate, onBack }: NavbarProps) {
  const { t } = useTranslation()
  const go = (id: SectionId) => (e: { preventDefault: () => void }) => {
    e.preventDefault()
    onNavigate(id)
  }
  return (
    <nav
      aria-label="principal"
      className="sticky top-0 z-[6] border-b border-ln bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-[14px]"
    >
      <div className="mx-auto flex max-w-[1240px] items-center gap-3 px-6 py-3 max-sm:gap-2 max-sm:px-3">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="cursor-pointer whitespace-nowrap rounded-[10px] border border-[rgba(168,85,247,.3)] bg-[rgba(168,85,247,.1)] px-3 py-2 font-mono text-xs font-semibold text-ac transition hover:bg-[rgba(168,85,247,.18)]"
          >
            <span aria-hidden>←</span>
            <span className="max-xl:sr-only"> {t('back')}</span>
          </button>
        )}

        <a
          href="#sobre-mi"
          onClick={go('sobre-mi')}
          className="ml-7 flex shrink-0 items-center gap-2.5 text-tx no-underline max-sm:ml-0"
          aria-label={siteConfig.shortName}
        >
          <img
            src={siteConfig.photoUrl}
            alt=""
            className="h-9 w-9 rounded-full border border-[rgba(168,85,247,.5)] object-cover object-top"
          />
          <span className="text-[15px] font-bold tracking-tight max-xl:hidden">
            {siteConfig.shortName}
          </span>
        </a>

        <div className="ml-auto flex min-w-0 items-center gap-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {SECTIONS.filter((s) => s.id !== CTA).map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={go(s.id)}
              aria-current={active === s.id ? 'true' : undefined}
              className={cn(
                'cursor-pointer whitespace-nowrap rounded-lg px-[10px] py-2 text-[13.5px] max-sm:px-2 max-sm:text-[13px] text-mu no-underline transition duration-200 hover:bg-white/[.06] hover:text-tx',
                active === s.id && 'bg-[rgba(168,85,247,.12)] text-[#e9d5ff]',
                !MOBILE_KEEP.includes(s.id) && 'max-[900px]:hidden',
                s.id === 'inicio' && 'max-[360px]:hidden',
              )}
            >
              {t(s.navKey)}
            </a>
          ))}
        </div>

        {siteConfig.flags.showLanguageSwitcher && (
          <button
            type="button"
            aria-label={t('language.label')}
            className="cursor-pointer rounded-[9px] border border-ln px-[11px] py-2 font-mono text-xs font-semibold"
          >
            {t('language.switchTo')}
          </button>
        )}

        <a
          href={`#${CTA}`}
          onClick={go(CTA)}
          aria-current={active === CTA ? 'true' : undefined}
          className="shrink-0 cursor-pointer whitespace-nowrap rounded-[10px] bg-gradient-to-br from-ac2 to-[#6d4ae0] px-4 py-2 text-[13.5px] max-sm:px-3.5 max-sm:text-[13px] font-semibold text-white no-underline shadow-[0_8px_22px_-10px_var(--ac2)] transition hover:brightness-110"
        >
          {t('nav.contacto')}
        </a>
      </div>
      <i
        aria-hidden
        className="absolute -bottom-px left-0 h-0.5 bg-gradient-to-r from-ac via-ac2 to-ac3"
        style={{ width: `${progress}%` }}
      />
    </nav>
  )
}
