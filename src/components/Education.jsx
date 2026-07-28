import { motion } from 'framer-motion'
import { education } from '../data/education'
import Reveal from './Reveal'

export default function Education() {
  return (
    <section id="egitim" className="section-shell">
      <Reveal>
        <div className="section-heading"><span>01</span><div><p>Akademik yolculuk</p><h2>Eğitim</h2></div></div>
      </Reveal>
      <div className="space-y-6">
        {education.map((e, i) => (
          <Reveal key={e.degree} delay={i * 0.1}>
            <motion.div
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
              className="relative flex flex-col gap-1 border-l-2 border-base-border pl-5 sm:flex-row sm:items-baseline sm:justify-between"
            >
              <motion.span
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                style={{ originY: 0 }}
                className="absolute -left-0.5 top-0 h-full w-0.5 bg-thermal-orange"
              />
              <div>
                <p className="text-lg font-medium text-text-primary">
                  {e.degree}
                </p>
                <p className="text-sm text-text-secondary">{e.school}</p>
              </div>
              <div className="flex shrink-0 flex-col items-start gap-1 sm:items-end">
                <span className="font-mono text-xs text-text-muted">
                  {e.period}
                </span>
                <span className="rounded bg-thermal-orange/10 px-2 py-0.5 font-mono text-xs text-thermal-orange">
                  {e.status}
                </span>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
