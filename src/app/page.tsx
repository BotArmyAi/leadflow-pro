'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedCounter from '@/components/AnimatedCounter';
import FeatureCard from '@/components/FeatureCard';
import TestimonialCarousel from '@/components/TestimonialCarousel';

// ─── ROI Calculator (inline client component) ───────────────────────────────
function ROICalculator() {
  const [visitors, setVisitors] = useState(10000);
  const [convRate, setConvRate] = useState(2);
  const [dealValue, setDealValue] = useState(500);

  const currentLeads = Math.round(visitors * (convRate / 100));
  const currentRevenue = currentLeads * dealValue;
  const projectedLeads = currentLeads * 3;
  const projectedRevenue = projectedLeads * dealValue;

  return (
    <div className="grid md:grid-cols-2 gap-10 items-start">
      {/* Inputs */}
      <div className="space-y-8">
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-300">
              Monthly website visitors
            </label>
            <span className="text-sm font-bold text-white">
              {visitors.toLocaleString()}
            </span>
          </div>
          <input
            type="range"
            min={1000}
            max={100000}
            step={1000}
            value={visitors}
            onChange={(e) => setVisitors(Number(e.target.value))}
            className="w-full h-2 rounded-full appearance-none cursor-pointer bg-white/10 accent-[#2563EB]"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>1,000</span>
            <span>100,000</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-300">
              Current conversion rate
            </label>
            <span className="text-sm font-bold text-white">{convRate}%</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={10}
            step={0.5}
            value={convRate}
            onChange={(e) => setConvRate(Number(e.target.value))}
            className="w-full h-2 rounded-full appearance-none cursor-pointer bg-white/10 accent-[#2563EB]"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0.5%</span>
            <span>10%</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-300">
              Average deal value
            </label>
            <span className="text-sm font-bold text-white">
              ${dealValue.toLocaleString()}
            </span>
          </div>
          <input
            type="range"
            min={100}
            max={10000}
            step={100}
            value={dealValue}
            onChange={(e) => setDealValue(Number(e.target.value))}
            className="w-full h-2 rounded-full appearance-none cursor-pointer bg-white/10 accent-[#2563EB]"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>$100</span>
            <span>$10,000</span>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-8 space-y-6">
        <div>
          <p className="text-sm text-gray-400 mb-1 uppercase tracking-wider">
            Current Results
          </p>
          <div className="flex justify-between items-baseline">
            <span className="text-gray-400">Leads / month</span>
            <span className="text-xl font-bold text-white">
              {currentLeads.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between items-baseline mt-2">
            <span className="text-gray-400">Revenue / month</span>
            <span className="text-xl font-bold text-white">
              ${currentRevenue.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div>
          <p className="text-sm text-[#10B981] mb-1 uppercase tracking-wider font-semibold">
            With LeadFlow Pro (3x)
          </p>
          <div className="flex justify-between items-baseline">
            <span className="text-gray-300">Leads / month</span>
            <span className="text-2xl font-bold text-[#10B981]">
              {projectedLeads.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between items-baseline mt-2">
            <span className="text-gray-300">Revenue / month</span>
            <span className="text-2xl font-bold text-[#10B981]">
              ${projectedRevenue.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="rounded-xl bg-[#10B981]/10 border border-[#10B981]/20 p-4 text-center">
          <p className="text-sm text-[#10B981]">Estimated additional revenue</p>
          <p className="text-3xl font-bold text-[#10B981] mt-1">
            +${(projectedRevenue - currentRevenue).toLocaleString()}
            <span className="text-base font-normal text-[#10B981]/70">
              /mo
            </span>
          </p>
        </div>

        <a
          href="#"
          className="block w-full text-center py-3 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white font-semibold hover:opacity-90 transition-opacity magnetic-btn"
        >
          Start Free Trial
        </a>
      </div>
    </div>
  );
}

// ─── Logo Bar Item ───────────────────────────────────────────────────────────
const logos = [
  'Salesforce',
  'HubSpot',
  'Stripe',
  'Shopify',
  'Slack',
  'Zoom',
  'Dropbox',
  'Notion',
];

// ─── Feature Highlight Block ─────────────────────────────────────────────────
function FeatureHighlight({
  title,
  description,
  reverse = false,
  delay = 0,
  image,
}: {
  title: string;
  description: string;
  reverse?: boolean;
  delay?: number;
  image?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay }}
      className={`flex flex-col ${
        reverse ? 'md:flex-row-reverse' : 'md:flex-row'
      } gap-10 md:gap-16 items-center`}
    >
      {/* Mockup */}
      <div className="flex-1 w-full">
        <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-[#2563EB]/50 to-[#7C3AED]/50">
          <div className="rounded-2xl bg-[#09090B] overflow-hidden min-h-[260px]">
            {image ? (
              <img src={image} alt={title} className="w-full h-full object-cover" />
            ) : (
              <div className="p-6 md:p-8 flex flex-col justify-between min-h-[260px]">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                  <div className="ml-4 h-5 w-48 rounded bg-white/5" />
                </div>
                <div className="space-y-3 flex-1">
                  <div className="h-4 w-3/4 rounded bg-white/[0.06]" />
                  <div className="h-4 w-1/2 rounded bg-white/[0.06]" />
                  <div className="h-8 w-full rounded bg-gradient-to-r from-[#2563EB]/20 to-[#7C3AED]/20 mt-4" />
                  <div className="grid grid-cols-3 gap-3 mt-4">
                    <div className="h-16 rounded-lg bg-white/[0.04]" />
                    <div className="h-16 rounded-lg bg-white/[0.04]" />
                    <div className="h-16 rounded-lg bg-white/[0.04]" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Text */}
      <div className="flex-1 space-y-4">
        <h3 className="text-2xl md:text-3xl font-bold text-white">{title}</h3>
        <p className="text-gray-400 text-lg leading-relaxed">{description}</p>
        <a
          href="#"
          className="inline-flex items-center gap-2 text-[#2563EB] font-semibold hover:text-[#7C3AED] transition-colors group"
        >
          Learn more
          <svg
            className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </a>
      </div>
    </motion.div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="bg-[#09090B] text-white overflow-hidden">
      {/* ============================================================
          HERO SECTION
      ============================================================ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-32">
        {/* Hero background image */}
        <div className="absolute inset-0">
          <img src="/images/hero-bg.png" alt="" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/60 via-transparent to-[#09090B]" />
        </div>
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB]/20 via-[#7C3AED]/10 to-transparent animate-gradient mix-blend-overlay" />

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 grid-pattern" />

        {/* Floating gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[#2563EB]/20 blur-[120px] animate-float pointer-events-none" />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#7C3AED]/20 blur-[120px] pointer-events-none"
          style={{ animation: 'float 8s ease-in-out 2s infinite' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-[#10B981]/10 blur-[100px] pointer-events-none"
          style={{ animation: 'float 10s ease-in-out 4s infinite' }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] border border-white/[0.08] mb-8 text-sm text-gray-300">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              Now with AI-powered lead scoring
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05] mb-6"
          >
            Turn Prospects
            <br />
            <span className="bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#2563EB] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              Into Profit
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 leading-relaxed mb-10"
          >
            The enterprise-grade lead generation platform that helps you
            capture, qualify, and convert leads 3x faster. Trusted by 50,000+
            businesses worldwide.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6"
          >
            <a
              href="#"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white font-semibold text-lg hover:opacity-90 transition-opacity magnetic-btn shadow-lg shadow-[#2563EB]/25"
            >
              Start Free Trial
            </a>
            <a
              href="#"
              className="px-8 py-4 rounded-xl border border-white/20 text-white font-semibold text-lg hover:bg-white/[0.05] transition-colors magnetic-btn flex items-center gap-3"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
              Watch Demo
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-sm text-gray-500"
          >
            No credit card required &middot; 14-day free trial &middot; Cancel
            anytime
          </motion.p>

          {/* Dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-16 relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-[#2563EB]/20 via-[#7C3AED]/20 to-[#2563EB]/20 rounded-3xl blur-2xl" />
            <div className="relative rounded-2xl border border-white/[0.1] bg-[#0f0f11] shadow-2xl overflow-hidden">
              {/* Title bar */}
              <div className="flex items-center gap-2 px-6 py-4 border-b border-white/[0.06] bg-white/[0.02]">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                <div className="ml-4 text-xs text-gray-500">
                  LeadFlow Pro Dashboard
                </div>
              </div>
              {/* Dashboard content */}
              <div className="p-6 md:p-8">
                {/* Top stats row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {[
                    { label: 'Total Leads', value: '12,847', change: '+23%' },
                    { label: 'Qualified', value: '4,291', change: '+18%' },
                    { label: 'Conversion', value: '8.4%', change: '+2.1%' },
                    { label: 'Revenue', value: '$2.4M', change: '+31%' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4"
                    >
                      <p className="text-xs text-gray-500 mb-1">
                        {stat.label}
                      </p>
                      <p className="text-lg font-bold text-white">
                        {stat.value}
                      </p>
                      <p className="text-xs text-[#10B981] font-medium">
                        {stat.change}
                      </p>
                    </div>
                  ))}
                </div>
                {/* Fake chart area */}
                <div className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-4 h-32 md:h-48 flex items-end gap-1 justify-around">
                  {[40, 55, 35, 65, 50, 75, 60, 80, 70, 90, 85, 95].map(
                    (h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-gradient-to-t from-[#2563EB]/60 to-[#7C3AED]/60"
                        style={{ height: `${h}%` }}
                      />
                    )
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================
          LOGO BAR
      ============================================================ */}
      <section className="py-16 border-y border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm text-gray-500 uppercase tracking-widest mb-10">
            Trusted by industry leaders
          </p>
          <div className="relative overflow-hidden">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#09090B] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#09090B] to-transparent z-10 pointer-events-none" />
            <div className="flex gap-16 animate-[scroll_20s_linear_infinite] w-max">
              {[...logos, ...logos].map((name, i) => (
                <span
                  key={i}
                  className="text-xl md:text-2xl font-bold text-gray-600/50 whitespace-nowrap select-none"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
        <style>{`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* ============================================================
          STATS BAR
      ============================================================ */}
      <section className="py-20 md:py-28 bg-[#0a0a0c] border-b border-white/[0.05]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {[
            { target: 10, suffix: 'M+', label: 'Leads Generated' },
            { target: 50, suffix: 'K+', label: 'Businesses Trust Us' },
            { target: 98, suffix: '%', label: 'Customer Satisfaction' },
            { target: 3, suffix: 'x', label: 'Average ROI Increase' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-2 px-4">
              <AnimatedCounter
                target={stat.target}
                suffix={stat.suffix}
                className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent"
              />
              <span className="text-sm md:text-base text-gray-400 font-medium tracking-wide uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          BENEFITS SECTION
      ============================================================ */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
              Why{' '}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
                LeadFlow Pro
              </span>
              ?
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Everything you need to capture, qualify, and convert leads at
              scale.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            <FeatureCard
              icon={
                <svg
                  className="w-7 h-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
              }
              title="More Leads"
              description="Capture 3x more leads with intelligent forms, landing pages, and multi-channel campaigns that convert visitors into qualified prospects."
            />
            <FeatureCard
              icon={
                <svg
                  className="w-7 h-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                  />
                </svg>
              }
              title="Better Quality"
              description="AI-powered lead scoring identifies your hottest prospects automatically. Stop wasting time on leads that will never convert."
            />
            <FeatureCard
              icon={
                <svg
                  className="w-7 h-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              }
              title="Lower Cost"
              description="Reduce cost per lead by 60% with automated nurturing and smart targeting. Get more results from the same budget."
            />
          </div>
        </div>
      </section>

      {/* ============================================================
          FEATURES HIGHLIGHT (Alternating)
      ============================================================ */}
      <section className="py-24 md:py-32 bg-[#0a0a0c]">
        <div className="max-w-7xl mx-auto px-6 space-y-24 md:space-y-32">
          <FeatureHighlight
            title="Smart Lead Capture"
            description="Deploy high-converting forms, pop-ups, and landing pages in minutes. Our AI optimizes placement and timing for maximum conversions. A/B test everything and let the algorithm find winners automatically."
            image="/images/lead-capture.png"
          />
          <FeatureHighlight
            title="Intelligent Lead Scoring"
            description="Automatically score and prioritize leads based on behavior, demographics, and engagement. Focus on leads most likely to convert and watch your close rate soar."
            reverse
            delay={0.1}
            image="/images/dashboard-mockup.png"
          />
          <FeatureHighlight
            title="Automated Nurture Campaigns"
            description="Set up multi-channel drip campaigns that nurture leads through your funnel. Email, SMS, and social — all on autopilot. Deliver the right message at the right time, every time."
            delay={0.2}
            image="/images/multi-channel.png"
          />
        </div>
      </section>

      {/* ============================================================
          ROI CALCULATOR
      ============================================================ */}
      <section className="py-24 md:py-32">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
              Calculate Your{' '}
              <span className="bg-gradient-to-r from-[#10B981] to-[#2563EB] bg-clip-text text-transparent">
                ROI
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              See how much additional revenue LeadFlow Pro could generate for
              your business.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <ROICalculator />
          </motion.div>
        </div>
      </section>

      {/* ============================================================
          TESTIMONIALS
      ============================================================ */}
      <section className="py-24 md:py-32 bg-[#0a0a0c]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
              Loved by{' '}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
                50,000+
              </span>{' '}
              Businesses
            </h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              See why growing companies choose LeadFlow Pro to power their lead
              generation.
            </p>
          </motion.div>

          <TestimonialCarousel />
        </div>
      </section>

      {/* ============================================================
          FINAL CTA
      ============================================================ */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB] to-[#7C3AED]" />
        <div className="absolute inset-0 grid-pattern opacity-30" />

        {/* Glow orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/10 blur-[150px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Ready to Transform Your Lead Generation?
            </h2>
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-xl mx-auto">
              Join 50,000+ businesses already growing with LeadFlow Pro. Start
              your free trial today and see results in minutes.
            </p>
            <a
              href="#"
              className="inline-block px-10 py-5 rounded-xl bg-white text-[#09090B] font-bold text-lg hover:bg-white/90 transition-colors magnetic-btn shadow-xl shadow-black/20"
            >
              Start Your Free Trial
            </a>
            <p className="mt-6 text-sm text-white/60">
              No credit card required
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
