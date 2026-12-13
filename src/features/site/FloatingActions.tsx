import { ScrollTopButton } from './ScrollTopButton'
import { WhatsappButton } from './WhatsappButton'

/** Botones fijos de la esquina inferior derecha: volver arriba y WhatsApp. */
export function FloatingActions({ showTop, onTop }: { showTop: boolean; onTop: () => void }) {
  return (
    <div className="fixed bottom-5 right-5 z-[8] flex flex-col items-end gap-3">
      <ScrollTopButton showTop={showTop} onTop={onTop} />
      <WhatsappButton />
    </div>
  )
}
