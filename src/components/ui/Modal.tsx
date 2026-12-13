import type { ReactNode } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { useTranslation } from 'react-i18next'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  /** Elemento padre donde montar el portal (mantiene variables CSS y z-index del sitio). */
  container?: HTMLElement | null
}

export function Modal({ open, onClose, title, children, container }: ModalProps) {
  const { t } = useTranslation()
  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal container={container ?? undefined}>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-[rgba(8,3,18,.78)] backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-[61] max-h-[88vh] w-[calc(100%-40px)] max-w-[640px] -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-[22px] border border-[rgba(168,85,247,.3)] bg-[#140b28] p-[34px] shadow-[0_40px_80px_-30px_#000] [.hc_&]:bg-black"
        >
          <Dialog.Title className="mb-1 mt-1.5 pr-10 text-[27px] font-bold tracking-tight">
            {title}
          </Dialog.Title>
          <Dialog.Close
            aria-label={t('a11y.close')}
            className="absolute right-4 top-3.5 grid h-[34px] w-[34px] place-items-center rounded-[9px] border border-ln text-[15px] text-tx"
          >
            ✕
          </Dialog.Close>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
