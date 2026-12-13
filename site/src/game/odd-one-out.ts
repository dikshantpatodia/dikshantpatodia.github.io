import { createShell } from './shell'
import { randInt } from './utils'

const SIZE = 16

export function mount(root: HTMLElement): void {
  const shell = createShell(root, 'Streak 0', 'One square is a shade off. Find it.')

  shell.body.innerHTML = `
    <div class="odd__grid" role="group" aria-label="Odd one out grid">
      ${Array.from(
        { length: SIZE },
        (_, index) =>
          `<button class="odd__tile" type="button" data-tile="${index}" aria-label="Square ${index + 1}"></button>`,
      ).join('')}
    </div>
  `

  const tiles = [...shell.body.querySelectorAll<HTMLButtonElement>('[data-tile]')]

  let streak = 0
  let round = 1
  let odd = 0

  const deal = () => {
    const spread = Math.max(2, 11 - round)
    const base = randInt(28, 44)
    const lighter = Math.random() < 0.5
    const oddLightness = Math.min(92, Math.max(8, base + (lighter ? spread : -spread)))
    const baseColour = `hsl(0 0% ${base}%)`
    const oddColour = `hsl(0 0% ${oddLightness}%)`

    odd = randInt(0, SIZE - 1)
    tiles.forEach((tile, index) => {
      tile.style.background = index === odd ? oddColour : baseColour
    })
  }

  tiles.forEach((tile, index) => {
    tile.addEventListener('click', () => {
      if (index === odd) {
        streak += 1
        round += 1
        shell.status.textContent = `Streak ${streak}`
        shell.note.textContent = 'Found it. Next grid.'
        deal()
        return
      }

      const missed = odd + 1
      streak = 0
      round = 1
      shell.status.textContent = 'Streak 0'
      shell.note.textContent = `Missed — it was square ${missed}. New grid.`
      deal()
    })
  })

  shell.reset.addEventListener('click', () => {
    streak = 0
    round = 1
    shell.status.textContent = 'Streak 0'
    shell.note.textContent = 'One square is a shade off. Find it.'
    deal()
  })

  deal()
}
