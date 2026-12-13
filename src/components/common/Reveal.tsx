import type { ElementType, ReactNode } from 'react'
import { cn } from '@/lib'
import { useInView } from '@/hooks/useInView'

/** Aparece con fade + translateY al entrar en pantalla. */
export function Reveal({
  as,
  className,
  children,
}: {
  as?: ElementType
  className?: string
  children: ReactNode
}) {
  const [ref, seen] = useInView<HTMLElement>()
  const Tag = (as ?? 'div') as ElementType
  return (
    <Tag
      ref={ref}
      className={cn(
        'transition duration-700 [.rm_&]:!translate-y-0 [.rm_&]:!opacity-100',
        seen ? 'opacity-100' : 'translate-y-[26px] opacity-0',
        className,
      )}
    >
      {children}
    </Tag>
  )
}
