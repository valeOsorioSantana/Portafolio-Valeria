import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib'

const button = cva(
  'inline-flex items-center gap-2 rounded-xl px-[22px] py-[13px] text-[15px] font-semibold no-underline transition duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-ac',
  {
    variants: {
      variant: {
        primary:
          'border-0 bg-gradient-to-br from-ac2 to-[#6d4ae0] text-white shadow-[0_8px_28px_-10px_var(--ac2)]',
        outline: 'border border-ln bg-transparent text-ac',
        pill: 'rounded-[9px] border border-ln bg-transparent px-[11px] py-2 font-mono text-xs text-tx hover:border-ac',
      },
    },
    defaultVariants: { variant: 'primary' },
  },
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof button> {
  asChild?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, asChild, type = 'button', ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : type}
        className={cn(button({ variant }), className)}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'
