import { motion } from 'framer-motion'
import { experience } from '../data/experience'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section
      id="deneyim"
      className="section-shell"
    >
      <Reveal>
        <div className="section-heading"><span>02</span><div><p>Profesyonel gelişim</p><h2>Deneyim</h2></div></div>
      </Reveal>
      <div className="relative pl-6">
        <div className="absolute left-0 top-0 h-full w-px bg-base-border" />
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
          style={{ originY: 0 }}
          className="absolute left-0 top-0 h-full w-px bg-ironbow"
        />
        <ol className="space-y-8">
          {experience.map((job, i) => (
            <Reveal key={job.role + job.org} delay={i * 0.1} y={16}>
              <li className="relative">
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2, type: 'spring', stiffness: 300 }}
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-thermal-orange shadow-[0_0_8px_rgba(255,122,69,0.7)]"
                />
                <p className="text-base font-medium text-text-primary">
                  {job.role}
                </p>
                <p className="text-sm text-text-secondary">{job.org}</p>
                <p className="mt-1 font-mono text-xs text-text-muted">
                  {job.period}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
