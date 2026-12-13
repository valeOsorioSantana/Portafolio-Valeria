import { Trans } from 'react-i18next'

const b = <b className="font-semibold text-[var(--cy)]" />

export function HintPanel() {
  return (
    <div className="hud-panel absolute right-[18px] top-[18px] xl:bottom-[18px] xl:top-auto px-3.5 py-2.5 font-mono text-[11px] leading-[1.5] text-[#8a98b3] max-md:hidden">
      <Trans i18nKey="hintDrag" ns="scene" components={{ b }} />
      <br />
      <Trans i18nKey="hintClick" ns="scene" components={{ b }} />
    </div>
  )
}
