'use client';

import { motion, type Variants } from 'framer-motion';
import Link from 'next/link';

const industries = [
  {
    name: 'Real Estate',
    pain: 'Agents waste hours on unqualified leads from listing sites.',
    solution:
      'Automated lead qualification and instant follow-up for property inquiries.',
    metrics: '47% more qualified showings, 3x faster response time',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
      >
        <path d="M3 21h18" />
        <path d="M5 21V7l8-4v18" />
        <path d="M19 21V11l-6-4" />
        <path d="M9 9v.01" />
        <path d="M9 12v.01" />
        <path d="M9 15v.01" />
        <path d="M9 18v.01" />
      </svg>
    ),
  },
  {
    name: 'SaaS',
    pain: 'Long sales cycles and low trial-to-paid conversion.',
    solution:
      'Product-led growth tools with behavioral lead scoring and automated onboarding.',
    metrics: '62% increase in trial conversions, 40% shorter sales cycle',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
        <path d="M7 8h4" />
        <path d="M7 12h2" />
      </svg>
    ),
  },
  {
    name: 'E-commerce',
    pain: 'High cart abandonment and low repeat purchase rates.',
    solution:
      'Smart retargeting, abandoned cart recovery, and personalized recommendations.',
    metrics:
      '35% reduction in cart abandonment, 2.5x customer lifetime value',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
      >
        <circle cx="8" cy="21" r="1" />
        <circle cx="19" cy="21" r="1" />
        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
      </svg>
    ),
  },
  {
    name: 'Healthcare',
    pain: 'Patient acquisition is expensive and compliance is complex.',
    solution:
      'HIPAA-compliant lead capture with appointment scheduling and patient nurturing.',
    metrics: '55% lower patient acquisition cost, 100% HIPAA compliant',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
      >
        <path d="M8 2v4" />
        <path d="M16 2v4" />
        <path d="M12 8v8" />
        <path d="M8 12h8" />
        <rect x="3" y="4" width="18" height="18" rx="2" />
      </svg>
    ),
  },
  {
    name: 'Financial Services',
    pain: 'Trust is hard to build and regulations limit marketing.',
    solution:
      'Compliant lead generation with educational content funnels and trust-building automation.',
    metrics: '3x more qualified consultations, 89% compliance rate',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
      >
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    name: 'Manufacturing',
    pain: 'Long B2B sales cycles with multiple decision-makers.',
    solution:
      'Account-based lead generation with multi-stakeholder tracking and RFQ management.',
    metrics: '28% shorter sales cycles, 4x more RFQs captured',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
      >
        <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z" />
      </svg>
    ),
  },
  {
    name: 'Professional Services',
    pain: 'Referrals are unpredictable and scaling is difficult.',
    solution:
      'Thought leadership funnels, webinar lead capture, and automated proposal follow-ups.',
    metrics: '156% increase in inbound leads, 45% higher close rate',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
      >
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v3" />
        <path d="M12 12v.01" />
        <path d="M2 12h20" />
      </svg>
    ),
  },
  {
    name: 'Automotive',
    pain: 'Dealerships struggle to track and follow up with online leads.',
    solution:
      'Instant lead routing, vehicle interest tracking, and test drive scheduling automation.',
    metrics: '67% more test drives booked, 2x lead response speed',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
      >
        <path d="M5 17h2" />
        <path d="M17 17h2" />
        <path d="M3 9l2-5h14l2 5" />
        <rect x="1" y="9" width="22" height="8" rx="2" />
      </svg>
    ),
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

export default function IndustriesPage() {
  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      {/* HERO */}
      <section
        className="relative flex min-h-[50vh] items-center justify-center overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, #09090B 0%, #1e1b4b 40%, #7C3AED 70%, #2563EB 100%)',
        }}
      >
        {/* Decorative grid overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Built for{' '}
            <span className="bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
              Your Industry
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300 sm:text-xl"
          >
            LeadFlow Pro adapts to your unique business needs with
            industry-specific solutions and templates.
          </motion.p>
        </div>
      </section>

      {/* INDUSTRIES GRID */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="grid gap-8 md:grid-cols-2"
        >
          {industries.map((industry) => (
            <motion.div
              key={industry.name}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 backdrop-blur-sm transition-colors hover:border-[#7C3AED]/50"
            >
              {/* Subtle glow on hover */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-[#2563EB]/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

              {/* Icon + Name */}
              <div className="mb-5 flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] text-white">
                  {industry.icon}
                </div>
                <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {industry.name}
                </h3>
              </div>

              {/* Pain Point */}
              <div className="mb-5 rounded-lg border border-red-500/20 bg-red-950/30 px-4 py-3">
                <p className="text-sm font-medium text-red-400">
                  <span className="mr-1.5 inline-block text-red-500">
                    &#9888;
                  </span>
                  {industry.pain}
                </p>
              </div>

              {/* Solution */}
              <p className="mb-5 leading-relaxed text-zinc-300">
                {industry.solution}
              </p>

              {/* Metrics */}
              <div className="mb-6 rounded-lg border border-[#10B981]/20 bg-emerald-950/30 px-4 py-3">
                <p className="text-sm font-semibold text-[#10B981]">
                  {industry.metrics}
                </p>
              </div>

              {/* Learn More */}
              <Link
                href="#"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#7C3AED]"
              >
                Learn More
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 10a.75.75 0 0 1 .75-.75h10.638L11.23 6.29a.75.75 0 1 1 1.04-1.08l4.5 4.25a.75.75 0 0 1 0 1.08l-4.5 4.25a.75.75 0 1 1-1.04-1.08l3.158-2.96H3.75A.75.75 0 0 1 3 10Z"
                    clipRule="evenodd"
                  />
                </svg>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* DON'T SEE YOUR INDUSTRY? */}
      <section className="border-t border-zinc-800">
        <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Don&apos;t See Your Industry?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-zinc-400"
          >
            LeadFlow Pro works for any B2B or B2C business. Our platform is
            fully customizable to your unique needs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-purple-500/25 transition-all hover:shadow-purple-500/40 hover:brightness-110"
            >
              Talk to Our Team
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
