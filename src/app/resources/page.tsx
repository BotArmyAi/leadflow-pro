'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const blogPosts = [
  {
    title: '10 Lead Generation Strategies That Actually Work in 2024',
    category: 'Marketing',
    excerpt:
      'Discover proven strategies that top-performing teams use to generate high-quality leads consistently.',
    readTime: '8 min',
    gradient: 'from-blue-600 to-purple-600',
  },
  {
    title: 'The Ultimate Guide to Lead Scoring',
    category: 'Sales',
    excerpt:
      'Learn how to prioritize your leads effectively with a data-driven scoring model that boosts conversion rates.',
    readTime: '12 min',
    gradient: 'from-purple-600 to-pink-600',
  },
  {
    title: 'How to Build a Lead Nurture Sequence That Converts',
    category: 'Email',
    excerpt:
      'Step-by-step guide to creating automated email sequences that turn cold leads into paying customers.',
    readTime: '6 min',
    gradient: 'from-green-500 to-teal-500',
  },
  {
    title: 'B2B vs B2C Lead Generation: Key Differences',
    category: 'Strategy',
    excerpt:
      'Understand the fundamental differences between B2B and B2C lead gen and tailor your approach accordingly.',
    readTime: '10 min',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Measuring Lead Generation ROI: A Complete Framework',
    category: 'Analytics',
    excerpt:
      'A comprehensive framework for tracking, measuring, and optimizing your lead generation investments.',
    readTime: '7 min',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    title: "AI in Lead Generation: What's Real and What's Hype",
    category: 'Technology',
    excerpt:
      'Cut through the noise and understand which AI capabilities actually deliver results for lead generation.',
    readTime: '9 min',
    gradient: 'from-violet-600 to-indigo-600',
  },
];

const caseStudies = [
  {
    company: 'TechCorp',
    industry: 'SaaS',
    challenge:
      'Struggling to scale marketing qualified leads while maintaining lead quality across multiple channels.',
    result: 'Increased MQLs by 340%',
    gradient: 'from-blue-600 to-purple-600',
  },
  {
    company: 'PropertyMax',
    industry: 'Real Estate',
    challenge:
      'High cost per lead from paid advertising was eating into margins and limiting growth potential.',
    result: 'Cut cost per lead by 62%',
    gradient: 'from-purple-600 to-pink-600',
  },
  {
    company: 'HealthFirst',
    industry: 'Healthcare',
    challenge:
      'Needed a HIPAA-compliant solution to generate and manage patient leads at scale across multiple locations.',
    result: 'Generated 5,000+ patient leads in 90 days',
    gradient: 'from-green-500 to-emerald-600',
  },
];

const whitepapers = [
  {
    title: 'The 2024 State of Lead Generation Report',
    description:
      'Comprehensive analysis of lead generation trends, benchmarks, and predictions from 1,000+ companies.',
  },
  {
    title: 'Lead Scoring Playbook: From Zero to Hero',
    description:
      'A practical playbook with templates and frameworks to implement lead scoring in your organization.',
  },
  {
    title: 'The Definitive Guide to Marketing Automation',
    description:
      'Everything you need to know about automating your marketing funnel for maximum efficiency.',
  },
  {
    title: 'Building a Revenue-Driven Lead Gen Machine',
    description:
      'How to align sales and marketing teams around a unified lead generation strategy that drives revenue.',
  },
];

const webinars = [
  {
    date: 'April 15, 2024',
    title: 'Mastering Multi-Channel Lead Generation',
    speaker: 'Sarah Chen, CEO of LeadFlow Pro',
  },
  {
    date: 'April 22, 2024',
    title: 'Advanced Lead Scoring with AI',
    speaker: 'Marcus Johnson, CTO of LeadFlow Pro',
  },
  {
    date: 'May 1, 2024',
    title: 'From Lead to Customer: The Complete Journey',
    speaker: 'Emily Rodriguez, VP of Product',
  },
];

const categoryColors: Record<string, string> = {
  Marketing: 'bg-blue-100 text-blue-700',
  Sales: 'bg-purple-100 text-purple-700',
  Email: 'bg-green-100 text-green-700',
  Strategy: 'bg-amber-100 text-amber-700',
  Analytics: 'bg-rose-100 text-rose-700',
  Technology: 'bg-indigo-100 text-indigo-700',
};

