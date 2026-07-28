import { useEffect, useRef } from 'react'

const IRONBOW = ['#0B0E14', '#3A2E6E', '#5B4B8F', '#C2477C', '#FF7A45', '#FFA33F', '#FFD23F']

function hashSeed(str) {
  let h = 1779033703 ^ str.length
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353)
    h = (h << 13) | (h >>> 19)
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    h ^= h >>> 16
    return (h >>> 0) / 4294967296
  }
}

function lerpColor(hexA, hexB, t) {
  const a = parseInt(hexA.slice(1), 16)
  const b = parseInt(hexB.slice(1), 16)
  const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255
  const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255
  const r = Math.round(ar + (br - ar) * t)
  const g = Math.round(ag + (bg - ag) * t)
  const bl = Math.round(ab + (bb - ab) * t)
  return `rgb(${r},${g},${bl})`
}

function colorAt(t) {
  const clamped = Math.max(0, Math.min(1, t))
  const scaled = clamped * (IRONBOW.length - 1)
  const idx = Math.min(IRONBOW.length - 2, Math.floor(scaled))
  return lerpColor(IRONBOW[idx], IRONBOW[idx + 1], scaled - idx)
}

// Low-resolution generative "thermal signature" — a stand-in for a real
// screenshot, rendered as a handful of drifting heat blobs in the ironbow
// colormap. Deterministic per `seed` so each project keeps a stable look.
export default function ThermalVisual({ seed, className = '' }) {
  const canvasRef = useRef(null)
  const reducedMotion = useRef(false)

  useEffect(() => {
    reducedMotion.current = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const W = 64
    const H = 40
    canvas.width = W
    canvas.height = H

    const rand = hashSeed(seed)
    const blobs = Array.from({ length: 3 + Math.floor(rand() * 2) }, () => ({
      x: rand() * W,
      y: rand() * H,
      r: W * (0.28 + rand() * 0.22),
      speedX: (rand() - 0.5) * 0.15,
      speedY: (rand() - 0.5) * 0.12,
      phase: rand() * Math.PI * 2,
      heat: 0.5 + rand() * 0.5,
    }))

    let raf
    let t = 0

    function draw() {
      const img = ctx.createImageData(W, H)
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          let v = 0
          for (const b of blobs) {
            const bx = b.x + Math.sin(t * b.speedX + b.phase) * 6
            const by = b.y + Math.cos(t * b.speedY + b.phase) * 4
            const d = Math.hypot(x - bx, y - by)
            v += Math.max(0, 1 - d / b.r) * b.heat
          }
          v = Math.min(1, v)
          const c = colorAt(v)
          const [r, g, bl] = c.match(/\d+/g).map(Number)
          const i = (y * W + x) * 4
          img.data[i] = r
          img.data[i + 1] = g
          img.data[i + 2] = bl
          img.data[i + 3] = 255
        }
      }
      ctx.putImageData(img, 0, 0)
      t += 0.02
      if (!reducedMotion.current) raf = requestAnimationFrame(draw)
    }
    draw()

    return () => cancelAnimationFrame(raf)
  }, [seed])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{ imageRendering: 'pixelated' }}
    />
  )
}
