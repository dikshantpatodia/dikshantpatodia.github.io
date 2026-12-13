import { createShell } from './shell'
import { pick } from './utils'

type Mark = 'X' | 'O'
type Board = (Mark | null)[]

const LINES: Array<[number, number, number]> = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

const winner = (board: Board): Mark | null => {
  for (const [a, b, c] of LINES) {
    const mark = board[a]
    if (mark && mark === board[b] && mark === board[c]) return mark
  }
  return null
}

const free = (board: Board): number[] =>
  board.reduce<number[]>((cells, cell, index) => {
    if (!cell) cells.push(index)
    return cells
  }, [])

/** Win if possible, block if needed, then centre, a corner, or anything. */
const reply = (board: Board): number | null => {
  const options = free(board)
  if (options.length === 0) return null

  for (const mark of ['O', 'X'] as const) {
    for (const index of options) {
      board[index] = mark
      const won = winner(board) === mark
      board[index] = null
      if (won) return index
    }
  }

  if (options.includes(4)) return 4
  const corners = [0, 2, 6, 8].filter((index) => options.includes(index))
  return pick(corners.length > 0 ? corners : options)
}

export function mount(root: HTMLElement): void {
  const shell = createShell(root, 'Your move', 'You are X. Three in a row wins.')

  shell.body.innerHTML = `
    <div class="ttt" role="group" aria-label="Tic-tac-toe board">
      ${Array.from(
        { length: 9 },
        (_, index) =>
          `<button class="ttt__cell" type="button" data-cell="${index}" aria-label="Square ${index + 1}"></button>`,
      ).join('')}
    </div>
  `

  const cells = [...shell.body.querySelectorAll<HTMLButtonElement>('[data-cell]')]

  let board: Board = Array<Mark | null>(9).fill(null)
  let over = false

  const render = () => {
    cells.forEach((cell, index) => {
      const mark = board[index]
      cell.textContent = mark ?? ''
      cell.classList.toggle('is-marked', Boolean(mark))
      cell.disabled = over || Boolean(mark)
    })
  }

  const finish = (message: string) => {
    over = true
    shell.status.textContent = 'Game over'
    shell.note.innerHTML = message
    render()
  }

  const turn = (index: number) => {
    if (over || board[index]) return

    board[index] = 'X'
    render()

    let result = winner(board)
    if (result === 'X') return finish('<strong>You win.</strong>')
    if (free(board).length === 0) return finish('Draw.')

    const answer = reply(board)
    if (answer !== null) board[answer] = 'O'
    render()

    result = winner(board)
    if (result === 'O') return finish('<strong>Computer wins.</strong>')
    if (free(board).length === 0) return finish('Draw.')

    shell.status.textContent = 'Your move'
  }

  shell.body.addEventListener('click', (event) => {
    const target = event.target
    if (!(target instanceof Element)) return
    const cell = target.closest<HTMLButtonElement>('[data-cell]')
    if (!cell || cell.dataset.cell === undefined) return
    turn(Number(cell.dataset.cell))
  })

  shell.reset.addEventListener('click', () => {
    board = Array<Mark | null>(9).fill(null)
    over = false
    shell.status.textContent = 'Your move'
    shell.note.textContent = 'You are X. Three in a row wins.'
    render()
  })
}
