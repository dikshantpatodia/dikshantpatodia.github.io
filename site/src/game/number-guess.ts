import { createShell } from './shell'
import { randInt } from './utils'

export function mount(root: HTMLElement): void {
  const shell = createShell(root, '1 – 100', 'I picked a number. Guess it.')

  shell.body.innerHTML = `
    <form class="game__row" data-form>
      <input
        class="game__input"
        type="number"
        inputmode="numeric"
        min="1"
        max="100"
        step="1"
        placeholder="1–100"
        aria-label="Your guess"
        data-guess
      />
      <button class="game__btn game__btn--solid" type="submit">Guess</button>
    </form>
  `

  const form = shell.body.querySelector<HTMLFormElement>('[data-form]') as HTMLFormElement
  const input = shell.body.querySelector<HTMLInputElement>('[data-guess]') as HTMLInputElement

  let target = randInt(1, 100)
  let tries = 0
  let done = false

  const reset = (focus: boolean) => {
    target = randInt(1, 100)
    tries = 0
    done = false
    input.value = ''
    shell.status.textContent = '1 – 100'
    shell.note.textContent = 'I picked a number. Guess it.'
    if (focus) input.focus()
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    if (done) return

    const value = Number(input.value)
    if (!Number.isInteger(value) || value < 1 || value > 100) {
      shell.note.textContent = 'Whole numbers from 1 to 100 only.'
      return
    }

    tries += 1
    shell.status.textContent = `${tries} ${tries === 1 ? 'guess' : 'guesses'}`

    if (value === target) {
      done = true
      shell.note.innerHTML = `Got it in <strong>${tries}</strong> ${tries === 1 ? 'guess' : 'guesses'}.`
      return
    }

    shell.note.textContent = value < target ? 'Too low — try higher.' : 'Too high — try lower.'
    input.select()
  })

  shell.reset.addEventListener('click', () => reset(true))
}
