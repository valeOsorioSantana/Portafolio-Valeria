import { Reveal } from './Reveal'
import { useCounter } from '@/hooks/useCounter'
import { useInView } from '@/hooks/useInView'

interface StatProps {
  label: string
  value: string | number
}

export function Stat({ label, value }: StatProps) {
  const [ref, seen] = useInView<HTMLDivElement>()
  const n = useCounter(typeof value === 'number' ? value : 0, seen)
  return (
    <Reveal className="rounded-[14px] border border-ln bg-card p-[18px]">
      <div ref={ref}>
        <b className="grad-text block text-[30px] font-bold tracking-[-.02em]">
          {typeof value === 'number' ? n : value}
        </b>
        <span className="text-[13px] text-mu">{label}</span>
      </div>
    </Reveal>
  )
}
