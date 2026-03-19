'use client';

import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const values = [
  {
    title: 'Innovation First',
    description: 'We push boundaries to give you cutting-edge tools',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: 'Customer Obsessed',
    description: 'Your success is our success. Period.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: 'Data-Driven',
    description: 'Every decision backed by real data and results',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: 'Transparency',
    description: 'No hidden fees, no gotchas, no BS',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
];

const team = [
  {
    name: 'Sarah Chen',
    role: 'CEO & Co-Founder',
    bio: 'Former VP of Growth at Salesforce',
    initials: 'SC',
    gradient: 'from-blue-600 to-purple-600',
  },
  {
    name: 'Marcus Johnson',
    role: 'CTO & Co-Founder',
    bio: 'Ex-Google engineer, ML specialist',
    initials: 'MJ',
    gradient: 'from-purple-600 to-pink-600',
  },
  {
    name: 'Emily Rodriguez',
    role: 'VP of Product',
    bio: '10 years in SaaS product leadership',
    initials: 'ER',
    gradient: 'from-green-500 to-teal-500',
  },
  {
    name: 'David Kim',
    role: 'VP of Engineering',
    bio: 'Built systems serving 100M+ users',
    initials: 'DK',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'Priya Patel',
    role: 'VP of Customer Success',
    bio: 'Passionate about customer outcomes',
    initials: 'PP',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    name: "James O'Brien",
    role: 'VP of Sales',
    bio: '20 years in enterprise sales',
    initials: 'JO',
    gradient: 'from-violet-600 to-indigo-600',
  },
];

const stats = [
  { label: 'Founded', value: '2020' },
  { label: 'Employees', value: '200+' },
  { label: 'Customers', value: '50K+' },
  { label: 'Revenue Generated for Clients', value: '$2B+' },
];

const partners = [
  'Salesforce',
  'HubSpot',
  'Mailchimp',
  'Zapier',
  'Slack',
  'Google Analytics',
  'Stripe',
  'Segment',
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#09090B] text-white">
      {/* Hero */}
      <section className="relative flex items-center justify-center min-h-[40vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED] via-[#2563EB] to-[#09090B]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(37,99,235,0.3),_transparent_70%)]" />
        <motion.div
          className="relative z-10 max-w-4xl mx-auto px-6 text-center py-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
            Democratizing Lead Generation
          </h1>
          <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto">
            We believe every business deserves access to enterprise-grade lead
            generation tools.
          </p>
        </motion.div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl md:text-4xl font-bold mb-8"
            >
              Our Story
            </motion.h2>
            <motion.p variants={fadeUp} className="text-zinc-300 text-lg mb-6 leading-relaxed">
              Founded in 2020, LeadFlow Pro was born from a simple frustration:
              why did powerful lead generation tools only exist for companies
              with six-figure marketing budgets? Our co-founders, Sarah and
              Marcus, had spent years watching small and mid-size businesses
              struggle with outdated spreadsheets and fragmented tools while
              enterprises enjoyed sophisticated, AI-driven platforms that
              practically generated revenue on autopilot.
            </motion.p>
            <motion.p variants={fadeUp} className="text-zinc-300 text-lg mb-6 leading-relaxed">
              They set out to change that. Starting from a small apartment in
              San Francisco, they built the first version of LeadFlow Pro in
              just three months -- a platform that combined the power of
              enterprise lead generation with the simplicity and affordability
              that growing businesses needed. The response was overwhelming.
              Within six months, over 1,000 companies had signed up, and the
              team quickly grew from two co-founders to a passionate team of
              twenty.
            </motion.p>
            <motion.p variants={fadeUp} className="text-zinc-300 text-lg leading-relaxed">
              Today, LeadFlow Pro serves over 50,000 customers worldwide, from
              ambitious startups to Fortune 500 companies. But our mission
              remains the same: to make world-class lead generation accessible
              to every business, regardless of size or budget. Every feature we
              build, every integration we add, and every improvement we make is
              driven by one question -- how can we help our customers generate
              more leads and grow faster?
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 px-6 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl md:text-4xl font-bold text-center mb-4"
            >
              Mission &amp; Values
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-zinc-400 text-center mb-12 max-w-2xl mx-auto"
            >
              The principles that guide everything we do.
            </motion.p>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              variants={staggerContainer}
            >
              {values.map((value, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 hover:border-zinc-700 transition-colors text-center"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center mx-auto mb-4 text-white">
                    {value.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-zinc-400 text-sm">{value.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl md:text-4xl font-bold text-center mb-4"
            >
              Meet Our Team
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-zinc-400 text-center mb-12 max-w-2xl mx-auto"
            >
              The people behind LeadFlow Pro.
            </motion.p>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={staggerContainer}
            >
              {team.map((member, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 hover:border-zinc-700 transition-colors text-center"
                >
                  <div
                    className={`w-20 h-20 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center mx-auto mb-4`}
                  >
                    <span className="text-xl font-bold text-white">
                      {member.initials}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold">{member.name}</h3>
                  <p className="text-[#7C3AED] text-sm font-medium mb-2">
                    {member.role}
                  </p>
                  <p className="text-zinc-400 text-sm">{member.bio}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* By the Numbers */}
      <section className="py-20 px-6 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl md:text-4xl font-bold text-center mb-12"
            >
              By the Numbers
            </motion.h2>
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
              variants={staggerContainer}
            >
              {stats.map((stat, i) => (
                <motion.div key={i} variants={fadeUp} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <p className="text-zinc-400 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl md:text-4xl font-bold text-center mb-4"
            >
              Integration Partners
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-zinc-400 text-center mb-12 max-w-2xl mx-auto"
            >
              We integrate seamlessly with the tools you already use.
            </motion.p>

            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
              variants={staggerContainer}
            >
              {partners.map((partner, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="bg-zinc-900 rounded-xl p-6 border border-zinc-800 flex items-center justify-center hover:border-zinc-700 transition-colors"
                >
                  <span className="text-lg font-semibold text-zinc-400">
                    {partner}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer}
        >
          <motion.div
            variants={fadeUp}
            className="bg-gradient-to-br from-[#7C3AED]/20 to-[#2563EB]/20 rounded-3xl p-12 border border-zinc-800"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Join Our Team
            </h2>
            <p className="text-zinc-400 mb-8 max-w-lg mx-auto">
              We&apos;re hiring! Join a team of passionate people building the
              future of lead generation.
            </p>
            <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white font-medium text-lg hover:opacity-90 transition-opacity cursor-pointer">
              View Open Positions
            </button>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
