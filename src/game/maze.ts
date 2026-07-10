export const TILE = {
  ROAD: 0,
  WALL: 1,
  START: 2,
  GOAL: 3,
} as const

/** Larger maze for full-screen play */
export const MAZE: number[][] = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 2, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
  [1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1],
  [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 3, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
]

export const COLS = MAZE[0].length
export const ROWS = MAZE.length

export const COLORS = {
  skyTop: '#c8e6f5',
  skyBottom: '#e8f4e8',
  grass: '#8bc98a',
  grassDark: '#6aad69',
  road: '#e8e0d4',
  roadEdge: '#c9bfb0',
  roadDash: '#f5c842',
  wall: '#331391',
  wallDark: '#1f2b7b',
  wallRoof: '#e96914',
  tree: '#00c0a3',
  treeDark: '#009e86',
  trunk: '#8b5a2b',
  booth: '#f27420',
  fountain: '#5ec4e8',
  player: '#e96914',
  playerHead: '#f27420',
  goalGlow: 'rgba(233, 105, 20, 0.45)',
  flagRed: '#e74c3c',
  flagTeal: '#00c0a3',
  flagPurple: '#331391',
}

export type WallDecor = 'building' | 'tree' | 'booth' | 'fountain'

export function wallDecor(row: number, col: number): WallDecor {
  const n = (row * 17 + col * 13) % 10
  if (n < 4) return 'building'
  if (n < 7) return 'tree'
  if (n < 9) return 'booth'
  return 'fountain'
}

export function isWalkable(row: number, col: number): boolean {
  if (row < 0 || col < 0 || row >= ROWS || col >= COLS) return false
  const tile = MAZE[row][col]
  return tile === TILE.ROAD || tile === TILE.START || tile === TILE.GOAL
}

export function findTile(target: number): { row: number; col: number } {
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      if (MAZE[row][col] === target) return { row, col }
    }
  }
  return { row: 1, col: 1 }
}

export function tileCenter(row: number, col: number, tileSize: number, offsetX: number, offsetY: number) {
  return {
    x: offsetX + col * tileSize + tileSize / 2,
    y: offsetY + row * tileSize + tileSize / 2,
  }
}

export function collides(
  x: number,
  y: number,
  radius: number,
  tileSize: number,
  offsetX: number,
  offsetY: number,
): boolean {
  const minCol = Math.floor((x - radius - offsetX) / tileSize)
  const maxCol = Math.floor((x + radius - offsetX) / tileSize)
  const minRow = Math.floor((y - radius - offsetY) / tileSize)
  const maxRow = Math.floor((y + radius - offsetY) / tileSize)

  for (let row = minRow; row <= maxRow; row++) {
    for (let col = minCol; col <= maxCol; col++) {
      if (!isWalkable(row, col)) return true
    }
  }
  return false
}

export function tryMove(
  x: number,
  y: number,
  vx: number,
  vy: number,
  radius: number,
  tileSize: number,
  offsetX: number,
  offsetY: number,
): { x: number; y: number } {
  let nx = x + vx
  if (!collides(nx, y, radius, tileSize, offsetX, offsetY)) x = nx

  let ny = y + vy
  if (!collides(x, ny, radius, tileSize, offsetX, offsetY)) y = ny

  return { x, y }
}

export function reachedGoal(
  x: number,
  y: number,
  tileSize: number,
  offsetX: number,
  offsetY: number,
): boolean {
  const goal = findTile(TILE.GOAL)
  const center = tileCenter(goal.row, goal.col, tileSize, offsetX, offsetY)
  const dx = x - center.x
  const dy = y - center.y
  return Math.hypot(dx, dy) < tileSize * 0.38
}

export function isRoadNeighbor(row: number, col: number): boolean {
  return (
    isWalkable(row - 1, col) ||
    isWalkable(row + 1, col) ||
    isWalkable(row, col - 1) ||
    isWalkable(row, col + 1)
  )
}
