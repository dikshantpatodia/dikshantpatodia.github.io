import { useEffect, useRef } from 'react'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { games } from '@/data/games'

/**
 * The games hub. The catalogue is ordinary prerendered markup; the stage and
 * the vanilla game engine are loaded on mount, and the engine listens for
 * clicks on the cards and the random CTA.
 */
export function GamesPage() {
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    let cancelled = false
    let dispose: (() => void) | undefined

    void import('@/game/hub').then(({ mountHub }) => {
      if (cancelled || !stageRef.current) return
      dispose = mountHub(stageRef.current)
    })

    return () => {
      cancelled = true
      dispose?.()
    }
  }, [])

  return (
    <div className="wrap games">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Games' }]} />

      <header className="page-head">
        <span className="eyebrow">Games</span>
        <h1 className="page-head__title">Small games for a short break.</h1>
        <p className="page-head__lede">
          {games.length} tiny games, no downloads and no accounts. Everything runs in the browser —
          play one picked at random, or choose from the list.
        </p>
        <button className="cta" type="button" data-random-game>
          Play a random game <span aria-hidden="true">→</span>
        </button>
      </header>

      <div className="hub__stage" ref={stageRef}>
        <p className="hub__loading">Loading a game…</p>
        <noscript>
          <p className="hub__loading">The games need JavaScript enabled.</p>
        </noscript>
      </div>

      <h2 className="hub__heading" id="all-games">
        All {games.length} games
      </h2>
      <ul className="hub__grid" aria-labelledby="all-games">
        {games.map((game) => (
          <li key={game.slug}>
            <a className="hub__card" href={`#${game.slug}`} data-game={game.slug}>
              <span className="hub__name">{game.name}</span>
              <span className="hub__blurb">{game.blurb}</span>
              <span className="hub__action">
                Play <span aria-hidden="true">→</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
