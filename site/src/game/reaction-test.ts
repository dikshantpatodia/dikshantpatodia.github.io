import { createShell } from './shell'
import { randInt } from './utils'

type State = 'idle' | 'waiting' | 'ready'

export function mount(root: HTMLElement) {
  const shell = createShell(root, 'Ready', 'Click start, wait for black, then click.')

  shell.body.innerHTML = '<button class="game__pad" type="button" data-pad>Start</button>'
  const pad = shell.body.querySelector<HTMLButtonElement>('[data-pad]') as HTMLButtonElement

  let state: State = 'idle'
  let timer: number | null = null
  let startedAt = 0
  let run = 0

  const clearTimer = () => {
    if (timer !== null) {
      window.clearTimeout(timer)
      timer = null
    }
  }

  const setPad = (label: string, next: State) => {
    pad.textContent = label
    pad.dataset.mode = next
  }

  const start = () => {
    run += 1
    const current = run
    clearTimer()
    state = 'waiting'
    setPad('Wait…', 'waiting')
    shell.status.textContent = 'Wait'
    shell.note.textContent = 'Wait for black, then click.'

    timer = window.setTimeout(() => {
      if (current !== run) return
      timer = null
      state = 'ready'
      startedAt = performance.now()
      setPad('Click!', 'ready')
      shell.status.textContent = 'Now'
    }, randInt(1000, 3000))
  }

  pad.addEventListener('click', () => {
    if (state === 'idle') {
      start()
      return
    }

    if (state === 'waiting') {
      run += 1
      clearTimer()
      state = 'idle'
      setPad('Start', 'idle')
      shell.status.textContent = 'Too soon'
      shell.note.textContent = 'Too soon. Wait for the prompt.'
      return
    }

    const milliseconds = Math.round(performance.now() - startedAt)
    state = 'idle'
    setPad('Start again', 'idle')
    shell.status.textContent = `${milliseconds} ms`
    shell.note.innerHTML = `You took <strong>${milliseconds} ms</strong>.`
  })

  shell.reset.addEventListener('click', () => {
    run += 1
    clearTimer()
    state = 'idle'
    setPad('Start', 'idle')
    shell.status.textContent = 'Ready'
    shell.note.textContent = 'Click start, wait for black, then click.'
  })

  return () => {
    run += 1
    clearTimer()
  }
}
