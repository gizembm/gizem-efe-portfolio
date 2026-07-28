import { useEffect, useRef } from 'react'

export default function AnimatedBackground() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame
    let points = []

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.max(32, Math.min(72, Math.floor(window.innerWidth / 22)))
      points = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.3 + 0.45,
      }))
    }

    function draw() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      const maxDistance = window.innerWidth < 640 ? 90 : 125

      points.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < -10 || p.x > window.innerWidth + 10) p.vx *= -1
        if (p.y < -10 || p.y > window.innerHeight + 10) p.vy *= -1
      })

      for (let i = 0; i < points.length; i += 1) {
        const a = points[i]
        ctx.beginPath()
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(109, 225, 255, 0.34)'
        ctx.fill()

        for (let j = i + 1; j < points.length; j += 1) {
          const b = points[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < maxDistance) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(123, 97, 255, ${0.1 * (1 - d / maxDistance)})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }
      }

      if (!reduce) frame = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <canvas ref={ref} className="fixed inset-0 -z-20 opacity-80" aria-hidden="true" />
}
