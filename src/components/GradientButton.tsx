'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

type Size = 'sm' | 'md' | 'lg';

interface GradientButtonBaseProps {
  children: ReactNode;
  size?: Size;
  icon?: ReactNode;
  className?: string;
}

interface GradientButtonAsButton extends GradientButtonBaseProps {
  href?: undefined;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

interface GradientButtonAsLink extends GradientButtonBaseProps {
  href: string;
  onClick?: undefined;
  type?: undefined;
}

type GradientButtonProps = GradientButtonAsButton | GradientButtonAsLink;

const sizeClasses: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-2.5 text-base gap-2',
  lg: 'px-8 py-3.5 text-lg gap-2.5',
};

export default function GradientButton({
  children,
  size = 'md',
  icon,
  className = '',
  href,
  onClick,
  type = 'button',
}: GradientButtonProps) {
  const baseClasses = `inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#2563EB] to-[#7C3AED] font-semibold text-white shadow-lg shadow-blue-500/25 transition-shadow hover:shadow-xl hover:shadow-blue-500/30 ${sizeClasses[size]} ${className}`;

  const motionProps = {
    whileHover: { y: -2, scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { type: 'spring' as const, stiffness: 400, damping: 17 },
  };

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link href={href} className={baseClasses}>
          {icon && <span className="shrink-0">{icon}</span>}
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...motionProps}
      onClick={onClick}
      type={type}
      className={baseClasses}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </motion.button>
  );
}
