import { gameCount } from '@/data/games'
import { games, type GameEntry } from './registry'
import { ensureGameStyles } from './style'
import { pick } from './utils'

/**
 * The home page feature: one game, chosen at random on every visit, with a
 * one-click way to see another and a link to the full catalogue.
 */
export function mountFeature(root: HTMLElement): void {
  void ensureGameStyles().then(() => {
    root.innerHTML = `
      <div class="play-card">
        <div class="play-card__head">
          <span class="game__label">Random pick</span>
          <h3 class="play-card__title" aria-live="polite" data-title></h3>
          <p class="play-card__blurb" data-blurb></p>
        </div>
        <div class="play-card__stage" data-stage></div>
        <div class="play-card__foot">
          <button class="cta" type="button" data-another>
            Play another game <span aria-hidden="true">→</span>
          </button>
          <a class="play-card__all" href="/games/">All ${gameCount} games</a>
        </div>
      </div>
    `

    const title = root.querySelector<HTMLElement>('[data-title]') as HTMLElement
    const blurb = root.querySelector<HTMLElement>('[data-blurb]') as HTMLElement
    const stage = root.querySelector<HTMLElement>('[data-stage]') as HTMLElement
    const another = root.querySelector<HTMLButtonElement>('[data-another]') as HTMLButtonElement

    let current: string | null = null
    let token = 0
    let cleanup: (() => void) | null = null

    const show = (entry: GameEntry) => {
      current = entry.slug
      title.textContent = entry.name
      blurb.textContent = entry.blurb

      const request = ++token
      void entry.load().then(({ mount }) => {
        if (request !== token) return
        cleanup?.()
        const slot = document.createElement('div')
        stage.replaceChildren(slot)
        cleanup = mount(slot) ?? null
      })
    }

    another.addEventListener('click', () => {
      const options = games.filter((game) => game.slug !== current)
      show(pick(options.length > 0 ? options : games))
    })

    show(pick(games))
  })
}
