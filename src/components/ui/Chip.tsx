import type { HTMLAttributes } from 'react'
import { cn } from '@/lib'

export function Chip({
  className,
  size = 'sm',
  ...props
}: HTMLAttributes<HTMLSpanElement> & { size?: 'sm' | 'md' }) {
  return (
    <span
      className={cn(
        'rounded-[7px] border border-[rgba(168,85,247,.28)] font-mono text-ac',
        size === 'sm'
          ? 'px-[9px] py-1 text-xs'
          : 'rounded-[10px] bg-[rgba(10,6,22,.6)] px-[11px] py-[7px] text-[12.5px] text-[#e9d5ff]',
        className,
      )}
      {...props}
    />
  )
}
