import { motion } from 'framer-motion'
import Reveal from './Reveal'

const CATEGORIES = [
  {
    label: 'Derin öğrenme & bilgisayarlı görü',
    icon: '◈',
    items: ['YOLOv5', 'YOLOv8', 'PyTorch', 'TensorFlow / Keras', 'OpenCV'],
  },
  {
    label: 'Edge AI & optimizasyon',
    icon: '▣',
    items: ['ONNX', 'TensorRT', 'Kuantizasyon', 'Pruning'],
  },
  {
    label: 'Backend & veritabanı',
    icon: '▤',
    items: ['C# (WinForms, ASP.NET MVC)', 'Flask', 'MSSQL', 'Entity Framework'],
  },
  {
    label: 'Araçlar & diğer',
    icon: '✦',
    items: ['Python', 'MATLAB', 'Git / GitHub', 'Scikit-learn'],
  },
]

const tagContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
}

const tag = {
  hidden: { opacity: 0, scale: 0.85, y: 6 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.35 } },
}

export default function Skills() {
  return (
    <section
      id="beceriler"
      className="section-shell"
    >
      <Reveal>
        <div className="section-heading"><span>03</span><div><p>Teknik araç kutusu</p><h2>Yetkinlikler</h2></div></div>
      </Reveal>
      <div className="grid gap-6 sm:grid-cols-2">
        {CATEGORIES.map((cat, i) => (
          <Reveal key={cat.label} delay={i * 0.08}>
            <motion.div
              whileHover={{ y: -3, borderColor: 'rgba(255,122,69,0.6)' }}
              transition={{ duration: 0.25 }}
              className="rounded-lg border border-base-border bg-base-surface p-6"
            >
              <p className="mb-4 flex items-center gap-2 text-sm font-medium text-text-primary">
                <span className="text-thermal-orange">{cat.icon}</span>
                {cat.label}
              </p>
              <motion.div
                variants={tagContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                className="flex flex-wrap gap-2"
              >
                {cat.items.map((item) => (
                  <motion.span
                    key={item}
                    variants={tag}
                    whileHover={{
                      scale: 1.06,
                      borderColor: 'rgba(255,122,69,0.7)',
                      color: '#FF7A45',
                    }}
                    className="rounded border border-base-border px-2.5 py-1 font-mono text-xs text-text-secondary"
                  >
                    {item}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
