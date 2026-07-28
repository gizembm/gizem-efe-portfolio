import { useEffect, useRef } from 'react'

const IRONBOW = ['#3A2E6E', '#5B4B8F', '#C2477C', '#FF7A45', '#FFD23F']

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

// Canvas-based cursor trail rendered in the ironbow thermal palette.
// Points fade and cool from hot (orange/yellow) to cold (violet) over their lifetime.
export default function HeatTrail() {
  const canvasRef = useRef(null)
  const pointsRef = useRef([])
  const reducedMotion = useRef(false)

  useEffect(() => {
    reducedMotion.current = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (reducedMotion.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf

    function resize() {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }
    resize()
    window.addEventListener('resize', resize)

    function handleMove(e) {
      const rect = canvas.getBoundingClientRect()
      pointsRef.current.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        life: 1,
      })
      if (pointsRef.current.length > 60) pointsRef.current.shift()
    }
    canvas.addEventListener('mousemove', handleMove)

    function draw() {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight)
      pointsRef.current.forEach((p) => {
        const radius = 18 * p.life
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius)
        const c = colorAt(p.life)
        grad.addColorStop(0, c)
        grad.addColorStop(1, 'transparent')
        ctx.globalAlpha = p.life * 0.5
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
        ctx.fill()
        p.life -= 0.02
      })
      ctx.globalAlpha = 1
      pointsRef.current = pointsRef.current.filter((p) => p.life > 0)
      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', handleMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-auto absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  )
}
