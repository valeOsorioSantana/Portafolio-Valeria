import type { ReactNode } from 'react'
import type { SectionId } from '@/config/sections'
import { cn } from '@/lib'

export function Section({
  id,
  className,
  children,
}: {
  id: SectionId
  className?: string
  children: ReactNode
}) {
  return (
    <section id={id} className={cn('pb-[30px] pt-[92px]', className)}>
      {children}
    </section>
  )
}
