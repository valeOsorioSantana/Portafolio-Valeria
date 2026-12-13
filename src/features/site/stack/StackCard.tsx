import type { ReactNode } from 'react'
import { Reveal } from '@/components/common/Reveal'
import { Chip } from '@/components/ui/Chip'

interface Props {
  icon: ReactNode
  title: string
  text: string
  chips: readonly string[]
}

export function StackCard({ icon, title, text, chips }: Props) {
  return (
    <Reveal className="rounded-[20px] border border-ln bg-gradient-to-br from-[rgba(139,92,246,.10)] to-white/[.02] p-[26px] transition duration-300 hover:-translate-y-1 hover:border-[rgba(168,85,247,.45)]">
      <div className="mb-[22px] grid h-[46px] w-[46px] place-items-center rounded-xl border border-[rgba(168,85,247,.4)] bg-[rgba(139,92,246,.18)] text-[#d8b4fe]">
        {icon}
      </div>
      <h4 className="mb-1.5 text-xl font-bold">{title}</h4>
      <p className="mb-5 text-[13.5px] leading-[1.5] text-mu">{text}</p>
      <div className="flex flex-wrap gap-[9px]">
        {chips.map((c) => (
          <Chip key={c} size="md">
            {c}
          </Chip>
        ))}
      </div>
    </Reveal>
  )
}
