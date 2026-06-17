'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CTAButton } from '@/components/ui/cta-button';
import { ShinyTitle } from '@/components/ui/shiny-title';
import { asset } from '@/lib/constants';
import { viewportOnce } from '@/lib/motion';

const VIDEOS = [
  { id: 'LyPYQEklyA8', title: 'Depoimento Vox2you 1' },
  { id: '6XkwCyAIwsM', title: 'Depoimento Vox2you 2' },
  { id: 'rna1tw_VYbQ', title: 'Depoimento Vox2you 3' },
] as const;

export function Depoimentos() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="absolute inset-0 -z-10">
        <Image
          src={asset('/images/bg-vox-laranja.jpg')}
          alt=""
          fill
          className="object-cover"
          aria-hidden
        />
        <div className="absolute inset-0 bg-brand-orange/30" />
      </div>

      <div className="container-tight relative z-10 max-w-6xl">
        {/* ShinyTitle badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.5 }}
          className="mb-6 flex justify-center"
        >
          <ShinyTitle variant="orange">
            <span className="text-sm font-bold uppercase tracking-wide text-black">
              🎥 DEPOIMENTOS
            </span>
          </ShinyTitle>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl font-black uppercase text-black md:text-5xl">
            Histórias de transformação
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-black/80">
            Veja como nossos alunos transformaram suas habilidades de
            comunicação e alcançaram novos patamares em suas carreiras.
            Descubra como você também pode fazer essa mudança!
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {VIDEOS.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative aspect-video overflow-hidden rounded-2xl bg-black shadow-2xl"
            >
              <iframe
                src={`https://www.youtube.com/embed/${v.id}`}
                title={v.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          className="mt-10 text-center text-xl font-bold text-black"
        >
          O próximo case de transformação pode ser o seu.
        </motion.p>

        <div className="mt-6 flex justify-center">
          <CTAButton href="#formulario" variant="dark" pulse />
        </div>
      </div>
    </section>
  );
}
