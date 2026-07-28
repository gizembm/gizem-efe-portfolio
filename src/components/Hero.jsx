import { motion, useScroll, useTransform } from 'framer-motion'

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
}

const item = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: 'blur(8px)',
  },

  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',

    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
}

export default function Hero() {
  const { scrollY } = useScroll()

  const visualY = useTransform(
    scrollY,
    [0, 700],
    [0, 130]
  )

  const visualRotate = useTransform(
    scrollY,
    [0, 700],
    [0, 8]
  )

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center overflow-hidden px-6 pb-20 pt-28"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">

        {/* SOL TARAF */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10"
        >
          <motion.p
            variants={item}
            className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-cyan-300"
          >
            <span className="h-px w-9 bg-gradient-to-r from-transparent to-cyan-300" />

            Bilgisayar Mühendisi · Yapay Zekâ ve Bilgisayarlı Görü
          </motion.p>

          <motion.h1
            variants={item}
            className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Merhaba, ben{' '}
            <span className="gradient-text">
              Gizem Efe.
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
          >
            Yapay zekâ, derin öğrenme ve bilgisayarlı görü alanlarında
            çalışan bir bilgisayar mühendisiyim. Özellikle görüntü işleme,
            nesne tespiti, RGB–termal görüntü füzyonu ve Edge AI üzerine
            projeler geliştiriyorum.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a
              href="#projeler"
              className="primary-button"
            >
              Projelerimi incele
              <span>↗</span>
            </a>

            <a
              href="#iletisim"
              className="secondary-button"
            >
              Benimle iletişime geç
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs text-slate-400"
          >
            <a
              href="https://github.com/gizembm"
              target="_blank"
              rel="noreferrer"
              className="social-link"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/gizem-efe-334a31260/"
              target="_blank"
              rel="noreferrer"
              className="social-link"
            >
              LinkedIn ↗
            </a>

            <a
              href="mailto:efegizem562@gmail.com"
              className="social-link"
            >
              E-posta ↗
            </a>
          </motion.div>
        </motion.div>

        {/* SAĞ TARAF */}
        <motion.div
          style={{
            y: visualY,
            rotate: visualRotate,
          }}
          className="relative mx-auto hidden h-[430px] w-full max-w-[430px] lg:block"
        >
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />

          <div className="hero-core">
            <div className="hero-core-grid" />

            <div className="absolute inset-10 rounded-full border border-cyan-300/20" />

            <div className="absolute inset-20 rounded-full border border-violet-400/25" />

            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute inset-5 rounded-full border border-dashed border-cyan-300/30"
            />

            <div className="relative z-10 px-8 text-center">
              <span className="font-mono text-xs uppercase tracking-[0.32em] text-cyan-300">
                İlgi Alanlarım
              </span>

              <p className="mt-3 text-2xl font-medium">
                Bilgisayarlı Görü
              </p>

              <p className="mt-1 text-sm text-slate-400">
                Derin Öğrenme · Edge AI
              </p>
            </div>
          </div>

          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="floating-chip left-2 top-20"
          >
            Yapay Zekâ
          </motion.div>

          <motion.div
            animate={{
              y: [0, 8, 0],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="floating-chip right-[-18px] top-36"
          >
            Görüntü İşleme
          </motion.div>

          <motion.div
            animate={{
              y: [0, 7, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="floating-chip bottom-16 left-2"
          >
            Makine Öğrenmesi
          </motion.div>

          <motion.div
            animate={{
              y: [0, -7, 0],
            }}
            transition={{
              duration: 4.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="floating-chip bottom-10 right-3"
          >
            Nesne Tespiti
          </motion.div>
        </motion.div>
      </div>

      {/* SCROLL GÖSTERGESİ */}
      <motion.a
        href="#egitim"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 1.2,
        }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500 sm:flex"
      >
        Scroll

        <motion.span
          animate={{
            y: [0, 7, 0],
          }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
          }}
          className="h-8 w-px bg-gradient-to-b from-cyan-300 to-transparent"
        />
      </motion.a>
    </section>
  )
}