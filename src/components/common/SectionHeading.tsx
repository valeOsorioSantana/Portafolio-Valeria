import { Reveal } from './Reveal'

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <>
      <Reveal className="mb-3.5 font-mono text-xs font-semibold tracking-[.16em] text-ac">
        {eyebrow}
      </Reveal>
      <Reveal
        as="h2"
        className="mb-7 text-[clamp(28px,4vw,42px)] font-bold leading-[1.1] tracking-[-.02em]"
      >
        {title}
      </Reveal>
    </>
  )
}
