'use client';
import { motion } from 'framer-motion';
import { AnimatedGroup } from '@/components/ui/animated-group';
import { CTAButton } from '@/components/ui/cta-button';
import { ShinyTitle } from '@/components/ui/shiny-title';
import { fadeInScale, viewportOnce } from '@/lib/motion';

const CARDS = [
  {
    num: '01',
    title: 'Crescimento Profissional',
    text: 'Desenvolva habilidades de comunicação que potencializam seu impacto e fazem de você um líder mais respeitado.',
  },
  {
    num: '02',
    title: 'Conexão com o Público',
    text: 'Descubra como criar uma conexão genuína com seu público, tornando sua mensagem memorável e impactante.',
  },
  {
    num: '03',
    title: 'Confiança e Persuasão',
    text: 'Torne-se uma presença confiante e influente, levando suas apresentações e reuniões a outro nível de sucesso.',
  },
] as const;

export function PorQueEscolher() {
  return (
    <section className="bg-brand-light py-16 md:py-24">
      <div className="container-tight max-w-6xl">
        {/* ShinyTitle badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.5 }}
          className="mb-6 flex justify-center"
        >
          <ShinyTitle variant="light">
            <span className="text-sm font-bold uppercase tracking-wide text-brand-teal">
              ✨ POR QUE ESCOLHER A VOX2YOU
            </span>
          </ShinyTitle>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          className="text-center text-3xl font-extrabold text-brand-dark md:text-4xl"
        >
          Por que escolher a Vox2you para destravar sua comunicação?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-2 text-center text-lg text-gray-500"
        >
          Transforme palavras em impacto e descubra como se tornar um Líder Inspirador
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-6 max-w-3xl text-center text-lg text-gray-600"
        >
          Quer ser um comunicador excepcional e conquistar respeito e admiração
          das pessoas? Nosso curso combina técnicas avançadas de oratória com
          estratégias práticas para impulsionar sua carreira e habilidades de
          liderança.
        </motion.p>

        <AnimatedGroup
          preset="slide"
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {CARDS.map(({ num, title, text }) => (
            <div
              key={title}
              className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-8 shadow-lg transition-shadow duration-300 hover:shadow-xl"
            >
              {/* Decorative number */}
              <span className="absolute right-4 top-2 select-none text-9xl font-black leading-none text-brand-dark opacity-[0.06]">
                {num}
              </span>
              {/* Top accent bar */}
              <div className="mb-6 h-1 w-12 rounded-full bg-brand-orange" />
              <h3 className="mb-2 text-xl font-bold text-brand-dark">{title}</h3>
              <p className="text-gray-600">{text}</p>
            </div>
          ))}
        </AnimatedGroup>

        <motion.div
          variants={fadeInScale}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 rounded-2xl bg-brand-teal p-6 text-center md:p-10"
        >
          <p className="text-xl font-bold leading-relaxed text-white md:text-2xl">
            Aulas 100% práticas com dinâmicas onde você sobe no palco em todas
            as aulas, se desafia verdadeiramente e evolui aula por aula.
          </p>
        </motion.div>

        <div className="mt-10 flex justify-center">
          <CTAButton href="#formulario" variant="orange" pulse />
        </div>
      </div>
    </section>
  );
}
