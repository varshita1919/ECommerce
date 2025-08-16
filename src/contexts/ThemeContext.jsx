import React, { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext()
export const useTheme = () => useContext(ThemeContext)

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => {
    try {
      const raw = localStorage.getItem('theme_v1')
      return raw ? JSON.parse(raw) : false
    } catch {
      return false
    }
  })

  useEffect(() => {
    localStorage.setItem('theme_v1', JSON.stringify(dark))
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
  }, [dark])

  const toggle = () => setDark(d => !d)
  return <ThemeContext.Provider value={{ dark, toggle }}>{children}</ThemeContext.Provider>
}
