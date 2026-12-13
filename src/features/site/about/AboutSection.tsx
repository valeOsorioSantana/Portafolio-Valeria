import { useTranslation } from 'react-i18next'
import { Section } from '@/components/common/Section'
import { Reveal } from '@/components/common/Reveal'
import { Clock, Code2, MapPin, Target } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { FactsCard } from './FactsCard'
import { ProfileCard } from './ProfileCard'

const ICONS = { location: MapPin, focus: Target, stack: Code2, availability: Clock } as const

export function AboutSection() {
  const { t } = useTranslation('about')
  const facts = (['location', 'focus', 'stack', 'availability'] as const).map((k) => ({
    label: t(`facts.${k}`),
    value: t(`facts.${k}Value`),
    icon: ICONS[k],
  }))
  return (
    <Section id="sobre-mi">
      <Reveal className="mb-3.5 font-mono text-xs font-semibold tracking-[.16em] text-ac">
        {t('eyebrow')}
      </Reveal>
      <div className="grid items-start gap-10 md:grid-cols-[1.1fr_.9fr]">
        <Reveal>
          <h2 className="mb-7 text-[clamp(28px,4vw,42px)] font-bold leading-[1.1] tracking-[-.02em]">
            {t('title')}
          </h2>
          <p className="mb-3.5 leading-[1.75] text-mu">{t('p1')}</p>
          <p className="leading-[1.75] text-mu">{t('p2')}</p>
        </Reveal>
        <div className="flex flex-col gap-5">
          <ProfileCard
            photoUrl={siteConfig.photoUrl}
            alt={t('photoAlt')}
            name={siteConfig.name}
            role={t('role')}
          />
          <FactsCard facts={facts} />
        </div>
      </div>
    </Section>
  )
}
