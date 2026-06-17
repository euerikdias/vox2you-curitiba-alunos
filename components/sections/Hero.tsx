'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { HeroBadge } from '@/components/ui/hero-badge';
import { AlunoForm } from '@/components/form/AlunoForm';
import { asset } from '@/lib/constants';

const easeOut = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden py-24 md:py-32"
    >
      {/* Background: unidade-academy.jpg + uniform dark overlay */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={asset('/images/unidade-academy.jpg')}
          alt=""
          fill
          priority
          className="object-cover"
          aria-hidden
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="container-tight grid w-full items-center gap-12 lg:grid-cols-2">
        {/* LEFT COLUMN — mobile centered, desktop left-aligned */}
        <div className="flex flex-col items-center gap-6 text-white lg:items-start">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="mx-auto lg:mx-0"
          >
            <HeroBadge icon={<MapPin className="h-4 w-4" />}>
              Oportunidade exclusiva em Curitiba
            </HeroBadge>
          </motion.div>

          {/* H1 — blur-slide */}
          <motion.h1
            initial={{ opacity: 0, y: 12, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 0.4, ease: easeOut }}
            className="text-center text-4xl font-black uppercase leading-[1.05] tracking-tight md:text-5xl lg:text-left lg:text-6xl"
          >
            SEJA ALUNO DA{' '}
            <span className="text-brand-orange underline decoration-brand-orange decoration-4 underline-offset-4">
              MAIOR REDE DE ESCOLAS
            </span>{' '}
            DE COMUNICAÇÃO E ORATÓRIA DA AMÉRICA LATINA E DESTRAVE SUA COMUNICAÇÃO
          </motion.h1>

          {/* Faixa accent */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease: easeOut }}
            className="inline-block w-fit rounded-xl bg-brand-orange px-6 py-3"
          >
            <p className="text-center text-base font-black uppercase tracking-tight text-black md:text-lg lg:text-left">
              TRANSFORME SUA COMUNICAÇÃO E DOMINE OS PALCOS DA VIDA
            </p>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8, ease: easeOut }}
            className="mx-auto max-w-xl text-center text-lg leading-relaxed text-white/80 lg:mx-0 lg:text-left"
          >
            Curso presencial de oratória voltado para adultos que querem
            protagonismo na carreira em Curitiba.
          </motion.p>

          {/* Small Otaviano block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0, ease: easeOut }}
            className="mt-2 flex w-fit items-center gap-3 mx-auto lg:mx-0"
          >
            <Image
              src={asset('/images/otaviano-card.png')}
              alt="Otaviano Costa"
              width={64}
              height={64}
              className="h-16 w-16 rounded-xl border-2 border-brand-orange object-cover object-top"
            />
            <div>
              <p className="text-sm font-bold text-white">Otaviano Costa</p>
              <p className="text-xs text-white/70">Comunicador e Sócio Vox2you</p>
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN — form */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: easeOut }}
          className="lg:pl-4"
        >
          <AlunoForm />
        </motion.div>
      </div>
    </section>
  );
}
