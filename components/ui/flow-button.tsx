'use client';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { forwardRef, ButtonHTMLAttributes } from 'react';

interface FlowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
  variant?: 'orange' | 'teal' | 'dark';
}

export const FlowButton = forwardRef<HTMLButtonElement, FlowButtonProps>(
  ({ text = 'Modern Button', variant = 'orange', className, ...props }, ref) => {
    const variants = {
      orange: {
        base: 'border-[#FFA800] bg-[#FFA800] text-black hover:text-white',
        arrow: 'stroke-black group-hover:stroke-white',
        circle: 'bg-[#00B3B2]',
      },
      teal: {
        base: 'border-[#00B3B2] bg-[#00B3B2] text-white hover:text-white',
        arrow: 'stroke-white group-hover:stroke-white',
        circle: 'bg-[#FFA800]',
      },
      dark: {
        base: 'border-black bg-black text-white hover:text-black',
        arrow: 'stroke-white group-hover:stroke-black',
        circle: 'bg-[#FFA800]',
      },
    } as const;
    const v = variants[variant];
    return (
      <button
        ref={ref}
        className={cn(
          'group relative inline-flex items-center gap-1 overflow-hidden rounded-[100px] border-[1.5px] px-8 py-3 text-sm font-bold uppercase tracking-wide cursor-pointer transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-transparent hover:rounded-[12px] active:scale-[0.95] shadow-lg shadow-black/10',
          v.base,
          className,
        )}
        {...props}
      >
        <ArrowRight
          className={cn(
            'absolute w-4 h-4 left-[-25%] fill-none z-[9] group-hover:left-4 transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]',
            v.arrow,
          )}
        />
        <span className="relative z-[1] -translate-x-3 group-hover:translate-x-3 transition-all duration-[800ms] ease-out">
          {text}
        </span>
        <span
          className={cn(
            'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-[50%] opacity-0 group-hover:w-[320px] group-hover:h-[320px] group-hover:opacity-100 transition-all duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)]',
            v.circle,
          )}
        />
        <ArrowRight
          className={cn(
            'absolute w-4 h-4 right-4 fill-none z-[9] group-hover:right-[-25%] transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]',
            v.arrow,
          )}
        />
      </button>
    );
  },
);
FlowButton.displayName = 'FlowButton';
