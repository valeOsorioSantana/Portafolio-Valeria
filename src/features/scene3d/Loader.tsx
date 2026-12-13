import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAppStore } from '@/store/useAppStore'
import { cn } from '@/lib'

/** Pantalla de carga con barra y botón START. */
export function Loader({ onStart }: { onStart: () => void }) {
  const { t } = useTranslation('scene')
  const mode = useAppStore((s) => s.mode)
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setPct((p) => Math.min(100, p + 3 + Math.random() * 7)), 90)
    return () => clearInterval(id)
  }, [])

  const ready = pct >= 100
  return (
    <div
      className={cn(
        'fixed inset-0 z-50 grid place-items-center bg-[radial-gradient(circle_at_50%_40%,#101a38,#050914_70%)] text-center transition-opacity duration-700',
        mode !== 'loading' && 'pointer-events-none opacity-0',
      )}
    >
      <div>
        <h1 className="mb-[18px] font-mono text-sm font-semibold tracking-[.18em] text-[var(--cy)]">
          {ready ? t('loader.ready') : `${t('loader.loading')} ${Math.floor(pct)}%`}
        </h1>
        <div className="mx-auto mb-[22px] h-1 w-[260px] overflow-hidden rounded bg-[#13203f]">
          <div
            className="h-full bg-gradient-to-r from-[var(--cy)] to-ac2"
            style={{ width: `${pct}%` }}
          />
        </div>
        <button
          type="button"
          onClick={onStart}
          className={cn(
            'cursor-pointer rounded-[10px] border-0 bg-ac2 px-[30px] py-3 font-mono text-[13px] font-semibold tracking-[.2em] text-white transition duration-500 hover:brightness-110',
            ready ? 'opacity-100' : 'pointer-events-none opacity-0',
          )}
        >
          {t('loader.start')}
        </button>
        <p className="mt-4 text-xs text-[#8a98b3]">{t('loader.tip')}</p>
        <Link to="/portafolio" className="mt-2 inline-block text-xs text-ac underline">
          {t('loader.skip')}
        </Link>
      </div>
    </div>
  )
}
