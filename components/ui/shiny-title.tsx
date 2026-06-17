'use client';
import { ReactNode } from 'react';

type ShinyVariant = 'light' | 'dark' | 'orange';

interface ShinyTitleProps {
  children: ReactNode;
  className?: string;
  variant?: ShinyVariant;
}

/**
 * Pill badge with a rotating conic-gradient border.
 * CSS (shiny-title-ring, @property --shiny-angle, @keyframes shiny-spin)
 * is defined once in globals.css.
 *
 * variant controls the inner-pill background so it matches the section:
 *   light  → #F9F9F9  (bg-brand-light sections)
 *   dark   → #000000  (bg-brand-dark sections)
 *   orange → transparent (Depoimentos section with photo bg)
 */
const bgMap: Record<ShinyVariant, string> = {
  light: '#F9F9F9',
  dark: '#000000',
  orange: 'transparent',
};

export function ShinyTitle({ children, className = '', variant = 'light' }: ShinyTitleProps) {
  const innerBg = bgMap[variant];

  return (
    // p-[2px] creates the 2 px gap that lets the gradient ring show through
    <div className={`relative inline-block p-[2px] ${className}`}>
      {/* Gradient ring — fills inset-0, behind the inner pill */}
      <span
        className="shiny-title-ring absolute inset-0 rounded-full"
        aria-hidden="true"
      />
      {/* Inner pill — sits on top, background matches section colour */}
      <span
        className="relative z-10 inline-block rounded-full px-5 py-2"
        style={{ background: innerBg }}
      >
        {children}
      </span>
    </div>
  );
}
