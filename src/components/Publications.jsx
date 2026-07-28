import { motion } from 'framer-motion'
import Reveal from './Reveal'

const publications = [
  {
    year: '2026',
    type: 'IEEE Konferans Bildirisi',
    title:
      'Development of a Deep Learning–Based Object Detection Model Optimized for Edge Devices Using Thermal Imaging Data',
    authors: 'Gizem Efe · Pakize Erdoğmuş',
    venue:
      '5th International Informatics and Software Engineering Conference (IISEC)',
    pages: '479–484',
    doi: '10.1109/IISEC69317.2026.11418465',
    href: 'https://doi.org/10.1109/IISEC69317.2026.11418465',
    tags: ['Computer Vision', 'Thermal Imaging', 'Edge AI'],
  },
]

export default function Publications() {
  return (
    <section id="yayinlar" className="section-shell relative">
      <div className="section-glow section-glow-purple" aria-hidden="true" />

      <Reveal>
        <div className="section-heading">
          <span>06</span>
          <div>
            <p>Akademik çalışmalar</p>
            <h2>Yayınlar</h2>
          </div>
        </div>
        <p className="section-intro">
          Bilgisayarlı görü, termal görüntüleme ve uç cihazlarda çalışan yapay
          zekâ sistemleri üzerine yürüttüğüm akademik çalışmalar.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5">
        {publications.map((publication, index) => (
          <Reveal key={publication.doi} delay={index * 0.08}>
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              className="publication-card group"
            >
              <div className="publication-card-glow" aria-hidden="true" />

              <div className="relative z-10 grid gap-7 lg:grid-cols-[140px_1fr_auto] lg:items-start">
                <div>
                  <span className="publication-year">{publication.year}</span>
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8491a8]">
                    {publication.type}
                  </p>
                </div>

                <div>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {publication.tags.map((tag) => (
                      <span key={tag} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="max-w-3xl text-xl font-semibold leading-snug text-[#f5f8ff] transition group-hover:text-[#9beeff] sm:text-2xl">
                    {publication.title}
                  </h3>

                  <p className="mt-4 text-sm text-[#b5bfd0]">
                    {publication.authors}
                  </p>
                  <p className="mt-2 max-w-3xl text-sm leading-7 text-[#8390a5]">
                    {publication.venue}, {publication.pages}, IEEE.
                  </p>
                </div>

                <a
                  href={publication.href}
                  target="_blank"
                  rel="noreferrer"
                  className="publication-link"
                  aria-label="Yayını DOI üzerinden aç"
                >
                  <span>Makaleyi aç</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div className="relative z-10 mt-7 flex items-center gap-3 border-t border-white/[0.07] pt-5 font-mono text-xs text-[#718097]">
                <span className="h-2 w-2 rounded-full bg-[#73e8ff] shadow-[0_0_14px_#73e8ff]" />
                DOI: {publication.doi}
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
