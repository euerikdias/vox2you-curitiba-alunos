'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { CTAButton } from '@/components/ui/cta-button';
import { asset } from '@/lib/constants';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-white/85 shadow-md backdrop-blur-md'
            : 'bg-transparent',
        )}
      >
        <div className="container-tight flex h-16 items-center justify-between md:h-20">
          <a
            href="#top"
            aria-label="Vox2you Curitiba"
            className="flex items-center"
          >
            <Image
              src={asset('/images/logo-vox2you.png')}
              alt="Vox2you"
              width={140}
              height={40}
              priority
              className="h-9 w-auto md:h-10"
            />
          </a>

          <div className="hidden md:block">
            <CTAButton href="#formulario" variant="orange" />
          </div>

          <button
            type="button"
            aria-label="Abrir menu"
            onClick={() => setMobileOpen(true)}
            className={cn(
              'md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md transition',
              scrolled
                ? 'text-brand-dark hover:bg-black/5'
                : 'text-white hover:bg-white/10',
            )}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-brand-dark text-white md:hidden">
          <div className="flex h-16 items-center justify-between px-4">
            <Image
              src={asset('/images/logo-vox2you.png')}
              alt="Vox2you"
              width={140}
              height={40}
              className="h-9 w-auto"
            />
            <button
              type="button"
              aria-label="Fechar menu"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-white/10"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="flex flex-1 items-center justify-center px-6">
            <div onClick={() => setMobileOpen(false)}>
              <CTAButton href="#formulario" variant="orange" pulse />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
