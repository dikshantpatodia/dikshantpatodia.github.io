/**
 * Light/dark theme state.
 *
 * The first paint is handled by the inline script in `index.html` so the page
 * never flashes the wrong palette. This module keeps the toggle, the system
 * preference, and other tabs in sync after hydration.
 */
export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'
const DARK_BG = '#15130e'
const LIGHT_BG = '#f6f4ef'

const listeners = new Set<() => void>()

function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark'
}

function storedTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return isTheme(value) ? value : null
  } catch {
    return null
  }
}

/** The theme currently applied to the document. */
export function currentTheme(): Theme {
  const applied = document.documentElement.dataset.theme
  if (isTheme(applied)) return applied
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light'
}

function paint(theme: Theme) {
  const root = document.documentElement
  root.dataset.theme = theme
  root.style.colorScheme = theme
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', theme === 'dark' ? DARK_BG : LIGHT_BG)
  for (const listener of listeners) listener()
}

/** Applies a theme, optionally remembering it as the visitor's choice. */
export function setTheme(theme: Theme, persist = true) {
  paint(theme)
  if (!persist) return
  try {
    window.localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Storage can be unavailable (private mode, blocked cookies); the theme
    // still applies for this page view.
  }
}

export function toggleTheme() {
  setTheme(currentTheme() === 'dark' ? 'light' : 'dark')
}

/** Subscribes to theme changes; returns an unsubscribe function. */
export function subscribeTheme(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/**
 * Wires up the listeners that the inline bootstrap cannot install. Call once,
 * on the client, before rendering.
 */
export function initTheme() {
  if (typeof window === 'undefined') return

  // Normalise `data-theme` even if the inline script was skipped (for example
  // when the page is opened without JavaScript from the inline bootstrap).
  paint(currentTheme())

  window
    .matchMedia(DARK_QUERY)
    .addEventListener('change', (event) => {
      // An explicit choice always wins; otherwise follow the operating system.
      if (storedTheme()) return
      setTheme(event.matches ? 'dark' : 'light', false)
    })

  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY || !isTheme(event.newValue)) return
    setTheme(event.newValue, false)
  })
}
