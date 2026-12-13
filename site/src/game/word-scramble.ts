import { createShell } from './shell'
import { pick, shuffle } from './utils'

const WORDS = [
  'browser',
  'render',
  'layout',
  'module',
  'bundle',
  'cache',
  'client',
  'server',
  'stream',
  'canvas',
  'token',
  'event',
  'query',
  'route',
  'state',
  'worker',
  'schema',
  'deploy',
  'static',
  'access',
]

const scramble = (word: string): string => {
  const letters = word.split('')
  let candidate = word

  for (let attempt = 0; attempt < 12 && candidate === word; attempt += 1) {
    shuffle(letters)
    candidate = letters.join('')
  }

  return candidate === word ? letters.reverse().join('') : candidate
}

export function mount(root: HTMLElement): void {
  const shell = createShell(root, 'Solved 0', 'Unscramble the word.')

  shell.body.innerHTML = `
    <p class="scramble__word" data-word></p>
    <form class="game__row" data-form>
      <input
        class="game__input"
        type="text"
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
        aria-label="Your answer"
        data-input
      />
      <button class="game__btn game__btn--solid" type="submit">Check</button>
    </form>
  `

  const wordElement = shell.body.querySelector<HTMLElement>('[data-word]') as HTMLElement
  const form = shell.body.querySelector<HTMLFormElement>('[data-form]') as HTMLFormElement
  const input = shell.body.querySelector<HTMLInputElement>('[data-input]') as HTMLInputElement

  let word = ''
  let solved = 0

  const next = (focus: boolean) => {
    word = pick(WORDS)
    wordElement.textContent = scramble(word).toUpperCase()
    input.value = ''
    if (focus) input.focus()
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault()

    if (input.value.trim().toLowerCase() === word) {
      solved += 1
      shell.status.textContent = `Solved ${solved}`
      shell.note.textContent = 'Correct. Next word.'
      next(true)
      return
    }

    shell.note.textContent = 'Not quite — try again.'
    input.select()
  })

  shell.reset.addEventListener('click', () => {
    solved = 0
    shell.status.textContent = 'Solved 0'
    shell.note.textContent = 'Unscramble the word.'
    next(true)
  })

  next(false)
}
