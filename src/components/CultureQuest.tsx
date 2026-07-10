import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { eventConfig } from '../data/event'
import {
  COLORS,
  COLS,
  findTile,
  isWalkable,
  MAZE,
  reachedGoal,
  ROWS,
  TILE,
  tileCenter,
  tryMove,
  wallDecor,
  type WallDecor,
} from '../game/maze'

const LOGO_SRC = '/assets/global_village/logo2.webp'
const GOAL_IMG = new Image()
GOAL_IMG.src = LOGO_SRC

const TOP_HUD_MOBILE = 96
const TOP_HUD_DESKTOP = 88
const BOTTOM_HUD_MOBILE = 152
const BOTTOM_HUD_DESKTOP = 56
const SWIPE_THRESHOLD = 14

type Direction = 'up' | 'down' | 'left' | 'right'

const KEY_TO_DIR: Record<string, Direction> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  w: 'up',
  W: 'up',
  s: 'down',
  S: 'down',
  a: 'left',
  A: 'left',
  d: 'right',
  D: 'right',
}

function drawSky(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const grad = ctx.createLinearGradient(0, 0, 0, h)
  grad.addColorStop(0, COLORS.skyTop)
  grad.addColorStop(0.55, COLORS.skyBottom)
  grad.addColorStop(1, COLORS.grass)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, w, h)
}

