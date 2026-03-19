import { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  heading: string | ReactNode;
  subtitle?: string;
  align?: 'center' | 'left';
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  heading,
  subtitle,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl ${alignClass} ${className}`}>
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {heading}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-lg leading-relaxed text-gray-400 max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
