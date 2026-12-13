import { createShell } from './shell'
import { randInt } from './utils'

const DURATION = 45

export function mount(root: HTMLElement) {
  const shell = createShell(root, 'Ready', `${DURATION} seconds. Answer as many as you can.`)

  shell.body.innerHTML = `
    <div class="game__score">
      <span class="game__stat">
        <span class="game__stat-label">Score</span>
        <span class="game__stat-num" data-score>0</span>
      </span>
      <span class="game__vs" aria-hidden="true">·</span>
      <span class="game__stat game__stat--right">
        <span class="game__stat-num" data-time>${DURATION}</span>
        <span class="game__stat-label">Seconds</span>
      </span>
    </div>
    <div class="math__question" data-question></div>
    <form class="game__row" data-form>
      <input
        class="game__input"
        type="text"
        inputmode="numeric"
        autocomplete="off"
        aria-label="Answer"
        data-input
      />
      <button class="game__btn game__btn--solid" type="submit">Go</button>
    </form>
  `

  const scoreElement = shell.body.querySelector<HTMLElement>('[data-score]') as HTMLElement
  const timeElement = shell.body.querySelector<HTMLElement>('[data-time]') as HTMLElement
  const questionElement = shell.body.querySelector<HTMLElement>('[data-question]') as HTMLElement
  const form = shell.body.querySelector<HTMLFormElement>('[data-form]') as HTMLFormElement
  const input = shell.body.querySelector<HTMLInputElement>('[data-input]') as HTMLInputElement

  let answer = 0
  let score = 0
  let remaining = DURATION
  let started = false
  let over = false
  let timer: number | null = null

  const ask = () => {
    const multiply = Math.random() < 0.5
    const a = multiply ? randInt(2, 12) : randInt(2, 40)
    const b = multiply ? randInt(2, 12) : randInt(2, 40)
    answer = multiply ? a * b : a + b
    questionElement.textContent = `${a} ${multiply ? '×' : '+'} ${b} =`
  }

  const stop = () => {
    if (timer !== null) {
      window.clearInterval(timer)
      timer = null
    }
  }

  const finish = () => {
    over = true
    started = false
    stop()
    input.disabled = true
    questionElement.textContent = ''
    shell.status.textContent = 'Time'
    shell.note.innerHTML = `Time. You scored <strong>${score}</strong>.`
  }

  const start = () => {
    if (started || over) return
    started = true
    shell.status.textContent = 'Go'
    timer = window.setInterval(() => {
      remaining -= 1
      timeElement.textContent = String(remaining)
      if (remaining <= 0) finish()
    }, 1000)
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    if (over) return

    if (input.value.trim() === '') return

    start()
    const value = Number(input.value)

    if (value === answer) {
      score += 1
      scoreElement.textContent = String(score)
      ask()
      input.value = ''
      return
    }

    shell.note.textContent = 'Not quite — try again.'
    input.select()
  })

  shell.reset.addEventListener('click', () => {
    stop()
    answer = 0
    score = 0
    remaining = DURATION
    started = false
    over = false
    input.disabled = false
    input.value = ''
    scoreElement.textContent = '0'
    timeElement.textContent = String(DURATION)
    shell.status.textContent = 'Ready'
    shell.note.textContent = `${DURATION} seconds. Answer as many as you can.`
    ask()
  })

  ask()

  return stop
}
