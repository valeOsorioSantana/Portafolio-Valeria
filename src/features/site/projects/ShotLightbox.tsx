import * as Dialog from '@radix-ui/react-dialog'
import { useTranslation } from 'react-i18next'

export interface Shot {
  src: string
  caption: string
}

/** Vista ampliada de una captura: la imagen completa, sin recortes. */
export function ShotLightbox({ shot, onClose }: { shot: Shot | null; onClose: () => void }) {
  const { t } = useTranslation()
  return (
    <Dialog.Root open={!!shot} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-[rgba(8,3,18,.88)] backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-[71] flex max-h-[94vh] w-[calc(100%-24px)] max-w-[1280px] -translate-x-1/2 -translate-y-1/2 flex-col gap-3 overflow-hidden rounded-[18px] border border-[rgba(168,85,247,.3)] bg-[#140b28] p-3 shadow-[0_40px_80px_-30px_#000] sm:p-4"
        >
          <Dialog.Close
            aria-label={t('a11y.close')}
            className="absolute right-4 top-4 z-10 grid h-9 w-9 cursor-pointer place-items-center rounded-[10px] border border-ln bg-[rgba(8,3,18,.75)] text-[15px] text-tx"
          >
            ✕
          </Dialog.Close>
          {shot && (
            <div className="min-h-0 flex-1 overflow-auto rounded-xl bg-black/40">
              <img
                src={shot.src}
                alt={shot.caption}
                className="mx-auto block max-h-[80vh] w-auto max-w-full object-contain"
              />
            </div>
          )}
          <Dialog.Title className="px-1 pb-1 text-[17px] font-bold tracking-tight">
            {shot?.caption}
          </Dialog.Title>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
