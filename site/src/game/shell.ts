/**
 * The shared card every game sits inside: a status label, a reset control, the
 * game body, and one polite live region for results. Keeping this here means a
 * game module only describes its own board and rules.
 */
export interface GameShell {
  card: HTMLDivElement
  body: HTMLDivElement
  status: HTMLSpanElement
  note: HTMLParagraphElement
  reset: HTMLButtonElement
}

export function createShell(root: HTMLElement, status = '', note = ''): GameShell {
  const card = document.createElement('div')
  card.className = 'game'
  card.innerHTML = `
    <div class="game__bar">
      <span class="game__label" data-status></span>
      <button class="game__reset" type="button" data-reset>Reset</button>
    </div>
    <div class="game__body"></div>
    <p class="game__note" role="status" aria-live="polite" aria-atomic="true"></p>
  `

  root.append(card)

  const shell: GameShell = {
    card,
    body: card.querySelector('.game__body') as HTMLDivElement,
    status: card.querySelector('[data-status]') as HTMLSpanElement,
    note: card.querySelector('.game__note') as HTMLParagraphElement,
    reset: card.querySelector('[data-reset]') as HTMLButtonElement,
  }

  shell.status.textContent = status
  shell.note.textContent = note

  return shell
}
