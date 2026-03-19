'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const plans = [
  {
    name: 'Starter',
    monthlyPrice: 99,
    annualPrice: 79,
    description: 'Perfect for small businesses getting started',
    popular: false,
    custom: false,
    features: [
      'Up to 1,000 leads/mo',
      '5 capture forms',
      'Email automation (basic)',
      'Lead scoring',
      'CRM integration (1)',
      'Email support',
      'Basic analytics',
      'API access (limited)',
    ],
    cta: 'Start Free Trial',
    ctaStyle: 'outline' as const,
  },
  {
    name: 'Growth',
    monthlyPrice: 299,
    annualPrice: 239,
    description: 'For growing teams that need more power',
    popular: true,
    custom: false,
    features: [
      'Up to 10,000 leads/mo',
      'Unlimited forms',
      'Advanced email automation',
      'AI lead scoring',
      'CRM integrations (unlimited)',
      'Priority support',
      'Advanced analytics & reporting',
      'Full API access',
      'A/B testing',
      'Multi-channel campaigns',
    ],
    cta: 'Start Free Trial',
    ctaStyle: 'filled' as const,
  },
  {
    name: 'Enterprise',
    monthlyPrice: 0,
    annualPrice: 0,
    description: 'For large organizations with complex needs',
    popular: false,
    custom: true,
    features: [
      'Unlimited leads',
      'Everything in Growth',
      'Custom integrations',
      'Dedicated account manager',
      'SLA guarantee (99.9%)',
      'Custom reporting',
      'SSO & advanced security',
      'On-premise deployment option',
      'Training & onboarding',
    ],
    cta: 'Contact Sales',
    ctaStyle: 'outline' as const,
  },
];

type CellValue = boolean | string;

interface ComparisonCategory {
  category: string;
  rows: { feature: string; starter: CellValue; growth: CellValue; enterprise: CellValue }[];
}

const comparisonData: ComparisonCategory[] = [
  {
    category: 'Lead Management',
    rows: [
      { feature: 'Monthly leads', starter: '1,000', growth: '10,000', enterprise: 'Unlimited' },
      { feature: 'Capture forms', starter: '5', growth: 'Unlimited', enterprise: 'Unlimited' },
      { feature: 'Lead scoring', starter: true, growth: true, enterprise: true },
      { feature: 'AI-powered scoring', starter: false, growth: true, enterprise: true },
    ],
  },
  {
    category: 'Automation',
    rows: [
      { feature: 'Email automation', starter: 'Basic', growth: 'Advanced', enterprise: 'Advanced' },
      { feature: 'Multi-channel campaigns', starter: false, growth: true, enterprise: true },
      { feature: 'A/B testing', starter: false, growth: true, enterprise: true },
      { feature: 'Workflow builder', starter: false, growth: true, enterprise: true },
    ],
  },
  {
    category: 'Analytics',
    rows: [
      { feature: 'Basic analytics', starter: true, growth: true, enterprise: true },
      { feature: 'Advanced reporting', starter: false, growth: true, enterprise: true },
      { feature: 'Custom dashboards', starter: false, growth: false, enterprise: true },
      { feature: 'Data export', starter: 'CSV', growth: 'CSV, API', enterprise: 'All formats' },
    ],
  },
  {
    category: 'Integrations',
    rows: [
      { feature: 'CRM integrations', starter: '1', growth: 'Unlimited', enterprise: 'Unlimited' },
      { feature: 'API access', starter: 'Limited', growth: 'Full', enterprise: 'Full' },
      { feature: 'Custom integrations', starter: false, growth: false, enterprise: true },
      { feature: 'Webhooks', starter: false, growth: true, enterprise: true },
    ],
  },
  {
    category: 'Support',
    rows: [
      { feature: 'Email support', starter: true, growth: true, enterprise: true },
      { feature: 'Priority support', starter: false, growth: true, enterprise: true },
      { feature: 'Dedicated account manager', starter: false, growth: false, enterprise: true },
      { feature: 'Training & onboarding', starter: false, growth: false, enterprise: true },
    ],
  },
  {
    category: 'Security',
    rows: [
      { feature: 'SSL encryption', starter: true, growth: true, enterprise: true },
      { feature: 'SSO', starter: false, growth: false, enterprise: true },
      { feature: 'SLA guarantee', starter: false, growth: '99.5%', enterprise: '99.9%' },
      { feature: 'On-premise deployment', starter: false, growth: false, enterprise: true },
    ],
  },
];

