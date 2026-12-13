import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Section } from '@/components/common/Section'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal } from '@/components/common/Reveal'
import { SOFT_SKILLS } from '@/data/softSkills'
import { Radar } from './Radar'
import { SkillList } from './SkillList'

const panel =
  'rounded-[22px] border border-ln bg-gradient-to-br from-[rgba(139,92,246,.10)] to-white/[.02] p-[26px]'

export function SoftSkillsSection() {
  const { t } = useTranslation('softSkills')
  const [hl, setHl] = useState<number | null>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const items = SOFT_SKILLS.map((s) => ({
    name: t(`items.${s.id}.name`),
    text: t(`items.${s.id}.text`),
  }))
  const data = SOFT_SKILLS.map((s, i) => ({ label: items[i]!.name, value: s.value }))
  return (
    <Section id="soft-skills">
      <SectionHeading eyebrow={t('eyebrow')} title={t('title')} />
      <div className="grid items-stretch gap-5 lg:grid-cols-[1.05fr_.95fr]">
        <Reveal className={`${panel} flex items-center max-sm:p-3`}>
          <Radar
            data={data}
            label={t('chartLabel')}
            highlighted={hl}
            onHover={setHl}
            selected={selected}
            onSelect={setSelected}
          />
        </Reveal>
        <Reveal className={panel}>
          <h3 className="mb-3 text-[26px] font-bold">{t('heading')}</h3>
          <p className="mb-4 text-[15px] leading-[1.7] text-mu">{t('text')}</p>
          <SkillList
            items={items}
            highlighted={hl}
            onHover={setHl}
            selected={selected}
            onSelect={setSelected}
          />
        </Reveal>
      </div>
    </Section>
  )
}