export default function ResourcesPage() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-white">
      {/* Hero */}
      <section className="relative flex items-center justify-center min-h-[40vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB] via-[#7C3AED] to-[#09090B]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(124,58,237,0.3),_transparent_70%)]" />
        <motion.div
          className="relative z-10 max-w-4xl mx-auto px-6 text-center py-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
            Resources &amp; Insights
          </h1>
          <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto">
            Expert guides, case studies, and tools to supercharge your lead
            generation.
          </p>
        </motion.div>
      </section>

      {/* Blog Grid */}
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
              Latest from the Blog
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-zinc-400 text-center mb-12 max-w-2xl mx-auto"
            >
              Actionable insights and expert advice to elevate your lead
              generation game.
            </motion.p>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={staggerContainer}
            >
              {blogPosts.map((post, i) => (
                <motion.article
                  key={i}
                  variants={fadeUp}
                  className="group bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-zinc-700 transition-colors"
                >
                  <div
                    className={`h-48 bg-gradient-to-br ${post.gradient} relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    <div className="absolute bottom-4 left-4">
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${categoryColors[post.category]}`}
                      >
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-[#2563EB] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-zinc-400 text-sm mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-zinc-500">
                        {post.readTime} read
                      </span>
                      <span className="text-sm text-[#2563EB] font-medium group-hover:underline cursor-pointer">
                        Read More &rarr;
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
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
              Case Studies
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-zinc-400 text-center mb-12 max-w-2xl mx-auto"
            >
              See how real companies transformed their lead generation with
              LeadFlow Pro.
            </motion.p>

            <div className="space-y-6">
              {caseStudies.map((study, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="flex flex-col md:flex-row items-stretch bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden hover:border-zinc-700 transition-colors"
                >
                  <div
                    className={`md:w-64 shrink-0 bg-gradient-to-br ${study.gradient} p-8 flex flex-col justify-center`}
                  >
                    <span className="text-sm font-medium text-white/70 uppercase tracking-wider">
                      {study.industry}
                    </span>
                    <h3 className="text-2xl font-bold mt-1">{study.company}</h3>
                  </div>
                  <div className="flex-1 p-8 flex flex-col md:flex-row items-start md:items-center gap-6">
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-zinc-500 uppercase mb-2">
                        Challenge
                      </h4>
                      <p className="text-zinc-300">{study.challenge}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <h4 className="text-sm font-medium text-zinc-500 uppercase mb-2">
                        Result
                      </h4>
                      <p className="text-xl font-bold text-[#10B981]">
                        {study.result}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Whitepapers & Guides */}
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
              Whitepapers &amp; Guides
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-zinc-400 text-center mb-12 max-w-2xl mx-auto"
            >
              In-depth resources to help you master lead generation.
            </motion.p>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              variants={staggerContainer}
            >
              {whitepapers.map((wp, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 hover:border-zinc-700 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center mb-4">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{wp.title}</h3>
                    <p className="text-zinc-400 text-sm mb-6">
                      {wp.description}
                    </p>
                  </div>
                  <button className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white font-medium hover:opacity-90 transition-opacity cursor-pointer">
                    Download Free
                  </button>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Webinars */}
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
              Upcoming Webinars
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-zinc-400 text-center mb-12 max-w-2xl mx-auto"
            >
              Join our experts for live sessions on the latest in lead
              generation.
            </motion.p>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              variants={staggerContainer}
            >
              {webinars.map((webinar, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 hover:border-zinc-700 transition-colors"
                >
                  <span className="text-sm font-medium text-[#7C3AED]">
                    {webinar.date}
                  </span>
                  <h3 className="text-lg font-semibold mt-2 mb-3">
                    {webinar.title}
                  </h3>
                  <p className="text-zinc-400 text-sm mb-6">
                    Speaker: {webinar.speaker}
                  </p>
                  <button className="w-full py-3 px-6 rounded-xl border border-[#7C3AED] text-[#7C3AED] font-medium hover:bg-[#7C3AED] hover:text-white transition-colors cursor-pointer">
                    Register
                  </button>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter CTA */}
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
            className="bg-gradient-to-br from-[#2563EB]/20 to-[#7C3AED]/20 rounded-3xl p-12 border border-zinc-800"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-zinc-400 mb-8 max-w-lg mx-auto">
              Get the latest lead generation tips, strategies, and industry
              insights delivered straight to your inbox every week.
            </p>
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-[#10B981] font-medium text-lg"
              >
                Thanks for subscribing! Check your inbox for a confirmation.
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-5 py-3 rounded-xl bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:border-[#2563EB] transition-colors"
                />
                <button
                  type="submit"
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white font-medium hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
