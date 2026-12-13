import { cn } from '@/lib'
import { HeroTerminal } from './HeroTerminal'

/** Insignias flotantes alrededor de la terminal: posición y retardo de la animación. */
const CHIPS = [
  { label: 'Java', pos: 'left-[-2%] top-[-6%]', delay: '0s' },
  { label: 'Spring Boot', pos: 'right-[-4%] top-[-2%]', delay: '1.2s' },
  { label: 'React', pos: 'right-[-6%] bottom-[10%]', delay: '2.4s' },
  { label: 'Docker', pos: 'left-[-4%] bottom-[-5%]', delay: '3.2s' },
] as const

/** Composición visual del hero: terminal con resplandor y tecnologías flotantes. */
export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <div
        aria-hidden
        className="absolute -inset-8 rounded-[44px] bg-[radial-gradient(circle,rgba(168,85,247,.4),transparent_68%)] blur-xl"
      />
      <div className="relative">
        <HeroTerminal />
        <div className="max-md:hidden">
          {CHIPS.map((c) => (
            <span
              key={c.label}
              style={{ animationDelay: c.delay }}
              className={cn(
                'absolute animate-float rounded-full border border-[rgba(168,85,247,.45)] bg-[rgba(14,8,30,.88)] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#e9d5ff] shadow-[0_10px_24px_-12px_#000] backdrop-blur-sm',
                c.pos,
              )}
            >
              {c.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
