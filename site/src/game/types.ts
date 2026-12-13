/** Every game module exports the same tiny contract. */
export interface GameModule {
  /** Mounts the game; returns a cleanup for timers/listeners when swapped out. */
  mount: (root: HTMLElement) => void | (() => void)
}
