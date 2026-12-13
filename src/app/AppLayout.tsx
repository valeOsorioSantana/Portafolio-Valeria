import { lazy, Suspense, useEffect, useState } from 'react'
import { Navigate, useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { canUse3D } from '@/hooks/useWebGL'

/** El 3D es opcional y se carga diferido: el sitio nunca depende de él. */
const DeskPage = lazy(() => import('@/pages/DeskPage'))

export function AppLayout() {
  const { pathname } = useLocation()
  const outlet = useOutlet()
  const [desk3d] = useState(canUse3D)
  const [deskMounted, setDeskMounted] = useState(false)

  useEffect(() => {
    if (pathname === '/' && desk3d) setDeskMounted(true)
  }, [pathname, desk3d])

  if (pathname === '/' && !desk3d) return <Navigate to="/portafolio" replace />

  return (
    <>
      {deskMounted && (
        <Suspense fallback={null}>
          <DeskPage />
        </Suspense>
      )}
      <AnimatePresence>
        {pathname === '/portafolio' && (
          <motion.div
            key="site"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
          >
            {outlet}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
