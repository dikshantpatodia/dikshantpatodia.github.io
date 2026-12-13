import { createShell } from './shell'
import { pick } from './utils'

const SENTENCES = [
  'the morning sun slowly lights up the quiet streets',
  'somewhere beyond the clouds the sky is always blue',
  'good things take time and patience makes them sweeter',
  'the sound of rain makes everything feel peaceful',
  'every sunset brings a chance to start again tomorrow',
  'happiness often hides in the smallest moments',
  'a quiet mind can hear what noise tends to hide',
  'the world feels smaller when you share a smile',
  'sometimes doing nothing is exactly what you need',
  'a beautiful journey begins with a single step',
  'fresh flowers make even ordinary days feel special',
  'the stars shine brightest on the darkest nights',
  'a warm cup of coffee makes mornings feel better',
  'little adventures often become the best memories',
  'life becomes lighter when you learn to let go',
  'the best conversations happen without watching the clock',
  'a gentle breeze can make a summer day perfect',
  'some moments are too beautiful to put into words',
  'there is always something new waiting around the corner',
]

export function mount(root: HTMLElement): void {
  const shell = createShell(root, 'Ready', 'Type the sentence exactly as written.')

  shell.body.innerHTML = `
    <p class="type__text" data-text></p>
    <input
      class="game__input type__input"
      type="text"
      autocomplete="off"
      autocapitalize="off"
      spellcheck="false"
      aria-label="Type the sentence"
      data-input
    />
  `

  const text = shell.body.querySelector<HTMLElement>('[data-text]') as HTMLElement
  const input = shell.body.querySelector<HTMLInputElement>('[data-input]') as HTMLInputElement

  let sentence = pick(SENTENCES)
  let startedAt: number | null = null
  let done = false

  const show = () => {
    text.textContent = sentence
    input.value = ''
    startedAt = null
    done = false
    shell.status.textContent = 'Ready'
    shell.note.textContent = 'Type the sentence exactly as written.'
  }

  input.addEventListener('input', () => {
    if (done) return

    if (startedAt === null) startedAt = performance.now()

    if (input.value === sentence) {
      done = true
      const seconds = Math.max((performance.now() - startedAt) / 1000, 0.1)
      const wpm = Math.round(sentence.length / 5 / (seconds / 60))
      shell.status.textContent = `${wpm} wpm`
      shell.note.innerHTML = `<strong>${wpm} wpm</strong> in ${seconds.toFixed(1)}s. Reset for another sentence.`
      return
    }

    shell.status.textContent = `${input.value.length}/${sentence.length}`
  })

  shell.reset.addEventListener('click', () => {
    sentence = pick(SENTENCES)
    show()
    input.focus()
  })

  show()
}
