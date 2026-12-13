import { createShell } from './shell'
import { shuffle } from './utils'

const SYMBOLS = ['A', 'B', 'C', 'D']

export function mount(root: HTMLElement) {
  const shell = createShell(root, '0 moves', 'Flip two cards to find a pair.')

  shell.body.innerHTML = '<div class="mem" data-board></div>'
  const board = shell.body.querySelector<HTMLDivElement>('[data-board]') as HTMLDivElement

  let cards: string[] = []
  let first: number | null = null
  let locked = false
  let moves = 0
  let matched = 0
  let dealId = 0
  let timer: number | null = null

  const clearTimer = () => {
    if (timer !== null) {
      window.clearTimeout(timer)
      timer = null
    }
  }

  const hide = (index: number) => {
    const card = board.querySelector<HTMLButtonElement>(`[data-card="${index}"]`)
    if (!card) return
    card.classList.remove('is-up')
    card.setAttribute('aria-label', 'Hidden card')
    const face = card.querySelector<HTMLElement>('.mem__face')
    if (face) face.textContent = ''
  }

  const deal = () => {
    dealId += 1
    clearTimer()
    cards = shuffle([...SYMBOLS, ...SYMBOLS])
    board.innerHTML = cards
      .map(
        (_, index) =>
          `<button class="mem__card" type="button" data-card="${index}" aria-label="Hidden card"><span class="mem__face" aria-hidden="true"></span></button>`,
      )
      .join('')
    first = null
    locked = false
    moves = 0
    matched = 0
    shell.status.textContent = '0 moves'
    shell.note.textContent = 'Flip two cards to find a pair.'
  }

  board.addEventListener('click', (event) => {
    const target = event.target
    if (!(target instanceof Element)) return

    const card = target.closest<HTMLButtonElement>('[data-card]')
    if (!card || locked || card.classList.contains('is-up') || card.disabled) return

    const index = Number(card.dataset.card)
    if (Number.isNaN(index)) return

    const symbol = cards[index] ?? ''
    card.classList.add('is-up')
    card.setAttribute('aria-label', `Card ${symbol}`)
    const face = card.querySelector<HTMLElement>('.mem__face')
    if (face) face.textContent = symbol

    if (first === null) {
      first = index
      return
    }

    moves += 1
    shell.status.textContent = `${moves} ${moves === 1 ? 'move' : 'moves'}`
    const previous = first
    first = null

    if (cards[previous] === cards[index]) {
      card.classList.add('is-matched')
      card.disabled = true
      const partner = board.querySelector<HTMLButtonElement>(`[data-card="${previous}"]`)
      partner?.classList.add('is-matched')
      if (partner) partner.disabled = true
      matched += 1
      if (matched === SYMBOLS.length) {
        shell.status.textContent = 'Solved'
        shell.note.innerHTML = `Solved in <strong>${moves}</strong> moves.`
      }
      return
    }

    locked = true
    const current = dealId
    timer = window.setTimeout(() => {
      if (current !== dealId) return
      hide(previous)
      hide(index)
      locked = false
      timer = null
    }, 700)
  })

  shell.reset.addEventListener('click', deal)
  deal()

  return () => {
    dealId += 1
    clearTimer()
  }
}
