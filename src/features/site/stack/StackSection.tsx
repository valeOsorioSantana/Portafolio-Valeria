import { useTranslation } from 'react-i18next'
import { Layers, Database, CloudUpload } from 'lucide-react'
import { Section } from '@/components/common/Section'
import { SectionHeading } from '@/components/common/SectionHeading'
import { STACK_GROUPS, type StackIcon } from '@/data/stack'
import { StackCard } from './StackCard'

const ICONS: Record<StackIcon, JSX.Element> = {
  layers: <Layers size={22} />,
  database: <Database size={22} />,
  cloud: <CloudUpload size={22} />,
}

export function StackSection() {
  const { t } = useTranslation('stack')
  return (
    <Section id="habilidades">
      <SectionHeading eyebrow={t('eyebrow')} title={t('title')} />
      <div className="grid gap-[18px] lg:grid-cols-3">
        {STACK_GROUPS.map((g) => (
          <StackCard
            key={g.id}
            icon={ICONS[g.icon]}
            title={t(`groups.${g.id}.title`)}
            text={t(`groups.${g.id}.text`)}
            chips={g.chips}
          />
        ))}
      </div>
    </Section>
  )
}
