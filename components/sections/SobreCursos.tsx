'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { AnimatedGroup } from '@/components/ui/animated-group';
import { SectionHeader } from '@/components/ui/section-header';
import { CTAButton } from '@/components/ui/cta-button';
import { ShinyTitle } from '@/components/ui/shiny-title';
import { asset } from '@/lib/constants';
import { viewportOnce } from '@/lib/motion';

const ACADEMY = [
  '90 horas de curso presencial',
  '80 técnicas comprovadas de oratória',
  '120 dinâmicas práticas em palco',
  'Período de 6 a 12 semanas',
  'Desenvolvimento contínuo e cíclico',
  'Vivências pessoais integradas',
];

const MASTER = [
  'Imersão de 40 horas estratégicas',
  'Uso otimizado do seu tempo',
  'Foco em elevar nível no mercado',
  'Para quem já tem alguma base',
  'Aprofundamento técnico avançado',
  'Network qualificado entre os alunos',
];

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((it) => (
        <li key={it} className="flex items-start gap-2 text-sm text-gray-700">
          <CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-teal" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function SobreCursos() {
  return (
    <section className="bg-brand-light py-16 md:py-24">
      <div className="container-tight max-w-5xl">
        {/* ShinyTitle badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.5 }}
          className="mb-4 flex justify-center"
        >
          <ShinyTitle variant="light">
            <span className="text-sm font-bold uppercase tracking-wide text-brand-teal">
              📚 SOBRE OS CURSOS
            </span>
          </ShinyTitle>
        </motion.div>

        <SectionHeader
          title="Você escolhe qual a melhor te representa"
          subtitle="Dois caminhos comprovados para destravar sua comunicação. Escolha o ritmo que faz sentido para você."
          accentBar={false}
        />

        <AnimatedGroup
          preset="slide"
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {/* ACADEMY card — highlighted */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border-2 border-brand-teal bg-white shadow-xl">
              <Image
                src={asset('/images/alunos01.jpg')}
                alt="Turma Vox2you - Academy"
                width={600}
                height={240}
                className="h-48 w-full object-cover"
              />
              <div className="p-6 md:p-8">
                <h3 className="mb-1 text-2xl font-black text-brand-dark md:text-3xl">
                  ACADEMY
                </h3>
                <p className="mb-4 text-sm font-semibold text-brand-teal">
                  Para uma jornada completa de transformação
                </p>
                <CheckList items={ACADEMY} />
              </div>
            </div>
            {/* Badge outside overflow-hidden */}
            <span className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-teal px-4 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-md">
              MAIS POPULAR
            </span>
          </div>

          {/* MASTER card */}
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg">
            <Image
              src={asset('/images/alunos-incopany1.jpg')}
              alt="Turma Vox2you - Master"
              width={600}
              height={240}
              className="h-48 w-full object-cover"
            />
            <div className="p-6 md:p-8">
              <h3 className="mb-1 text-2xl font-black text-brand-dark md:text-3xl">
                MASTER
              </h3>
              <p className="mb-4 text-sm font-semibold text-brand-teal">
                Para profissionais que querem acelerar resultados
              </p>
              <CheckList items={MASTER} />
            </div>
          </div>
        </AnimatedGroup>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          className="mt-10 text-center text-base text-gray-700"
        >
          As próximas turmas em Curitiba já estão com vagas abertas. Quem agir
          primeiro garante a melhor data e horário.
        </motion.p>

        <div className="mt-6 flex justify-center">
          <CTAButton href="#formulario" variant="orange" pulse />
        </div>
      </div>
    </section>
  );
}
