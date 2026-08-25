import { motion } from 'framer-motion'
import StatusBadge from '../components/StatusBadge'
import Emblem from '../components/Emblem'
import { RESTAURANT_CONFIG } from '../data/config'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[92svh] items-center overflow-hidden pt-24"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1600&auto=format&fit=crop"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/85 to-void/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-void/70 via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-5">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Emblem className="h-20 w-20 sm:h-24 sm:w-24" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <StatusBadge variant="hero" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl font-semibold uppercase tracking-wide text-cream sm:text-6xl md:text-7xl"
        >
          {RESTAURANT_CONFIG.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-xl font-display text-xl italic text-gold-bright sm:text-2xl"
        >
          {RESTAURANT_CONFIG.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="max-w-lg text-base leading-relaxed text-cream/70"
        >
          Desayunos, almuerzos y comidas rápidas preparados con dedicación.
          Consulta el menú y pide en segundos, directo por WhatsApp.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-wrap gap-3 pt-2"
        >
          <a
            href="#menu"
            className="rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-void transition hover:bg-gold-bright active:scale-[0.98]"
          >
            Ver menú
          </a>
          <a
            href="#contacto"
            className="rounded-full border border-cream/30 px-7 py-3.5 text-sm font-semibold text-cream transition hover:bg-cream/10 active:scale-[0.98]"
          >
            Contáctanos
          </a>
        </motion.div>
      </div>
    </section>
  )
}
