import type { LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/common/Reveal'

export interface Fact {
  label: string
  value: string
  icon: LucideIcon
}

export function FactsCard({ facts }: { facts: Fact[] }) {
  return (
    <Reveal className="rounded-[18px] border border-ln bg-card px-[22px] py-2">
      {facts.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className="flex items-center gap-3.5 border-b border-ln py-[15px] text-[14.5px] last:border-0"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-[rgba(168,85,247,.14)] text-ac">
            <Icon size={18} aria-hidden />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="text-xs text-mu">{label}</span>
            <b className="font-semibold">{value}</b>
          </span>
        </div>
      ))}
    </Reveal>
  )
}