function drawCloud(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, alpha: number) {
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.fillStyle = '#fff'
  const r = 18 * scale
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.arc(x + r * 0.9, y - r * 0.3, r * 0.75, 0, Math.PI * 2)
  ctx.arc(x + r * 1.7, y, r * 0.85, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

function drawGrassPatch(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.fillStyle = COLORS.grassDark
  ctx.beginPath()
  ctx.ellipse(x, y, size, size * 0.5, 0, 0, Math.PI * 2)
  ctx.fill()
}

function drawBuilding(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  const pad = size * 0.08
  ctx.fillStyle = COLORS.wallDark
  ctx.fillRect(x + pad, y + pad, size - pad * 2, size - pad * 2)
  ctx.fillStyle = COLORS.wall
  ctx.fillRect(x + pad * 2, y + pad * 2, size - pad * 4, size - pad * 4)
  ctx.fillStyle = COLORS.wallRoof
  ctx.beginPath()
  ctx.moveTo(x + pad, y + pad * 2)
  ctx.lineTo(x + size / 2, y)
  ctx.lineTo(x + size - pad, y + pad * 2)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = 'rgba(255,255,255,0.3)'
  ctx.fillRect(x + size * 0.22, y + size * 0.38, size * 0.16, size * 0.14)
  ctx.fillRect(x + size * 0.58, y + size * 0.38, size * 0.16, size * 0.14)
}

function drawTree(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number) {
  ctx.fillStyle = COLORS.trunk
  ctx.fillRect(cx - size * 0.07, cy + size * 0.05, size * 0.14, size * 0.28)
  ctx.fillStyle = COLORS.treeDark
  ctx.beginPath()
  ctx.arc(cx, cy, size * 0.36, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = COLORS.tree
  ctx.beginPath()
  ctx.arc(cx, cy - size * 0.08, size * 0.26, 0, Math.PI * 2)
  ctx.fill()
}

function drawBooth(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.fillStyle = COLORS.booth
  ctx.fillRect(x + size * 0.12, y + size * 0.35, size * 0.76, size * 0.5)
  ctx.fillStyle = COLORS.wallRoof
  ctx.beginPath()
  ctx.moveTo(x + size * 0.08, y + size * 0.38)
  ctx.lineTo(x + size / 2, y + size * 0.12)
  ctx.lineTo(x + size * 0.92, y + size * 0.38)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = COLORS.flagPurple
  ctx.fillRect(x + size * 0.78, y + size * 0.18, size * 0.04, size * 0.28)
  ctx.fillStyle = COLORS.flagTeal
  ctx.beginPath()
  ctx.moveTo(x + size * 0.82, y + size * 0.2)
  ctx.lineTo(x + size * 0.98, y + size * 0.28)
  ctx.lineTo(x + size * 0.82, y + size * 0.36)
  ctx.closePath()
  ctx.fill()
}

function drawFountain(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number) {
  ctx.fillStyle = '#b0b0b8'
  ctx.beginPath()
  ctx.ellipse(cx, cy + size * 0.15, size * 0.32, size * 0.14, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = COLORS.fountain
  ctx.beginPath()
  ctx.ellipse(cx, cy + size * 0.1, size * 0.24, size * 0.1, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(cx, cy - size * 0.1)
  ctx.quadraticCurveTo(cx + 4, cy - size * 0.35, cx, cy - size * 0.45)
  ctx.stroke()
}

function drawWallDecor(ctx: CanvasRenderingContext2D, decor: WallDecor, x: number, y: number, size: number) {
  const cx = x + size / 2
  const cy = y + size / 2
  drawGrassPatch(ctx, cx, cy + size * 0.2, size * 0.35)

  switch (decor) {
    case 'building':
      drawBuilding(ctx, x, y, size)
      break
    case 'tree':
      drawTree(ctx, cx, cy, size)
      break
    case 'booth':
      drawBooth(ctx, x, y, size)
      break
    case 'fountain':
      drawFountain(ctx, cx, cy, size)
      break
  }
}

function drawRoad(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, row: number, col: number) {
  ctx.fillStyle = COLORS.roadEdge
  ctx.fillRect(x, y, size, size)
  ctx.fillStyle = COLORS.road
  ctx.fillRect(x + 2, y + 2, size - 4, size - 4)

  const hasH = isWalkable(row, col - 1) || isWalkable(row, col + 1)
  const hasV = isWalkable(row - 1, col) || isWalkable(row + 1, col)

  ctx.strokeStyle = COLORS.roadDash
  ctx.lineWidth = Math.max(1.5, size * 0.06)
  ctx.setLineDash([size * 0.12, size * 0.1])

  if (hasH && !hasV) {
    ctx.beginPath()
    ctx.moveTo(x, y + size / 2)
    ctx.lineTo(x + size, y + size / 2)
    ctx.stroke()
  } else if (hasV && !hasH) {
    ctx.beginPath()
    ctx.moveTo(x + size / 2, y)
    ctx.lineTo(x + size / 2, y + size)
    ctx.stroke()
  }

  ctx.setLineDash([])

  if ((row + col) % 5 === 0) {
    ctx.fillStyle = 'rgba(233,105,20,0.12)'
    ctx.beginPath()
    ctx.arc(x + size / 2, y + size / 2, 2, 0, Math.PI * 2)
    ctx.fill()
  }
}

function drawStartMarker(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
) {
  const cx = x + size / 2
  ctx.fillStyle = COLORS.flagTeal
  ctx.fillRect(cx - 1, y + size * 0.15, 2, size * 0.45)
  ctx.fillStyle = COLORS.flagRed
  ctx.beginPath()
  ctx.moveTo(cx + 1, y + size * 0.15)
  ctx.lineTo(cx + size * 0.28, y + size * 0.28)
  ctx.lineTo(cx + 1, y + size * 0.4)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = 'rgba(0,0,0,0.55)'
  ctx.font = `bold ${Math.max(9, size * 0.16)}px sans-serif`
  ctx.textAlign = 'center'
  ctx.fillText('START', cx, y + size * 0.78)
}

function drawGoal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  time: number,
) {
  const cx = x + size / 2
  const cy = y + size / 2
  const pulse = 0.88 + Math.sin(time * 0.004) * 0.12

  ctx.fillStyle = COLORS.goalGlow
  ctx.beginPath()
  ctx.arc(cx, cy, size * 0.58 * pulse, 0, Math.PI * 2)
  ctx.fill()

  const flags = [COLORS.flagPurple, COLORS.flagTeal, COLORS.flagRed, COLORS.wallRoof]
  flags.forEach((color, i) => {
    const angle = (i / flags.length) * Math.PI * 2 + time * 0.001
    const fx = cx + Math.cos(angle) * size * 0.42
    const fy = cy + Math.sin(angle) * size * 0.28
    ctx.fillStyle = '#888'
    ctx.fillRect(fx - 1, fy - size * 0.2, 2, size * 0.22)
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(fx + 1, fy - size * 0.18)
    ctx.lineTo(fx + size * 0.18, fy - size * 0.1)
    ctx.lineTo(fx + 1, fy - size * 0.02)
    ctx.closePath()
    ctx.fill()
  })

  ctx.strokeStyle = COLORS.player
  ctx.lineWidth = 2
  ctx.setLineDash([5, 4])
  ctx.strokeRect(x + 5, y + 5, size - 10, size - 10)
  ctx.setLineDash([])

  if (GOAL_IMG.complete) {
    const imgSize = size * 0.62
    ctx.drawImage(GOAL_IMG, cx - imgSize / 2, cy - imgSize / 2, imgSize, imgSize)
  }

  ctx.fillStyle = 'rgba(0,0,0,0.5)'
  ctx.font = `bold ${Math.max(9, size * 0.14)}px sans-serif`
  ctx.textAlign = 'center'
  ctx.fillText('GV EVENT', cx, y + size * 0.92)
}

function drawMaze(
  ctx: CanvasRenderingContext2D,
  canvasW: number,
  canvasH: number,
  tileSize: number,
  offsetX: number,
  offsetY: number,
  time: number,
) {
  drawSky(ctx, canvasW, canvasH)

  drawCloud(ctx, canvasW * 0.12 + Math.sin(time * 0.0006) * 20, canvasH * 0.08, 1.1, 0.55)
  drawCloud(ctx, canvasW * 0.72 + Math.sin(time * 0.0004) * 15, canvasH * 0.05, 0.9, 0.45)
  drawCloud(ctx, canvasW * 0.45 + Math.sin(time * 0.0005) * 12, canvasH * 0.12, 0.7, 0.35)

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const tile = MAZE[row][col]
      const x = offsetX + col * tileSize
      const y = offsetY + row * tileSize

      if (tile === TILE.WALL) {
        drawWallDecor(ctx, wallDecor(row, col), x, y, tileSize)
      } else {
        drawRoad(ctx, x, y, tileSize, row, col)
        if (tile === TILE.START) drawStartMarker(ctx, x, y, tileSize)
        if (tile === TILE.GOAL) drawGoal(ctx, x, y, tileSize, time)
      }
    }
  }
}

function drawPlayer(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dir: Direction,
  radius: number,
) {
  ctx.save()
  ctx.translate(x, y)

  const angle =
    dir === 'up' ? -Math.PI / 2 : dir === 'down' ? Math.PI / 2 : dir === 'left' ? Math.PI : 0
  ctx.rotate(angle)

  ctx.fillStyle = 'rgba(0,0,0,0.18)'
  ctx.beginPath()
  ctx.ellipse(1, radius + 3, radius * 0.75, radius * 0.28, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = COLORS.player
  ctx.beginPath()
  ctx.ellipse(0, radius * 0.15, radius * 0.55, radius * 0.78, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = COLORS.playerHead
  ctx.beginPath()
  ctx.arc(0, -radius * 0.5, radius * 0.45, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#fff'
  ctx.beginPath()
  ctx.arc(radius * 0.14, -radius * 0.58, radius * 0.12, 0, Math.PI * 2)
  ctx.fill()

  ctx.restore()
}

export default function CultureQuest() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [won, setWon] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [size, setSize] = useState({ width: 0, height: 0 })

  const gameRef = useRef({
    playerX: 0,
    playerY: 0,
    direction: 'down' as Direction,
    keys: new Set<string>(),
    touchDir: null as Direction | null,
    swipeOrigin: null as { x: number; y: number } | null,
    tileSize: 32,
    offsetX: 0,
    offsetY: 0,
    playerRadius: 8,
    moveSpeed: 2.5,
    initialized: false,
  })

  const topHud = isMobile ? TOP_HUD_MOBILE : TOP_HUD_DESKTOP
  const bottomHud = isMobile ? BOTTOM_HUD_MOBILE : BOTTOM_HUD_DESKTOP

  const resetGame = useCallback(() => {
    const g = gameRef.current
    const start = findTile(TILE.START)
    g.direction = 'down'
    g.keys.clear()
    g.touchDir = null
    g.swipeOrigin = null
    g.initialized = false
    setWon(false)

    if (g.tileSize > 0) {
      const center = tileCenter(start.row, start.col, g.tileSize, g.offsetX, g.offsetY)
      g.playerX = center.x
      g.playerY = center.y
      g.initialized = true
    }
  }, [])

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)')
    const narrow = window.matchMedia('(max-width: 767px)')
    const update = () => setIsMobile(coarse.matches || narrow.matches)
    update()
    coarse.addEventListener('change', update)
    narrow.addEventListener('change', update)
    return () => {
      coarse.removeEventListener('change', update)
      narrow.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const updateSize = () => {
      setSize({ width: section.clientWidth, height: section.clientHeight })
    }

    updateSize()
    const observer = new ResizeObserver(updateSize)
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (size.width === 0 || size.height === 0) return

    const canvas = canvasRef.current
    if (!canvas) return

    const dpr = window.devicePixelRatio || 1
    canvas.width = size.width * dpr
    canvas.height = size.height * dpr
    canvas.style.width = `${size.width}px`
    canvas.style.height = `${size.height}px`

    const playH = size.height - topHud - bottomHud
    const g = gameRef.current
    g.tileSize = Math.floor(Math.min(size.width / COLS, playH / ROWS))
    g.offsetX = (size.width - COLS * g.tileSize) / 2
    g.offsetY = topHud + (playH - ROWS * g.tileSize) / 2
    g.playerRadius = Math.max(6, g.tileSize * 0.22)
    g.moveSpeed = Math.max(2.2, g.tileSize * (isMobile ? 0.1 : 0.09))

    if (!g.initialized) {
      const start = findTile(TILE.START)
      const center = tileCenter(start.row, start.col, g.tileSize, g.offsetX, g.offsetY)
      g.playerX = center.x
      g.playerY = center.y
      g.initialized = true
    }

    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    let frameId = 0
    let running = true

    const loop = (time: number) => {
      if (!running) return

      const activeDir = g.touchDir ?? [...g.keys].map((k) => KEY_TO_DIR[k]).find(Boolean)

      if (activeDir && !won) {
        g.direction = activeDir
        const vx = activeDir === 'left' ? -g.moveSpeed : activeDir === 'right' ? g.moveSpeed : 0
        const vy = activeDir === 'up' ? -g.moveSpeed : activeDir === 'down' ? g.moveSpeed : 0
        const next = tryMove(
          g.playerX,
          g.playerY,
          vx,
          vy,
          g.playerRadius,
          g.tileSize,
          g.offsetX,
          g.offsetY,
        )
        g.playerX = next.x
        g.playerY = next.y

        if (reachedGoal(g.playerX, g.playerY, g.tileSize, g.offsetX, g.offsetY)) {
          setWon(true)
        }
      }

      ctx.clearRect(0, 0, size.width, size.height)
      drawMaze(ctx, size.width, size.height, g.tileSize, g.offsetX, g.offsetY, time)
      drawPlayer(ctx, g.playerX, g.playerY, g.direction, g.playerRadius)

      frameId = requestAnimationFrame(loop)
    }

    frameId = requestAnimationFrame(loop)
    return () => {
      running = false
      cancelAnimationFrame(frameId)
    }
  }, [size, won, bottomHud, topHud, isMobile])

  useEffect(() => {
    if (!isMobile) return

    const section = sectionRef.current
    if (!section) return

    const dirFromSwipe = (dx: number, dy: number): Direction | null => {
      if (Math.abs(dx) < SWIPE_THRESHOLD && Math.abs(dy) < SWIPE_THRESHOLD) return null
      if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? 'right' : 'left'
      return dy > 0 ? 'down' : 'up'
    }

    const onTouchStart = (e: TouchEvent) => {
      if (won) return
      const target = e.target as HTMLElement
      if (target.closest('[data-game-control]')) return

      const touch = e.touches[0]
      gameRef.current.swipeOrigin = { x: touch.clientX, y: touch.clientY }
    }

    const onTouchMove = (e: TouchEvent) => {
      if (won || !gameRef.current.swipeOrigin) return
      const touch = e.touches[0]
      const dx = touch.clientX - gameRef.current.swipeOrigin.x
      const dy = touch.clientY - gameRef.current.swipeOrigin.y
      const dir = dirFromSwipe(dx, dy)
      if (dir) {
        e.preventDefault()
        gameRef.current.touchDir = dir
      }
    }

    const onTouchEnd = () => {
      if (!gameRef.current.swipeOrigin) return
      gameRef.current.swipeOrigin = null
      gameRef.current.touchDir = null
    }

    section.addEventListener('touchstart', onTouchStart, { passive: true })
    section.addEventListener('touchmove', onTouchMove, { passive: false })
    section.addEventListener('touchend', onTouchEnd)
    section.addEventListener('touchcancel', onTouchEnd)

    return () => {
      section.removeEventListener('touchstart', onTouchStart)
      section.removeEventListener('touchmove', onTouchMove)
      section.removeEventListener('touchend', onTouchEnd)
      section.removeEventListener('touchcancel', onTouchEnd)
    }
  }, [isMobile, won])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (KEY_TO_DIR[e.key]) {
        e.preventDefault()
        gameRef.current.keys.add(e.key)
      }
    }
    const onKeyUp = (e: KeyboardEvent) => {
      gameRef.current.keys.delete(e.key)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [])

  const setTouchDir = (dir: Direction | null) => {
    gameRef.current.touchDir = dir
  }

  return (
    <section
      ref={sectionRef}
      id="game"
      className="relative h-[100dvh] min-h-[100dvh] w-full touch-none overflow-hidden overscroll-none"
      aria-label="Road to Global Village game"
    >
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" aria-hidden />

      {/* Top HUD — does not cover maze play area */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-gv-purple/85 via-gv-purple/50 to-transparent px-4 pb-6 pt-20 text-center md:pt-24">
        <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-gv-teal">
          Mini Game
        </p>
        <h2 className="gv-section-title text-xl text-white sm:text-2xl md:text-4xl">Road to Global Village</h2>
        <p className="mx-auto mt-1 hidden max-w-md text-sm text-white/80 sm:block">
          Guide the traveler through the city to the GV event
        </p>
      </div>

      {/* Bottom HUD — controls sit below maze */}
      {!won && (
        <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-gv-dark/80 via-gv-dark/40 to-transparent px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-10">
          {isMobile ? (
            <div className="mx-auto flex max-w-lg items-end justify-between gap-3">
              <div data-game-control className="grid shrink-0 grid-cols-3 gap-2">
                <div />
                <DPadButton label="↑" onPress={() => setTouchDir('up')} onRelease={() => setTouchDir(null)} />
                <div />
                <DPadButton label="←" onPress={() => setTouchDir('left')} onRelease={() => setTouchDir(null)} />
                <DPadButton label="↓" onPress={() => setTouchDir('down')} onRelease={() => setTouchDir(null)} />
                <DPadButton label="→" onPress={() => setTouchDir('right')} onRelease={() => setTouchDir(null)} />
              </div>
              <div className="min-w-0 flex-1 text-right">
                <p className="text-xs leading-relaxed text-white/70">
                  Swipe on the maze or use the pad
                </p>
                <button
                  type="button"
                  onClick={resetGame}
                  className="pointer-events-auto mt-2 text-sm font-semibold text-gv-teal hover:underline"
                >
                  Restart
                </button>
              </div>
            </div>
          ) : (
            <div className="mx-auto flex max-w-2xl items-center justify-between text-sm text-white/75">
              <span>Arrow keys or WASD to move</span>
              <button
                type="button"
                onClick={resetGame}
                className="pointer-events-auto font-semibold text-gv-teal hover:underline"
              >
                Restart maze
              </button>
            </div>
          )}
        </div>
      )}

      {/* Win overlay — full screen */}
      <AnimatePresence>
        {won && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 flex items-center justify-center bg-gv-purple/88 p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="w-full max-w-md rounded-3xl border border-white/20 bg-white/10 p-8 text-center shadow-2xl backdrop-blur-md"
            >
              <img src={LOGO_SRC} alt="Global Village" className="mx-auto mb-5 h-24 w-24 object-contain" />
              <h3 className="mb-2 text-2xl font-bold text-white">You made it!</h3>
              <p className="mb-1 text-white/90">You reached Global Village {eventConfig.year}.</p>
              <p className="mb-6 text-sm text-white/75">
                Ready for the real experience? Grab your ticket now.
              </p>
              <div className="flex flex-col gap-3">
                <a href="#register" className="gv-btn-primary w-full">
                  Register Now — {eventConfig.price} {eventConfig.currency}
                </a>
                <button
                  type="button"
                  onClick={resetGame}
                  className="gv-btn-secondary w-full !border-white !text-white hover:!bg-white hover:!text-gv-purple"
                >
                  Play Again
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function DPadButton({
  label,
  onPress,
  onRelease,
}: {
  label: string
  onPress: () => void
  onRelease: () => void
}) {
  return (
    <button
      type="button"
      data-game-control
      className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-white/30 bg-white/15 text-xl font-bold text-white backdrop-blur-sm active:border-gv-orange active:bg-gv-orange sm:h-16 sm:w-16"
      onMouseDown={onPress}
      onMouseUp={onRelease}
      onMouseLeave={onRelease}
      onTouchStart={(e) => {
        e.preventDefault()
        onPress()
      }}
      onTouchEnd={(e) => {
        e.preventDefault()
        onRelease()
      }}
      onTouchCancel={(e) => {
        e.preventDefault()
        onRelease()
      }}
    >
      {label}
    </button>
  )
}