const faqs = [
  {
    q: 'Can I change plans anytime?',
    a: 'Yes! You can upgrade or downgrade your plan at any time. When you upgrade, you\'ll get immediate access to the new features. If you downgrade, the change takes effect at the start of your next billing cycle.',
  },
  {
    q: 'Is there a free trial?',
    a: 'Absolutely. Every plan comes with a 14-day free trial — no credit card required. You\'ll have full access to all features in your chosen plan during the trial period.',
  },
  {
    q: 'What happens when I hit my lead limit?',
    a: 'We\'ll send you a notification when you reach 80% of your monthly lead limit, and again at 100%. You can easily upgrade your plan at any time to increase your limit. We\'ll never cut off your access without warning.',
  },
  {
    q: 'Do you offer discounts for nonprofits?',
    a: 'Yes, we offer a 50% discount for verified nonprofit organizations. Contact our sales team with proof of nonprofit status and we\'ll get you set up with a discounted plan.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit cards (Visa, Mastercard, American Express), wire transfers, and can provide invoicing for annual Enterprise plans.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes, you can cancel your subscription at any time with no cancellation fees. Your account will remain active until the end of your current billing period.',
  },
];

/* ------------------------------------------------------------------ */
/*  Subcomponents                                                      */
/* ------------------------------------------------------------------ */

function CheckIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function XIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <motion.svg
      animate={{ rotate: open ? 180 : 0 }}
      transition={{ duration: 0.25 }}
      className="w-5 h-5 shrink-0 text-zinc-400"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
        clipRule="evenodd"
      />
    </motion.svg>
  );
}

function CellDisplay({ value }: { value: CellValue }) {
  if (value === true) return <CheckIcon className="w-5 h-5 text-[#10B981] mx-auto" />;
  if (value === false) return <XIcon className="w-5 h-5 text-zinc-500 mx-auto" />;
  return <span className="text-sm text-zinc-300">{value}</span>;
}

function BillingToggle({
  annual,
  onChange,
}: {
  annual: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-center gap-4">
      <span
        className={`text-sm font-medium transition-colors ${
          !annual ? 'text-white' : 'text-zinc-500'
        }`}
      >
        Monthly
      </span>
      <button
        onClick={() => onChange(!annual)}
        className="relative h-7 w-14 rounded-full bg-zinc-800 border border-zinc-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        aria-label="Toggle annual billing"
      >
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 35 }}
          className="absolute top-0.5 h-6 w-6 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED]"
          style={{ left: annual ? 'calc(100% - 1.625rem)' : '0.125rem' }}
        />
      </button>
      <span
        className={`text-sm font-medium transition-colors ${
          annual ? 'text-white' : 'text-zinc-500'
        }`}
      >
        Annual
      </span>
      <AnimatePresence>
        {annual && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8, x: -8 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: -8 }}
            className="rounded-full bg-[#10B981]/15 px-3 py-0.5 text-xs font-semibold text-[#10B981] border border-[#10B981]/25"
          >
            Save 20%
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

