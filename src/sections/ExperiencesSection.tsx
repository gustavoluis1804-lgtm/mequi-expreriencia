import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles } from 'lucide-react'

const MOMENTS = [
  {
    id: 'amigos',
    label: 'Amigos',
    title: 'A risada que começa antes do pedido chegar.',
    text: 'Encontros espontâneos, mesa cheia de histórias e aquele sabor que todo mundo já conhece de olhos fechados.',
    image: '/images/exp-friends.jpg',
    tag: 'Conexões Reais',
  },
  {
    id: 'pausa',
    label: 'Uma Pausa',
    title: 'O intervalo que muda o ritmo do dia.',
    text: 'Entre uma tarefa e outra, o prazer imediato de uma batata dourada e um momento só seu.',
    image: '/images/menu-fries.jpg',
    tag: 'Seu Tempo',
  },
  {
    id: 'doce',
    label: 'Compartilhar',
    title: 'O final feliz de qualquer rolê.',
    text: 'Porque sempre existe espaço para um toque de amarelo, uma colherada gelada e boas lembranças.',
    image: '/images/menu-mcflurry.jpg',
    tag: 'Momento Doce',
  },
]

export function ExperiencesSection() {
  const [active, setActive] = useState(MOMENTS[0])

  return (
    <section
      id="experiencias"
      className="relative w-full min-h-[85vh] bg-[#0F0F0F] overflow-hidden flex items-center py-24 sm:py-32"
    >
      {/* Full-bleed crossfade background image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={active.image}
            alt={active.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#151515]/95 via-[#151515]/70 to-[#151515]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-[#151515]/60" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.28em] text-[#FFC72C] mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            05 / Experiências
          </span>

          <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl text-white uppercase leading-[0.88]">
            MAIS QUE UM LANCHE.{' '}
            <span className="text-[#FFC72C]">UM MOMENTO.</span>
          </h2>

          {/* Moment selector pills */}
          <div className="mt-10 flex flex-wrap gap-3">
            {MOMENTS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setActive(m)}
                data-cursor="MOMENTO"
                className={`rounded-full px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.16em] transition-all cursor-pointer ${
                  active.id === m.id
                    ? 'bg-[#FFC72C] text-[#151515]'
                    : 'border border-white/25 bg-black/35 text-white backdrop-blur-md hover:border-[#FFC72C]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Active moment narrative */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 rounded-[2rem] border border-white/15 bg-black/45 p-7 sm:p-9 backdrop-blur-xl max-w-2xl"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#FFC72C]">
                {active.tag}
              </span>
              <h3 className="font-display text-3xl sm:text-5xl text-white mt-2 leading-[0.95]">
                {active.title}
              </h3>
              <p className="mt-4 text-base text-white/80 leading-relaxed">
                {active.text}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
