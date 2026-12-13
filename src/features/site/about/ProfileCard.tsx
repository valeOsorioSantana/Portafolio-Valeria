import { Reveal } from '@/components/common/Reveal'

interface Props {
  photoUrl: string
  alt: string
  name: string
  role: string
}

/** Tarjeta de presentación: retrato con marco luminoso, nombre y rol. */
export function ProfileCard({ photoUrl, alt, name, role }: Props) {
  return (
    <Reveal className="relative overflow-hidden rounded-[18px] border border-ln bg-card p-5">
      <div
        aria-hidden
        className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,.35),transparent_70%)] blur-xl"
      />
      <div className="relative flex items-center gap-5">
        <div className="shrink-0 rounded-[26px] bg-gradient-to-br from-ac via-ac2 to-ac3 p-[3px] shadow-[0_18px_40px_-20px_var(--ac2)]">
          <img
            src={photoUrl}
            alt={alt}
            width={112}
            height={112}
            loading="lazy"
            className="h-28 w-28 rounded-[23px] bg-white object-cover object-top"
          />
        </div>
        <div className="min-w-0">
          <p className="text-lg font-bold leading-tight">{name}</p>
          <p className="mt-1 font-mono text-xs font-semibold tracking-wide text-ac">{role}</p>
        </div>
      </div>
    </Reveal>
  )
}
