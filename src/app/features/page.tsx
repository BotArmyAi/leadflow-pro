'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const features = [
  {
    title: 'Lead Capture Forms',
    description:
      'Build high-converting forms with our drag-and-drop builder. Smart fields, progressive profiling, and A/B testing built in.',
    benefits: ['40% higher conversion', 'Progressive profiling', 'Conditional logic'],
    useCase:
      'A SaaS company increased form submissions by 156% using smart multi-step forms.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M7 8h10M7 12h6M7 16h8" />
      </svg>
    ),
  },
  {
    title: 'CRM Integration',
    description:
      'Seamlessly sync with Salesforce, HubSpot, Pipedrive, and 50+ CRMs. Bi-directional sync keeps your data clean.',
    benefits: ['Real-time sync', 'Custom field mapping', 'Duplicate detection'],
    useCase:
      'Eliminated 4 hours of daily manual data entry with automated CRM sync.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <path d="M4 6h16M4 12h16M4 18h16" />
        <circle cx="8" cy="6" r="1.5" fill="currentColor" />
        <circle cx="16" cy="12" r="1.5" fill="currentColor" />
        <circle cx="12" cy="18" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: 'Email Automation',
    description:
      'Design beautiful email sequences that nurture leads automatically. AI-optimized send times and subject lines.',
    benefits: ['Drag-and-drop builder', 'AI send-time optimization', 'Dynamic personalization'],
    useCase:
      'Automated email sequences generated 3x more qualified meetings.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M22 4L12 13 2 4" />
      </svg>
    ),
  },
  {
    title: 'Lead Scoring',
    description:
      'AI-powered scoring evaluates every lead based on behavior, demographics, and engagement signals.',
    benefits: ['Predictive scoring', 'Custom scoring models', 'Real-time updates'],
    useCase:
      'Sales team focused on top-scored leads, closing 45% more deals.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
      </svg>
    ),
  },
  {
    title: 'Analytics Dashboard',
    description:
      'Real-time visibility into your entire lead generation pipeline. Track ROI, conversion rates, and campaign performance.',
    benefits: ['Real-time dashboards', 'Custom reports', 'Revenue attribution'],
    useCase:
      'Identified top-performing channels and reallocated budget for 2x ROI.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
    ),
  },
  {
    title: 'Multi-Channel Campaigns',
    description:
      'Orchestrate campaigns across email, social, SMS, web, and ads from a single platform.',
    benefits: ['Cross-channel orchestration', 'Unified analytics', 'Audience segmentation'],
    useCase:
      'Multi-channel approach increased lead quality scores by 78%.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <circle cx="12" cy="12" r="3" />
        <circle cx="5" cy="6" r="2" />
        <circle cx="19" cy="6" r="2" />
        <circle cx="5" cy="18" r="2" />
        <circle cx="19" cy="18" r="2" />
        <path d="M9.5 10.5L6.5 7.5M14.5 10.5L17.5 7.5M9.5 13.5L6.5 16.5M14.5 13.5L17.5 16.5" />
      </svg>
    ),
  },
  {
    title: 'A/B Testing',
    description:
      'Test everything — forms, emails, landing pages, CTAs. Statistical significance built in.',
    benefits: ['Multivariate testing', 'Auto-optimization', 'Statistical confidence'],
    useCase:
      'Systematic A/B testing improved overall conversion rate by 34%.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <path d="M12 3v18M3 12h18" />
        <rect x="4" y="4" width="6" height="6" rx="1" />
        <rect x="14" y="14" width="6" height="6" rx="1" />
      </svg>
    ),
  },
  {
    title: 'API Access',
    description:
      'Build custom integrations with our RESTful API. Webhooks, SDKs, and comprehensive documentation.',
    benefits: ['RESTful API', 'Real-time webhooks', 'Rate limiting & security'],
    useCase:
      'Built a custom lead routing system that reduced response time to under 5 minutes.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
      </svg>
    ),
  },
];

const integrations = [
  'Salesforce',
  'HubSpot',
  'Slack',
  'Zapier',
  'Mailchimp',
  'Google Analytics',
  'Segment',
  'Stripe',
];

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="w-5 h-5 shrink-0 text-[#10B981]"
    >
      <path
        fillRule="evenodd"
        d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function FeaturesPage() {
  return (
    <div className="bg-[#09090B] text-white min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ minHeight: '60vh' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB] via-[#5B3FD6] to-[#7C3AED]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMS41Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-24 sm:py-32 lg:py-40">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl leading-tight">
              Powerful Features for Modern Lead Generation
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl leading-relaxed"
          >
            Everything you need to capture, qualify, and convert leads at scale.
          </motion.p>
        </div>
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#09090B] to-transparent" />
      </section>

      {/* Features Grid */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: index % 2 === 0 ? 0 : 0.1 }}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-8 lg:p-10 backdrop-blur-sm hover:border-white/20 hover:bg-white/[0.05] transition-all duration-300"
            >
              {/* Icon */}
              <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-[#2563EB]/20 to-[#7C3AED]/20 text-[#2563EB] ring-1 ring-white/10">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-semibold tracking-tight mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-white/60 leading-relaxed mb-6">
                {feature.description}
              </p>

              {/* Benefits */}
              <ul className="space-y-3 mb-8">
                {feature.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 text-sm text-white/80">
                    <CheckIcon />
                    {benefit}
                  </li>
                ))}
              </ul>

              {/* Use Case */}
              <div className="rounded-xl bg-gradient-to-r from-[#2563EB]/10 to-[#7C3AED]/10 border border-white/5 p-5">
                <div className="flex gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5 shrink-0 text-[#7C3AED] mt-0.5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.848 2.771A49.144 49.144 0 0112 2.25c2.43 0 4.817.178 7.152.52 1.978.29 3.348 2.024 3.348 3.97v6.02c0 1.946-1.37 3.68-3.348 3.97a48.901 48.901 0 01-3.476.383.39.39 0 00-.297.17l-2.755 4.133a.75.75 0 01-1.248 0l-2.755-4.133a.39.39 0 00-.297-.17 48.9 48.9 0 01-3.476-.384c-1.978-.29-3.348-2.024-3.348-3.97V6.741c0-1.946 1.37-3.68 3.348-3.97z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <p className="text-sm text-white/70 italic leading-relaxed">
                    &ldquo;{feature.useCase}&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Integration Partners */}
      <section className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Integration Partners
            </h2>
            <p className="mt-4 text-white/60 text-lg max-w-xl mx-auto">
              Connect LeadFlow Pro with the tools you already use. Seamless integrations,
              zero friction.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {integrations.map((name, index) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-6 py-5 text-white/50 font-semibold text-sm tracking-wide hover:border-white/20 hover:text-white/80 hover:bg-white/[0.06] transition-all duration-300"
              >
                {name}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6 py-24 lg:py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              See LeadFlow Pro in Action
            </h2>
            <p className="mt-5 text-white/60 text-lg max-w-xl mx-auto leading-relaxed">
              Discover how LeadFlow Pro can transform your lead generation pipeline.
              Book a personalized demo with our team.
            </p>
            <div className="mt-10">
              <Link
                href="#"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[#2563EB]/25 hover:shadow-[#2563EB]/40 hover:brightness-110 transition-all duration-300"
              >
                Get a Demo
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-5 h-5 ml-2"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                    clipRule="evenodd"
                  />
                </svg>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
