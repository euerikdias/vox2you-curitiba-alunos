import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface HeroBadgeProps {
  icon?: ReactNode;
  children: ReactNode;
  variant?: 'outline' | 'solid';
  className?: string;
}

export function HeroBadge({
  icon,
  children,
  variant = 'outline',
  className,
}: HeroBadgeProps) {
  const styles =
    variant === 'solid'
      ? 'bg-brand-orange text-black border-transparent'
      : 'bg-white/5 text-white border-white/30 backdrop-blur-sm';

  return (
    <div
      className={cn(
        'inline-flex w-fit items-center gap-2 rounded-full border px-4 py-1.5 text-xs sm:text-sm font-semibold',
        styles,
        className,
      )}
    >
      {icon}
      <span>{children}</span>
    </div>
  );
}
