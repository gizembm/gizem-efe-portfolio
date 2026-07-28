import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

const LINKS = [
  { href: '#egitim', label: 'Eğitim' },
  { href: '#deneyim', label: 'Deneyim' },
  { href: '#beceriler', label: 'Yetkinlikler' },
  { href: '#projeler', label: 'Projeler' },
  { href: '#iletisim', label: 'İletişim' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 28 })

  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#070a13]/70 backdrop-blur-xl">
      <motion.div className="absolute bottom-0 left-0 h-px w-full origin-left bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400" style={{ scaleX: progress }} />
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-mono text-sm font-semibold tracking-wide">gizem<span className="text-cyan-300">.</span>efe</a>
        <ul className="hidden items-center gap-7 text-xs text-slate-300 md:flex">
          {LINKS.map((link) => <li key={link.href}><a href={link.href} className="transition hover:text-cyan-300">{link.label}</a></li>)}
        </ul>
        <button onClick={() => setOpen((v) => !v)} className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 md:hidden" aria-label="Menüyü aç veya kapat">{open ? '×' : '☰'}</button>
      </nav>
      {open && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="border-t border-white/5 bg-[#070a13]/95 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4 text-sm text-slate-300">
            {LINKS.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
          </div>
        </motion.div>
      )}
    </header>
  )
}
