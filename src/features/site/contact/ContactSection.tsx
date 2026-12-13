import { useTranslation } from 'react-i18next'
import { Section } from '@/components/common/Section'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal } from '@/components/common/Reveal'
import { ContactLinks } from './ContactLinks'
import { ContactForm } from './ContactForm'

export function ContactSection() {
  const { t } = useTranslation('contact')
  return (
    <Section id="contacto">
      <SectionHeading eyebrow={t('eyebrow')} title={t('title')} />
      <div className="grid grid-cols-1 items-start gap-[34px] md:grid-cols-2">
        <Reveal className="min-w-0">
          <p className="mb-5 leading-[1.7] text-mu">{t('lead')}</p>
          <ContactLinks />
        </Reveal>
        <Reveal className="min-w-0">
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  )
}
