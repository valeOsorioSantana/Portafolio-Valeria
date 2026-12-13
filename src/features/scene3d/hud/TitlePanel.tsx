import { useTranslation } from 'react-i18next'

export function TitlePanel() {
  const { t } = useTranslation('scene')
  return (
    <div className="hud-panel absolute left-[18px] top-4 px-3.5 py-2.5">
      <b className="block text-[15px] tracking-[.02em]">{t('title')}</b>
      <span className="font-mono text-[11px] text-[#8a98b3]">{t('subtitle')}</span>
    </div>
  )
}
