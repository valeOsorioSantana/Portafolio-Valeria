import { createBrowserRouter } from 'react-router-dom'
import { PortfolioPage } from '@/pages/PortfolioPage'
import { NotFound } from '@/pages/NotFound'
import { AppLayout } from './AppLayout'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: null },
      { path: 'portafolio', element: <PortfolioPage /> },
    ],
  },
  { path: '*', element: <NotFound /> },
])
