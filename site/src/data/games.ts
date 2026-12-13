/**
 * The games catalogue.
 *
 * Kept as plain data so the home page, the games hub, and the shell can share
 * one list without pulling any game code into the initial bundle. The vanilla
 * loaders live in `src/game/registry.ts`.
 */
export interface GameMeta {
  /** Stable id, also used as a hash target on the games page. */
  slug: string
  name: string
  /** One line for cards and the stage header. */
  blurb: string
}

export const games: GameMeta[] = [
  {
    slug: 'rock-paper-scissors',
    name: 'Rock, paper, scissors',
    blurb: 'The classic. Best of nothing in particular.',
  },
  {
    slug: 'number-guess',
    name: 'Number guess',
    blurb: 'Find the number between 1 and 100.',
  },
  {
    slug: 'tic-tac-toe',
    name: 'Tic-tac-toe',
    blurb: 'Three in a row against a simple opponent.',
  },
  {
    slug: 'memory-match',
    name: 'Memory match',
    blurb: 'Turn over cards and pair them up.',
  },
  {
    slug: 'reaction-test',
    name: 'Reaction test',
    blurb: 'Measure how quickly you react.',
  },
  {
    slug: 'simon',
    name: 'Simon',
    blurb: 'Repeat the sequence, one step longer each round.',
  },
  {
    slug: 'typing-test',
    name: 'Typing test',
    blurb: 'Type a sentence, get your words per minute.',
  },
  {
    slug: 'word-scramble',
    name: 'Word scramble',
    blurb: 'Unscramble the letters before you give up.',
  },
  {
    slug: 'odd-one-out',
    name: 'Odd one out',
    blurb: 'Spot the square that is a shade off.',
  },
  {
    slug: 'math-sprint',
    name: 'Math sprint',
    blurb: 'As many sums as you can in 45 seconds.',
  },
  {
    slug: 'lights-out',
    name: 'Lights out',
    blurb: 'Turn every square off. Each tap flips neighbours.',
  },
]

export const gameCount = games.length
