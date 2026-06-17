'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CTAButton } from '@/components/ui/cta-button';
import { asset } from '@/lib/constants';
import { viewportOnce } from '@/lib/motion';

export function CTAFinal() {
  return (
    <section className="relative overflow-hidden py-20">
      {/* Background: hero-bg.png + dark overlay */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={asset('/images/hero-bg.png')}
          alt=""
          fill
          className="object-cover"
          aria-hidden
        />
        <div className="absolute inset-0 bg-black/65" />
      </div>

      <div className="container-tight relative z-10 max-w-3xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          className="text-4xl font-black uppercase leading-tight text-white md:text-5xl"
        >
          Sua próxima fala pode ser a que muda tudo.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 mt-4 text-lg text-white/90"
        >
          As turmas em Curitiba são limitadas. Garanta sua vaga antes que feche.
        </motion.p>

        <div className="flex justify-center">
          <CTAButton
            href="#formulario"
            variant="orange"
            pulse
            className="px-10 py-5 text-base md:text-lg"
          />
        </div>

        <p className="mt-4 text-sm text-white/70">
          Sem compromisso. Apenas uma conversa para entender se faz sentido
          para você.
        </p>
      </div>
    </section>
  );
}
