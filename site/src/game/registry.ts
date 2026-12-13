import { games as meta } from '@/data/games'
import type { GameModule } from './types'

/**
 * Slug → module loader. Each entry becomes its own chunk, so a visit only
 * downloads the game actually being played.
 */
const loaders: Record<string, () => Promise<GameModule>> = {
  'rock-paper-scissors': () => import('./rps'),
  'number-guess': () => import('./number-guess'),
  'tic-tac-toe': () => import('./tic-tac-toe'),
  'memory-match': () => import('./memory-match'),
  'reaction-test': () => import('./reaction-test'),
  simon: () => import('./simon'),
  'typing-test': () => import('./typing-test'),
  'word-scramble': () => import('./word-scramble'),
  'odd-one-out': () => import('./odd-one-out'),
  'math-sprint': () => import('./math-sprint'),
  'lights-out': () => import('./lights-out'),
}

export interface GameEntry {
  slug: string
  name: string
  blurb: string
  load: () => Promise<GameModule>
}

export const games: GameEntry[] = meta.map((game) => ({
  ...game,
  load: loaders[game.slug] as () => Promise<GameModule>,
}))
