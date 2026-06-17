'use client';
import { motion } from 'framer-motion';
import { AnimatedGroup } from '@/components/ui/animated-group';
import { CTAButton } from '@/components/ui/cta-button';
import { ShinyTitle } from '@/components/ui/shiny-title';
import { viewportOnce } from '@/lib/motion';

const CARDS = [
  {
    num: '01',
    title: 'O Profissional Técnico',
    text: 'Domina sua área mas trava na hora de defender suas ideias em reuniões, audiências, consultas ou apresentações para a diretoria.',
  },
  {
    num: '02',
    title: 'O Empresário e Líder',
    text: 'Precisa inspirar equipes, fechar negociações importantes e representar a empresa em eventos e mídia sem soar inseguro ou improvisado.',
  },
  {
    num: '03',
    title: 'O Profissional Liberal',
    text: 'Quer se posicionar nas redes sociais com presença, atrair clientes pela imagem que constrói e ser reconhecido como referência na sua região.',
  },
  {
    num: '04',
    title: 'O Comunicador em Desenvolvimento',
    text: 'Sabe que sua próxima promoção, sociedade ou virada de carreira depende diretamente da forma como ele se comunica.',
  },
] as const;

export function ParaQuem() {
  return (
    <section className="bg-brand-dark py-16 md:py-24">
      <div className="container-tight max-w-6xl">
        {/* ShinyTitle badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.5 }}
          className="mb-6 flex justify-center"
        >
          <ShinyTitle variant="dark">
            <span className="text-sm font-bold uppercase tracking-wide text-brand-orange">
              🎯 PARA QUEM É A FORMAÇÃO
            </span>
          </ShinyTitle>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          className="text-center text-3xl font-extrabold uppercase text-brand-orange md:text-4xl"
        >
          Para quem é a formação em oratória da Vox2you?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-6 max-w-3xl text-center text-xl text-white md:text-2xl"
        >
          Esta formação é para profissionais que sabem que comunicação não é
          talento — é{' '}
          <span className="font-black text-brand-orange underline decoration-brand-orange decoration-2 underline-offset-4">
            treino
          </span>
          .
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mb-12 mt-4 max-w-2xl text-center text-base text-white/70"
        >
          A Vox2you é uma escola presencial de oratória voltada para adultos em
          posição de protagonismo na carreira. Veja se você se encontra:
        </motion.p>

        <AnimatedGroup
          preset="slide"
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {CARDS.map(({ num, title, text }) => (
            <div
              key={title}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition hover:border-brand-orange/40 hover:bg-white/10"
            >
              {/* Decorative number */}
              <span className="absolute right-4 top-2 select-none text-9xl font-black leading-none text-white opacity-[0.04]">
                {num}
              </span>
              {/* Top accent bar */}
              <div className="mb-6 h-1 w-12 rounded-full bg-brand-orange" />
              <h3 className="mb-2 text-lg font-bold text-white">{title}</h3>
              <p className="text-white/70">{text}</p>
            </div>
          ))}
        </AnimatedGroup>

        <div className="mt-12 flex justify-center">
          <CTAButton href="#formulario" variant="orange" pulse />
        </div>
      </div>
    </section>
  );
}
