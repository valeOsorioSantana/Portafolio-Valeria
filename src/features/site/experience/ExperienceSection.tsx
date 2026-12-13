import { useTranslation } from 'react-i18next'
import { Section } from '@/components/common/Section'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal } from '@/components/common/Reveal'
import { EXPERIENCE_IDS } from '@/data/experience'
import { TimelineItem } from './TimelineItem'

export function ExperienceSection() {
  const { t } = useTranslation('experience')
  return (
    <Section id="experiencia">
      <SectionHeading eyebrow={t('eyebrow')} title={t('title')} />
      <Reveal>
        <ol className="m-0 ml-1.5 list-none border-l-2 border-ln p-0">
          {EXPERIENCE_IDS.map((id) => (
            <TimelineItem
              key={id}
              date={t(`items.${id}.date`)}
              title={t(`items.${id}.title`)}
              role={t(`items.${id}.role`)}
              text={t(`items.${id}.text`)}
            />
          ))}
        </ol>
      </Reveal>
    </Section>
  )
}
