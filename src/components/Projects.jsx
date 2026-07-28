import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import ThermalVisual from './ThermalVisual'
import Reveal from './Reveal'

function ProjectVisual({ project }) {
  if (project.image) {
    return <img src={project.image} alt={`${project.title} proje ekran görüntüsü`} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
  }
  return <ThermalVisual seed={project.id} className="h-full w-full scale-105 opacity-80 transition duration-700 group-hover:scale-110" />
}

function ProjectCard({ project, index }) {
  return (
    <Reveal delay={Math.min(index, 4) * 0.07}>
      <motion.article whileHover={{ y: -8 }} transition={{ duration: 0.28 }} className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] shadow-2xl shadow-black/10 backdrop-blur-sm">
        <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#0c1120]">
          <ProjectVisual project={project} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090d18]/90 via-transparent to-transparent" />
          <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/35 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-cyan-200 backdrop-blur">{project.subtitle}</span>
        </div>
        <div className="p-6 sm:p-7">
          <h3 className="text-xl font-semibold text-white transition group-hover:text-cyan-200">{project.title}</h3>
          <p className="mt-3 line-clamp-4 text-sm leading-7 text-slate-400">{project.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.slice(0, 5).map((tech) => <span key={tech} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] text-slate-400">{tech}</span>)}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="primary-button small-button">Canlı demo ↗</a>}
            <a href={project.link} target="_blank" rel="noreferrer" className="secondary-button small-button">GitHub ↗</a>
          </div>
        </div>
      </motion.article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projeler" className="section-shell">
      <Reveal>
        <div className="section-heading">
          <span>04</span>
          <div><p>Seçili çalışmalar</p><h2>Projelerim</h2></div>
        </div>
        <p className="section-intro">Yapay zekâ, görüntü işleme ve yazılım geliştirme alanlarında ürettiğim çalışmalardan bazıları.</p>
      </Reveal>
      <div className="mt-12 grid gap-7 lg:grid-cols-2">
        {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
      </div>
    </section>
  )
}
