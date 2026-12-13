import { useTranslation } from 'react-i18next'
import { Section } from '@/components/common/Section'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal } from '@/components/common/Reveal'
import { Accordion } from '@/components/ui/Accordion'

export function FaqSection() {
  const { t } = useTranslation('faq')
  const items = (t('items', { returnObjects: true }) as unknown as { q: string; a: string }[]).map(
    (it, i) => ({
      id: `q${i}`,
      question: it.q,
      answer: it.a,
    }),
  )
  return (
    <Section id="faq">
      <SectionHeading eyebrow={t('eyebrow')} title={t('title')} />
      <Reveal>
        <Accordion items={items} defaultOpen="q0" />
      </Reveal>
    </Section>
  )
}
