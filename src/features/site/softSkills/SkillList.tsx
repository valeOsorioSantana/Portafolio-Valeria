import { cn } from '@/lib'

export interface SkillItem {
  name: string
  text: string
}
interface Props {
  items: SkillItem[]
  highlighted: number | null
  onHover: (i: number | null) => void
  selected: number | null
  onSelect: (i: number | null) => void
}

export function SkillList({ items, highlighted, onHover, selected, onSelect }: Props) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {items.map((s, i) => (
        <button
          key={s.name}
          type="button"
          onMouseEnter={() => onHover(i)}
          onMouseLeave={() => onHover(null)}
          onFocus={() => onHover(i)}
          onBlur={() => onHover(null)}
          onClick={() => onSelect(selected === i ? null : i)}
          aria-pressed={selected === i}
          className={cn(
            'block w-full cursor-pointer rounded-xl border border-ln bg-white/[.02] px-3.5 py-2.5 text-left text-tx transition',
            (highlighted === i || selected === i) &&
              'border-[rgba(168,85,247,.6)] bg-[rgba(139,92,246,.12)]',
          )}
        >
          <b className="text-[14.5px]">{s.name}</b>
          <span className="mt-0.5 block text-[13px] leading-[1.5] text-mu">{s.text}</span>
        </button>
      ))}
    </div>
  )
}
