'use client';
import { motion } from 'framer-motion';
import { FlowButton } from './flow-button';
import { CTA_TEXT } from '@/lib/constants';

interface CTAButtonProps {
  text?: string;
  variant?: 'orange' | 'teal' | 'dark';
  href?: string;
  pulse?: boolean;
  className?: string;
}

export function CTAButton({
  text = CTA_TEXT,
  variant = 'orange',
  href = '#formulario',
  pulse = false,
  className,
}: CTAButtonProps) {
  const button = (
    <FlowButton text={text} variant={variant} className={className} />
  );

  const content = pulse ? (
    <motion.div
      animate={{ scale: [1, 1.04, 1] }}
      transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
      className="inline-block"
    >
      {button}
    </motion.div>
  ) : (
    button
  );

  return (
    <a href={href} aria-label={text} className="inline-block">
      {content}
    </a>
  );
}
