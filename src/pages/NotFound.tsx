import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export function NotFound() {
  const { t } = useTranslation()
  return (
    <main className="grid h-full place-items-center bg-bg text-center">
      <div>
        <h1 className="mb-4 text-3xl font-bold">{t('notFound.title')}</h1>
        <Link className="text-ac underline" to="/">
          {t('notFound.cta')}
        </Link>
      </div>
    </main>
  )
}
