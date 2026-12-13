import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'
import { Section } from '@/components/common/Section'
import { Reveal } from '@/components/common/Reveal'
import { Stat } from '@/components/common/Stat'
import { Button } from '@/components/ui/Button'
import { siteConfig } from '@/config/site'
import { PROJECTS } from '@/data/projects'
import { useTypewriter } from '@/hooks/useTypewriter'
import { useSiteNav } from '../SiteNavContext'
import { HeroVisual } from './HeroVisual'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '../footer/BrandIcons'
import { whatsappChatUrl } from '@/services/contactService'

export function HeroSection() {
  const { t } = useTranslation('hero')
  const onNavigate = useSiteNav()
  const roles = t('roles', { returnObjects: true }) as unknown as string[]
  const typed = useTypewriter(roles)

  return (
    <Section id="inicio" className="relative !pt-[84px]">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[200px] -top-[60px] h-[620px] w-[620px] bg-[radial-gradient(circle,rgba(139,92,246,.34),transparent_65%)] blur-[20px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-[-120px] inset-y-0 bg-[linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px)] bg-[length:56px_56px] [mask-image:radial-gradient(ellipse_at_55%_35%,#000_10%,transparent_68%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[220px] top-[220px] h-[520px] w-[520px] bg-[radial-gradient(circle,rgba(168,85,247,.16),transparent_65%)]"
      />
      <div className="relative z-[1] grid items-center gap-10 md:grid-cols-[1.15fr_.85fr] max-md:grid-cols-1">
        <div>
          <Reveal className="mb-5">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(168,85,247,.35)] bg-[rgba(168,85,247,.1)] px-3.5 py-1.5 font-mono text-xs font-semibold tracking-[.14em] text-[#e9d5ff]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ade80] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4ade80]" />
              </span>
              {t('availability')}
            </span>
          </Reveal>
          <Reveal
            as="h1"
            className="text-[clamp(40px,7.2vw,80px)] font-bold leading-none tracking-[-.035em]"
          >
            {t('titleA')}
            <br />
            <em className="grad-text not-italic">{t('titleB')}</em> {t('titleC')}
          </Reveal>
          <Reveal as="p" className="mb-3.5 mt-[22px] max-w-[540px] text-lg leading-[1.55] text-mu">
            {t('lead')}
          </Reveal>
          <Reveal
            className="mb-[26px] min-h-6 font-mono text-[15px] font-semibold text-ac3"
            aria-live="off"
          >
            <span>
              {'> '}
              {typed}
            </span>
            <i className="ml-[3px] inline-block h-4 w-2 animate-blink bg-ac3 align-[-2px]" />
          </Reveal>
          <Reveal>
            <div className="flex flex-wrap gap-2.5">
              <Button onClick={() => onNavigate('proyectos')}>
                {t('ctaProjects')} <ArrowRight size={16} />
              </Button>
              <Button asChild variant="outline">
                <a href={siteConfig.cvUrl} download>
                  {t('ctaCv')}
                </a>
              </Button>
              <Button variant="outline" onClick={() => onNavigate('contacto')}>
                {t('ctaContact')}
              </Button>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <span className="h-px w-8 bg-ln" aria-hidden />
              {[
                {
                  href: siteConfig.github.url,
                  label: 'GitHub',
                  icon: <GithubIcon width={18} height={18} />,
                },
                {
                  href: siteConfig.linkedin.url,
                  label: 'LinkedIn',
                  icon: <LinkedinIcon width={18} height={18} />,
                },
                {
                  href: whatsappChatUrl(),
                  label: 'WhatsApp',
                  icon: <WhatsappIcon width={18} height={18} />,
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-ln text-mu transition hover:-translate-y-0.5 hover:border-ac hover:text-ac"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal className="max-md:order-first">
          <HeroVisual />
        </Reveal>
      </div>
      <div className="relative z-[1] mt-[60px] grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3.5">
        <Stat value={PROJECTS.length} label={t('stats.projects')} />
        <Stat value={3} label={t('stats.languages')} />
        <Stat value="CI/CD" label={t('stats.cicd')} />
        <Stat value={t('stats.remoteTitle')} label={t('stats.remote')} />
      </div>
    </Section>
  )
}
