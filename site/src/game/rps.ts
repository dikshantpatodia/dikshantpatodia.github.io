import { createShell } from './shell'

const MOVES = ['rock', 'paper', 'scissors'] as const
type Move = (typeof MOVES)[number]

const BEATS: Record<Move, Move> = {
  rock: 'scissors',
  paper: 'rock',
  scissors: 'paper',
}

const VERDICT = {
  win: 'You win.',
  lose: 'You lose.',
  draw: 'Draw.',
} as const

const isMove = (value: string | undefined): value is Move =>
  value !== undefined && (MOVES as readonly string[]).includes(value)

const computerMove = (): Move => MOVES[Math.floor(Math.random() * MOVES.length)] ?? 'rock'

const outcome = (player: Move, computer: Move): keyof typeof VERDICT => {
  if (player === computer) return 'draw'
  return BEATS[player] === computer ? 'win' : 'lose'
}

export function mount(root: HTMLElement): void {
  const shell = createShell(root, 'Rock · paper · scissors', 'Pick a move to start.')

  shell.body.innerHTML = `
    <div class="game__score">
      <span class="game__stat">
        <span class="game__stat-label">You</span>
        <span class="game__stat-num" data-you>0</span>
      </span>
      <span class="game__vs" aria-hidden="true">vs</span>
      <span class="game__stat game__stat--right">
        <span class="game__stat-num" data-cpu>0</span>
        <span class="game__stat-label">Computer</span>
      </span>
    </div>
    <div class="game__grid game__grid--3" role="group" aria-label="Choose your move">
      <button class="game__btn" type="button" data-move="rock">Rock</button>
      <button class="game__btn" type="button" data-move="paper">Paper</button>
      <button class="game__btn" type="button" data-move="scissors">Scissors</button>
    </div>
  `

  const youScore = shell.body.querySelector<HTMLElement>('[data-you]') as HTMLElement
  const cpuScore = shell.body.querySelector<HTMLElement>('[data-cpu]') as HTMLElement

  let you = 0
  let cpu = 0

  const render = () => {
    youScore.textContent = String(you)
    cpuScore.textContent = String(cpu)
  }

  const play = (player: Move) => {
    const computer = computerMove()
    const result = outcome(player, computer)

    if (result === 'win') you += 1
    else if (result === 'lose') cpu += 1

    render()
    shell.note.innerHTML = `You played ${player}. Computer played ${computer}. <strong>${VERDICT[result]}</strong>`
  }

  shell.card.addEventListener('click', (event) => {
    const target = event.target
    if (!(target instanceof Element)) return

    const button = target.closest<HTMLButtonElement>('[data-move]')
    if (button && isMove(button.dataset.move)) play(button.dataset.move)
  })

  shell.reset.addEventListener('click', () => {
    you = 0
    cpu = 0
    render()
    shell.note.textContent = 'Pick a move to start.'
  })
}
