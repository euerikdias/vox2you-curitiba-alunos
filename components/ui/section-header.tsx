'use client';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { viewportOnce } from '@/lib/motion';
import type { ReactNode } from 'react';

interface SectionHeaderProps {
  title: ReactNode;
  subtitle?: ReactNode;
  accentBar?: boolean;
  align?: 'center' | 'left';
  titleClassName?: string;
  subtitleClassName?: string;
  barColor?: string;
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  accentBar = true,
  align = 'center',
  titleClassName,
  subtitleClassName,
  barColor = 'bg-brand-orange',
  className,
}: SectionHeaderProps) {
  const alignment =
    align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn('flex flex-col gap-4', alignment, className)}
    >
      {accentBar && <span className={cn('h-1.5 w-16 rounded-full', barColor)} />}
      <h2
        className={cn(
          'text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-brand-dark',
          titleClassName,
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'text-base sm:text-lg text-black/70 max-w-3xl',
            align === 'center' && 'mx-auto',
            subtitleClassName,
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
