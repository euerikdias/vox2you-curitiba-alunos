import Image from 'next/image';
import { asset } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="bg-brand-dark py-8">
      <div className="container-tight flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
        <Image
          src={asset('/images/logo-vox2you.png')}
          alt="Vox2you"
          width={140}
          height={40}
          className="h-10 w-auto"
        />
        <div className="flex flex-col items-center gap-1 text-center md:items-end md:text-right">
          <p className="text-sm text-white/60">
            Vox2you Curitiba — Todos os Direitos Reservados © 2025
          </p>
          <a
            href="#"
            className="text-xs text-white/40 transition hover:text-white"
          >
            Política de Privacidade
          </a>
        </div>
      </div>
    </footer>
  );
}
