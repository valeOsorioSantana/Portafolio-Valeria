import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib'

export const Card = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement> & { interactive?: boolean }
>(({ className, interactive, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'rounded-[18px] border border-ln bg-card p-6',
      interactive &&
        'transition duration-300 hover:-translate-y-1 hover:border-[rgba(168,85,247,.45)]',
      className,
    )}
    {...props}
  />
))
Card.displayName = 'Card'
