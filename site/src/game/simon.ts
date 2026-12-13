import { createShell } from './shell'
import { randInt } from './utils'

export function mount(root: HTMLElement) {
  const shell = createShell(root, 'Round 1', 'Watch the sequence, then repeat it.')

  shell.body.innerHTML = `
    <div class="simon" role="group" aria-label="Simon pads">
      ${[0, 1, 2, 3]
        .map(
          (index) =>
            `<button class="simon__pad" type="button" data-pad="${index}" aria-label="Pad ${index + 1}">${index + 1}</button>`,
        )
        .join('')}
    </div>
  `

  const pads = [...shell.body.querySelectorAll<HTMLButtonElement>('[data-pad]')]

  let sequence: number[] = []
  let cursor = 0
  let locked = true
  let generation = 0
  let timers: number[] = []

  const later = (fn: () => void, delay: number) => {
    const id = window.setTimeout(() => {
      timers = timers.filter((timer) => timer !== id)
      fn()
    }, delay)
    timers.push(id)
  }

  const clearTimers = () => {
    timers.forEach((id) => window.clearTimeout(id))
    timers = []
    pads.forEach((pad) => pad.classList.remove('is-flash'))
  }

  const flash = (index: number) => {
    const pad = pads[index]
    if (!pad) return
    pad.classList.add('is-flash')
    later(() => pad.classList.remove('is-flash'), 300)
  }

  const playback = () => {
    locked = true
    cursor = 0
    const current = generation
    shell.status.textContent = 'Watch'
    shell.note.textContent = 'Watch the sequence, then repeat it.'

    sequence.forEach((step, index) => {
      later(() => {
        if (current === generation) flash(step)
      }, 250 + index * 620)
    })

    later(() => {
      if (current !== generation) return
      locked = false
      shell.status.textContent = 'Your turn'
      shell.note.textContent = 'Your turn.'
    }, 250 + sequence.length * 620)
  }

  const next = () => {
    generation += 1
    sequence.push(randInt(0, 3))
    shell.status.textContent = `Round ${sequence.length}`
    playback()
  }

  const restart = () => {
    generation += 1
    clearTimers()
    sequence = []
    cursor = 0
    locked = true
    next()
  }

  pads.forEach((pad, index) => {
    pad.addEventListener('click', () => {
      if (locked) return

      if (index !== sequence[cursor]) {
        generation += 1
        clearTimers()
        locked = true
        shell.status.textContent = 'Stopped'
        shell.note.innerHTML = `Wrong pad. You reached <strong>${Math.max(sequence.length - 1, 0)}</strong>. Reset to try again.`
        return
      }

      flash(index)
      cursor += 1

      if (cursor === sequence.length) {
        locked = true
        shell.status.textContent = 'Cleared'
        shell.note.textContent = `Round ${sequence.length} cleared.`
        later(next, 700)
      }
    })
  })

  shell.reset.addEventListener('click', restart)
  restart()

  return () => {
    generation += 1
    clearTimers()
  }
}
