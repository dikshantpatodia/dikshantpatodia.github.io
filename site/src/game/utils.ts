/** Small random helpers shared by the games. */

export const randInt = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min

export const pick = <T>(items: readonly T[]): T =>
  items[Math.floor(Math.random() * items.length)] ?? (items[0] as T)

/** Fisher–Yates, in place. */
export function shuffle<T>(items: T[]): T[] {
  for (let index = items.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1))
    const a = items[index] as T
    const b = items[other] as T
    items[index] = b
    items[other] = a
  }
  return items
}