function PricingCard({
  plan,
  annual,
  index,
}: {
  plan: (typeof plans)[0];
  annual: boolean;
  index: number;
}) {
  const price = annual ? plan.annualPrice : plan.monthlyPrice;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className={`relative flex flex-col rounded-2xl p-px ${
        plan.popular
          ? 'bg-gradient-to-b from-[#2563EB] via-[#7C3AED] to-[#2563EB]/40 scale-[1.02] lg:scale-105 z-10'
          : 'bg-zinc-800'
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
          <span className="rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-[#7C3AED]/25">
            Most Popular
          </span>
        </div>
      )}
      <div
        className={`flex h-full flex-col rounded-[calc(1rem-1px)] p-6 sm:p-8 ${
          plan.popular ? 'bg-zinc-950' : 'bg-zinc-900'
        }`}
      >
        {/* Header */}
        <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
        <p className="mt-1 text-sm text-zinc-400">{plan.description}</p>

        {/* Price */}
        <div className="mt-6 flex items-baseline gap-1">
          {plan.custom ? (
            <span className="text-4xl font-bold text-white">Custom</span>
          ) : (
            <>
              <span className="text-sm text-zinc-400">$</span>
              <motion.span
                key={price}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="text-5xl font-bold tracking-tight text-white"
              >
                {price}
              </motion.span>
              <span className="text-sm text-zinc-400">/mo</span>
            </>
          )}
        </div>
        {!plan.custom && annual && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-1 text-xs text-zinc-500"
          >
            Billed annually (${price * 12}/yr)
          </motion.p>
        )}

        {/* Divider */}
        <div className="my-6 h-px bg-zinc-800" />

        {/* Features */}
        <ul className="flex-1 space-y-3">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-sm text-zinc-300">
              <CheckIcon className="mt-0.5 w-4 h-4 shrink-0 text-[#10B981]" />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="mt-8">
          {plan.ctaStyle === 'filled' ? (
            <button className="w-full rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/25 transition-all hover:shadow-xl hover:shadow-[#2563EB]/30 hover:brightness-110 active:scale-[0.98]">
              {plan.cta}
            </button>
          ) : (
            <button className="w-full rounded-xl border border-zinc-700 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-zinc-500 hover:bg-zinc-800 active:scale-[0.98]">
              {plan.cta}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function FAQItem({ item, index }: { item: (typeof faqs)[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="border-b border-zinc-800"
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-white hover:text-zinc-300 transition-colors"
      >
        {item.q}
        <ChevronIcon open={open} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm leading-relaxed text-zinc-400">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="min-h-screen bg-[#09090B] text-white font-sans">
      {/* ---- HERO ---- */}
      <section className="relative flex min-h-[40vh] flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
        {/* Gradient background */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#2563EB]/15 via-[#7C3AED]/10 to-transparent" />
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#2563EB]/10 blur-[120px]" />
        <div className="pointer-events-none absolute -top-20 left-1/3 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-[#7C3AED]/8 blur-[100px]" />

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
        >
          Simple, Transparent{' '}
          <span className="bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
            Pricing
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative mt-4 max-w-lg text-lg text-zinc-400"
        >
          Start free, scale as you grow. No hidden fees, no surprises.
        </motion.p>
      </section>

      {/* ---- BILLING TOGGLE ---- */}
      <section className="relative pb-4">
        <BillingToggle annual={annual} onChange={setAnnual} />
      </section>

      {/* ---- PRICING CARDS ---- */}
      <section className="relative mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-3 lg:gap-6 items-start">
          {plans.map((plan, i) => (
            <PricingCard key={plan.name} plan={plan} annual={annual} index={i} />
          ))}
        </div>
      </section>

      {/* ---- FEATURE COMPARISON TABLE ---- */}
      <section className="mx-auto max-w-5xl px-6 py-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            Compare{' '}
            <span className="bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
              Features
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-center text-zinc-400">
            A detailed look at what each plan includes.
          </p>
        </motion.div>

        <div className="mt-12 overflow-x-auto rounded-xl border border-zinc-800">
          <table className="w-full min-w-[640px] text-left">
            {/* Table header */}
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/60">
                <th className="px-6 py-4 text-sm font-semibold text-zinc-300">
                  Feature
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-zinc-300">
                  Starter
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-transparent bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text">
                  Growth
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-zinc-300">
                  Enterprise
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((cat) => (
                <>
                  {/* Category header */}
                  <tr key={`cat-${cat.category}`} className="bg-zinc-900/30">
                    <td
                      colSpan={4}
                      className="px-6 py-3 text-xs font-bold uppercase tracking-widest text-zinc-500"
                    >
                      {cat.category}
                    </td>
                  </tr>
                  {/* Rows */}
                  {cat.rows.map((row) => (
                    <tr
                      key={row.feature}
                      className="border-b border-zinc-800/60 transition-colors hover:bg-zinc-900/40"
                    >
                      <td className="px-6 py-3.5 text-sm text-zinc-300">
                        {row.feature}
                      </td>
                      <td className="px-6 py-3.5 text-center">
                        <CellDisplay value={row.starter} />
                      </td>
                      <td className="px-6 py-3.5 text-center">
                        <CellDisplay value={row.growth} />
                      </td>
                      <td className="px-6 py-3.5 text-center">
                        <CellDisplay value={row.enterprise} />
                      </td>
                    </tr>
                  ))}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ---- FAQ ---- */}
      <section className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-center text-zinc-400">
            Everything you need to know about our pricing.
          </p>
        </motion.div>

        <div className="mt-12">
          {faqs.map((item, i) => (
            <FAQItem key={item.q} item={item} index={i} />
          ))}
        </div>
      </section>

      {/* ---- FINAL CTA ---- */}
      <section className="relative overflow-hidden px-6 py-20 lg:py-28">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2563EB]/10 via-transparent to-transparent" />
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-[#7C3AED]/8 blur-[100px]" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative flex flex-col items-center text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Still not sure?{' '}
            <span className="bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
              Let&apos;s talk.
            </span>
          </h2>
          <p className="mt-4 max-w-md text-zinc-400">
            Our team is happy to walk you through a demo and answer any questions you might have.
          </p>
          <button className="mt-8 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/25 transition-all hover:shadow-xl hover:shadow-[#2563EB]/30 hover:brightness-110 active:scale-[0.98]">
            Book a Demo
          </button>
        </motion.div>
      </section>
    </div>
  );
}
