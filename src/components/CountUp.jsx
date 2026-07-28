import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

// Animates a numeric prefix (e.g. "95.8" in "95.8%") from 0 while keeping
// any surrounding text (units, symbols) static.
export default function CountUp({ value, duration = 1.4, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [display, setDisplay] = useState(value)

  const match = String(value).match(/^(-?\d[\d.,]*)(.*)$/)
  const numeric = match ? parseFloat(match[1].replace(',', '.')) : null
  const suffix = match ? match[2] : ''
  const decimals = match && match[1].includes('.') ? match[1].split('.')[1].length : 0

  useEffect(() => {
    if (!inView || numeric === null) return
    let raf
    const start = performance.now()
    function tick(now) {
      const t = Math.min(1, (now - start) / (duration * 1000))
      const eased = 1 - Math.pow(1 - t, 3)
      const current = numeric * eased
      setDisplay(`${current.toFixed(decimals)}${suffix}`)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, numeric, suffix, decimals, duration])

  return (
    <span ref={ref} className={className}>
      {numeric === null ? value : display}
    </span>
  )
}
