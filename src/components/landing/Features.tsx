'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Brain, Shield, Target, Newspaper, BarChart3 } from 'lucide-react';

const featuresList = [
  {
    icon: TrendingUp,
    title: 'Financial statement analysis',
    description: 'Scans 5 years of historical reports, tracking revenue, income, margins, debt-to-equity and multiple ratios.',
    color: 'from-blue-500 to-indigo-500'
  },
  {
    icon: Brain,
    title: 'AI valuation and verdict',
    description: 'Generates structured bull and bear cases, weighs catalysts, and recommends to INVEST or PASS with confidence scores.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Shield,
    title: 'Multi-risk scoring',
    description: 'Highlights critical regulatory, financial, geopolitical, and macroeconomic risks before committing capital.',
    color: 'from-rose-500 to-orange-500'
  },
  {
    icon: Target,
    title: 'Competitive landscape mapping',
    description: 'Identifies core competitors, compares valuation metrics, and outlines key defensive moats.',
    color: 'from-emerald-500 to-teal-500'
  },
  {
    icon: Newspaper,
    title: 'Live news sentiment feed',
    description: 'Sifts through major financial outlets and indexes real-time positive, neutral, or negative market events.',
    color: 'from-cyan-500 to-blue-500'
  },
  {
    icon: BarChart3,
    title: 'Interactive visualizations',
    description: 'Visualizes corporate strength via revenue area charts, growth radar vectors, and risk-gauge meters.',
    color: 'from-amber-500 to-yellow-500'
  }
];

export function Features() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring' as const, stiffness: 80 } },
  };

  return (
    <section id="features" className="py-24 px-6 relative">
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
        <div className="h-[400px] w-[800px] rounded-full bg-accent-blue/5 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-accent-blue">
            INTELLIGENT SYSTEMS
          </h2>
          <h3 className="text-3xl font-extrabold sm:text-5xl mt-3 gradient-text">
            Powered by next-gen financial intelligence
          </h3>
          <p className="text-slate-400 mt-4">
            AURA AI isn&apos;t a static filter. It processes companies through dedicated financial models, comparative matrices, and news sentiment feeds to deliver high-conviction decisions.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {featuresList.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="group relative rounded-2xl border border-white/5 bg-white/[0.02] p-8 hover:bg-white/[0.04] transition-all hover:border-white/10"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-accent-blue/0 to-accent-purple/0 opacity-0 group-hover:opacity-10 group-hover:from-accent-blue/10 group-hover:to-accent-purple/10 transition-opacity pointer-events-none blur-md" />

                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr ${feature.color} p-2.5 text-white mb-6 shadow-md shadow-black/40`}>
                  <Icon className="h-6 w-6 animate-pulse-glow" />
                </div>

                <h4 className="text-xl font-semibold text-white tracking-tight">
                  {feature.title}
                </h4>
                <p className="text-slate-400 mt-3 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
