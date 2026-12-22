import { createContext, useContext } from 'react'

export const SiteContext = createContext(null)

/** The site's content, and whether the person looking at it is the owner. */
export const useSite = () => useContext(SiteContext)
