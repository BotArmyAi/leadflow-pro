'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    quote:
      'LeadFlow Pro transformed our sales pipeline. We went from manually qualifying leads to having an AI-driven system that delivers 3x more qualified prospects every month.',
    name: 'Sarah Chen',
    role: 'VP of Sales',
    company: 'TechVantage Solutions',
    rating: 5,
  },
  {
    quote:
      'The predictive scoring is incredibly accurate. Our conversion rate jumped from 12% to 34% within the first quarter of using LeadFlow Pro. Game changer for our team.',
    name: 'Marcus Johnson',
    role: 'Director of Marketing',
    company: 'Apex Healthcare Group',
    rating: 5,
  },
  {
    quote:
      "We've tried every lead gen tool on the market. LeadFlow Pro is the first one that actually integrates seamlessly with our existing CRM and delivers on its promises.",
    name: 'Emily Rodriguez',
    role: 'Head of Growth',
    company: 'FinEdge Capital',
    rating: 5,
  },
  {
    quote:
      'The multi-channel enrichment feature alone saved us 20 hours per week. Our SDRs now spend their time selling, not researching. ROI was visible within 30 days.',
    name: 'David Park',
    role: 'Sales Operations Manager',
    company: 'CloudSync Manufacturing',
    rating: 4,
  },
  {
    quote:
      'Outstanding platform with world-class support. The onboarding team helped us customize the scoring model for our niche real estate market and the results speak for themselves.',
    name: 'Aisha Patel',
    role: 'CEO',
    company: 'Premier Property Advisors',
    rating: 5,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          className={`h-4 w-4 ${i < rating ? 'text-yellow-400' : 'text-gray-600'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const t = testimonials[current];

  return (
    <div className="relative mx-auto max-w-3xl px-4">
      <div className="relative min-h-[280px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 sm:p-10"
          >
            <StarRating rating={t.rating} />
            <blockquote className="mt-4 text-lg leading-relaxed text-gray-300">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <div className="mt-6">
              <p className="font-semibold text-white">{t.name}</p>
              <p className="text-sm text-gray-400">
                {t.role}, {t.company}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Dots */}
      <div className="mt-6 flex justify-center gap-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === current
                ? 'w-8 bg-gradient-to-r from-[#2563EB] to-[#7C3AED]'
                : 'w-2.5 bg-white/20 hover:bg-white/40'
            }`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
