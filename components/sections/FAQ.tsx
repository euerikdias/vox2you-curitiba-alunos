'use client';
import { motion } from 'framer-motion';
import { FAQAccordion, type FAQItem } from '@/components/ui/faq-accordion';
import { CTAButton } from '@/components/ui/cta-button';
import { ShinyTitle } from '@/components/ui/shiny-title';
import { viewportOnce } from '@/lib/motion';

const ITEMS: FAQItem[] = [
  {
    q: 'Eu nunca fiz um curso de oratória antes. Esse curso é adequado para iniciantes?',
    a: 'Absolutamente! Nosso curso é projetado para acomodar tanto iniciantes quanto aqueles que já têm alguma experiência. Começamos com os fundamentos da oratória e gradualmente avançamos para técnicas mais avançadas, garantindo que todos os alunos desenvolvam uma base sólida em comunicação eficaz.',
  },
  {
    q: 'Quanto tempo leva para completar o curso?',
    a: 'O curso é projetado para ser flexível e se adaptar ao seu ritmo. Geralmente, os alunos conseguem completá-lo em um período de 8 a 12 semanas, dedicando algumas horas por semana. No entanto, você tem a liberdade de avançar mais rapidamente ou devagar, conforme sua agenda permite.',
  },
  {
    q: 'O curso oferece prática e feedback?',
    a: 'Sim, uma parte essencial do nosso curso é a prática prática. Você terá várias oportunidades de praticar suas habilidades de oratória e receber feedback construtivo de nossos instrutores experientes. Isso inclui exercícios em sala de aula, simulações e, em alguns casos, apresentações ao vivo.',
  },
  {
    q: 'Há algum certificado fornecido após a conclusão do curso?',
    a: 'Sim, após a conclusão bem-sucedida do curso, você receberá um certificado que atesta suas habilidades e conhecimentos adquiridos em oratória. Este certificado pode ser um grande acréscimo ao seu currículo e perfil profissional.',
  },
  {
    q: 'Para quem é o curso?',
    a: (
      <ul className="list-disc space-y-2 pl-5">
        <li>
          Para profissionais que querem se destacar profissionalmente através
          da comunicação e ascender em suas carreiras.
        </li>
        <li>Para quem tem medo de falar em público e treme diante do microfone.</li>
        <li>Para líderes e pessoas que querem se tornar lideranças.</li>
      </ul>
    ),
  },
  {
    q: 'Qual a modalidade do curso?',
    a: 'Nossa modalidade de curso atualmente é presencial em Curitiba, com aulas em torno de uma a duas vezes na semana, a depender do curso escolhido.',
  },
];

export function FAQ() {
  return (
    <section className="bg-brand-dark py-16 md:py-24">
      <div className="container-tight max-w-4xl">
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
              ❓ DÚVIDAS FREQUENTES
            </span>
          </ShinyTitle>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-4 text-center"
        >
          <span className="h-1.5 w-16 rounded-full bg-brand-orange" />
          <h2 className="text-3xl font-extrabold uppercase text-brand-orange md:text-4xl">
            Dúvidas frequentes
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-10"
        >
          <FAQAccordion items={ITEMS} />
        </motion.div>

        <div className="mt-10 flex justify-center">
          <CTAButton href="#formulario" variant="orange" pulse />
        </div>
      </div>
    </section>
  );
}
