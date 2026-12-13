import { createContext, useContext } from 'react'
import type { SectionId } from '@/config/sections'

export const SiteNavContext = createContext<(id: SectionId) => void>(() => {})
export const useSiteNav = () => useContext(SiteNavContext)
