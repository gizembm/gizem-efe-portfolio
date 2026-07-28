import { useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'

const LINKS = [
  {
    label: 'E-posta',
    value: 'efegizem562@gmail.com',
    href: 'mailto:efegizem562@gmail.com',
    icon: '✦',
    description: 'Proje, araştırma ve iş birliği için',
    copyable: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/gizembm',
    href: 'https://github.com/gizembm',
    icon: '</>',
    description: 'Kaynak kodlarımı ve projelerimi inceleyin',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/gizem-efe',
    href: 'https://www.linkedin.com/in/gizem-efe-334a31260/',
    icon: 'in',
    description: 'Akademik ve profesyonel yolculuğumu takip edin',
  },
]

function ContactCard({ link }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy(event) {
    event.preventDefault()
    event.stopPropagation()
    try {
      await navigator.clipboard.writeText(link.value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = link.href
    }
  }

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.22 }}
      className="contact-card group"
    >
      <a
        href={link.href}
        target={link.href.startsWith('http') ? '_blank' : undefined}
        rel="noreferrer"
        className="block min-w-0 flex-1"
      >
        <div className="contact-icon" aria-hidden="true">
          {link.icon}
        </div>

        <div className="min-w-0">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#738198]">
          {link.label}
        </p>
        <h3 className="mt-2 truncate text-base font-medium text-[#f3f7ff] transition group-hover:text-[#8deaff]">
          {link.value}
        </h3>
          <p className="mt-2 text-sm leading-6 text-[#8491a5]">
            {link.description}
          </p>
        </div>
      </a>

      <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4 font-mono text-xs">
        <span className="text-[#8ceaff]">
          {link.copyable && copied ? 'Kopyalandı ✓' : 'Bağlantıyı aç'}
        </span>
        {link.copyable ? (
          <button
            type="button"
            onClick={handleCopy}
            className="contact-copy-button"
            aria-label="E-posta adresini kopyala"
          >
            Kopyala
          </button>
        ) : (
          <span className="text-[#8ceaff] transition group-hover:translate-x-1">↗</span>
        )}
      </div>
    </motion.div>
  )
}

export default function Contact() {
  return (
    <section id="iletisim" className="section-shell relative pb-10">
      <div className="section-glow section-glow-cyan" aria-hidden="true" />

      <Reveal>
        <div className="contact-hero">
          <div className="contact-hero-grid" aria-hidden="true" />
          <div className="relative z-10 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#78e8ff]">
              Birlikte üretelim
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              Yeni projelere ve araştırma iş birliklerine açığım.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#9ba7ba]">
              Bilgisayarlı görü, derin öğrenme, nesne tespiti veya Edge AI
              alanlarında konuşmak için benimle iletişime geçebilirsiniz.
            </p>
            <a
              href="mailto:efegizem562@gmail.com"
              className="primary-button mt-7"
            >
              E-posta gönder <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {LINKS.map((link, index) => (
          <Reveal key={link.label} delay={index * 0.08}>
            <ContactCard link={link} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2}>
        <footer className="mt-14 flex flex-col gap-3 border-t border-white/[0.06] pt-6 font-mono text-[11px] text-[#59667a] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Gizem Efe</p>
        </footer>
      </Reveal>
    </section>
  )
}
