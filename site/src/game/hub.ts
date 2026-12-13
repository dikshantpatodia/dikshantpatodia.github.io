import { games } from './registry'
import { ensureGameStyles } from './style'
import { pick } from './utils'

/**
 * The games page stage. React renders the page shell, the catalogue, and the
 * random CTA; this module owns the currently mounted game and listens for
 * clicks on the catalogue cards and the CTA, so the page works without any
 * per-card React state (and without game code in the initial bundle).
 */
export function mountHub(stage: HTMLElement): () => void {
  let disposed = false
  let current: string | null = null
  let token = 0
  let ready = false
  let cleanup: (() => void) | null = null

  const randomSlug = (): string => {
    const options = games.filter((game) => game.slug !== current)
    return pick(options.length > 0 ? options : games).slug
  }

  const play = (slug: string, scroll: boolean) => {
    if (disposed) return

    const entry = games.find((game) => game.slug === slug)
    if (!entry) return

    void ensureGameStyles().then(() => {
      if (disposed) return

      if (!ready) {
        stage.innerHTML = `
          <div class="hub-stage">
            <div class="hub-stage__head">
              <span class="game__label">Now playing</span>
              <h2 class="hub-stage__title" tabindex="-1" data-title></h2>
              <p class="hub-stage__blurb" data-blurb></p>
            </div>
            <div class="hub-stage__slot" data-slot></div>
            <div class="hub-stage__foot">
              <button class="cta" type="button" data-another-game>
                Another game <span aria-hidden="true">→</span>
              </button>
              <a class="hub-stage__all" href="#all-games">All games <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        `
        ready = true
      }

      current = entry.slug
      history.replaceState(null, '', `#${entry.slug}`)
      const title = stage.querySelector<HTMLElement>('[data-title]') as HTMLElement
      const blurb = stage.querySelector<HTMLElement>('[data-blurb]') as HTMLElement
      const slotHost = stage.querySelector<HTMLElement>('[data-slot]') as HTMLElement

      title.textContent = entry.name
      blurb.textContent = entry.blurb

      const request = ++token
      void entry.load().then(({ mount }) => {
        if (disposed || request !== token) return
        cleanup?.()
        const slot = document.createElement('div')
        slotHost.replaceChildren(slot)
        cleanup = mount(slot) ?? null
      })

      if (scroll) {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        title.focus({ preventScroll: true })
        stage.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
      }
    })
  }

  const onDocumentClick = (event: MouseEvent) => {
    const target = event.target
    if (!(target instanceof Element)) return

    if (target.closest('[data-random-game]') || target.closest('[data-another-game]')) {
      event.preventDefault()
      play(randomSlug(), true)
      return
    }

    const card = target.closest<HTMLAnchorElement>('[data-game]')
    if (!card) return

    event.preventDefault()
    const slug = card.dataset.game
    if (!slug) return

    history.replaceState(null, '', `#${slug}`)
    play(slug, true)
  }

  const onHashChange = () => {
    const slug = window.location.hash.replace(/^#/, '')
    if (games.some((game) => game.slug === slug)) play(slug, false)
  }

  document.addEventListener('click', onDocumentClick)
  window.addEventListener('hashchange', onHashChange)

  const initial = window.location.hash.replace(/^#/, '')
  const known = games.some((game) => game.slug === initial)
  play(known ? initial : randomSlug(), false)

  return () => {
    disposed = true
    token += 1
    cleanup?.()
    document.removeEventListener('click', onDocumentClick)
    window.removeEventListener('hashchange', onHashChange)
  }
}
