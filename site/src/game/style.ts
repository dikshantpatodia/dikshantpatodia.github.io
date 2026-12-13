import gamesCssUrl from './games.css?url'

/**
 * Attaches the games stylesheet on first use. The project builds with
 * `cssCodeSplit: false`, so importing the CSS normally would fold it into the
 * page's main stylesheet; this keeps it in its own asset and out of the
 * critical path.
 */
let stylesReady: Promise<void> | null = null

export function ensureGameStyles(): Promise<void> {
  if (stylesReady) return stylesReady

  stylesReady = new Promise((resolve) => {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = gamesCssUrl
    link.dataset.gamesCss = ''
    link.addEventListener('load', () => resolve(), { once: true })
    link.addEventListener('error', () => resolve(), { once: true })
    document.head.append(link)
  })

  return stylesReady
}
