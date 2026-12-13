import { createShell } from './shell'
import { randInt } from './utils'

const SIZE = 3
const COUNT = SIZE * SIZE

export function mount(root: HTMLElement): void {
  const shell = createShell(root, '0 moves', 'Turn every square off. Each tap flips its neighbours.')

  shell.body.innerHTML = `
    <div class="lights" role="group" aria-label="Lights out board">
      ${Array.from(
        { length: COUNT },
        (_, index) =>
          `<button class="lights__cell" type="button" data-cell="${index}" aria-pressed="false" aria-label="Square ${index + 1}"></button>`,
      ).join('')}
    </div>
  `

  const cells = [...shell.body.querySelectorAll<HTMLButtonElement>('[data-cell]')]

  let state: boolean[] = Array<boolean>(COUNT).fill(false)
  let moves = 0
  let solved = false

  const toggle = (index: number) => {
    const row = Math.floor(index / SIZE)
    const column = index % SIZE
    const targets = [index]

    if (row > 0) targets.push(index - SIZE)
    if (row < SIZE - 1) targets.push(index + SIZE)
    if (column > 0) targets.push(index - 1)
    if (column < SIZE - 1) targets.push(index + 1)

    targets.forEach((target) => {
      state[target] = !state[target]
    })
  }

  const render = () => {
    cells.forEach((cell, index) => {
      const on = Boolean(state[index])
      cell.classList.toggle('is-on', on)
      cell.setAttribute('aria-pressed', on ? 'true' : 'false')
    })

    if (!solved && moves > 0 && state.every((on) => !on)) {
      solved = true
      shell.status.textContent = 'Solved'
      shell.note.innerHTML = `Solved in <strong>${moves}</strong> moves.`
      return
    }

    if (!solved) shell.status.textContent = `${moves} ${moves === 1 ? 'move' : 'moves'}`
  }

  const deal = () => {
    state = Array<boolean>(COUNT).fill(false)
    moves = 0
    solved = false

    const taps = randInt(5, 8)
    for (let index = 0; index < taps; index += 1) toggle(randInt(0, COUNT - 1))
    if (state.every((on) => !on)) toggle(randInt(0, COUNT - 1))

    render()
  }

  cells.forEach((cell, index) => {
    cell.addEventListener('click', () => {
      if (solved) return
      moves += 1
      toggle(index)
      render()
    })
  })

  shell.reset.addEventListener('click', () => {
    shell.note.textContent = 'Turn every square off. Each tap flips its neighbours.'
    deal()
  })

  deal()
}
