import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { currentTheme, subscribeTheme, toggleTheme, type Theme } from '@/lib/theme'

/**
 * Header control that flips between light and dark. The icon is chosen in CSS
 * from `html[data-theme]`, so the server-rendered markup stays identical and
 * hydration cannot disagree with the bootstrap script.
 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null)

  useEffect(() => {
    const sync = () => setTheme(currentTheme())
    sync()
    return subscribeTheme(sync)
  }, [])

  const label =
    theme === 'dark'
      ? 'Switch to light theme'
      : theme === 'light'
        ? 'Switch to dark theme'
        : 'Toggle colour theme'

  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={label} title={label}>
      <Sun className="theme-toggle__sun" size={16} aria-hidden="true" />
      <Moon className="theme-toggle__moon" size={16} aria-hidden="true" />
    </button>
  )
}
