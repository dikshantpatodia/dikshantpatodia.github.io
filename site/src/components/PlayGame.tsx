import { useEffect, useRef } from 'react'
import { SectionHead } from './ui/SectionHead'

/**
 * Home page games section. The game engine is vanilla DOM in `src/game/` and is
 * imported only when the section approaches the viewport, so neither its
 * JavaScript nor its CSS is part of the initial page load.
 */
export function PlayGame() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = mountRef.current
    if (!node) return

    let cancelled = false

    const load = () => {
      void import('../game/feature')
        .then(({ mountFeature }) => {
          if (!cancelled) mountFeature(node)
        })
        .catch(() => {
          // Leave the placeholder in place; the page still works without it.
        })
    }

    if (typeof IntersectionObserver === 'undefined') {
      load()
      return
    }

    // Start fetching before the section is visible, so the game is ready by
    // the time it is scrolled into view.
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        load()
      },
      { rootMargin: '400px 0px' },
    )

    observer.observe(node)

    return () => {
      cancelled = true
      observer.disconnect()
    }
  }, [])

  return (
    <section className="section wrap" id="play" aria-labelledby="play-title">
      <SectionHead
        index="05"
        label="Games"
        titleId="play-title"
        title={<>A minute away from the code.</>}
        lede="One of eleven small, dependency-free games, picked at random on every visit."
      />

      <div className="play">
        <div className="play__mount" ref={mountRef}>
          <noscript>
            <p className="play__fallback">The games need JavaScript enabled.</p>
          </noscript>
        </div>
      </div>
    </section>
  )
}
