'use client';

import { motion } from 'framer-motion';
import { Search, BarChart4, ClipboardCheck } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Enter company name',
    description: 'Type any global ticker or enterprise name. Choose from suggestions or let our neural engine synthesize data dynamically.'
  },
  {
    number: '02',
    icon: BarChart4,
    title: 'Deep quantitative analysis',
    description: 'AURA streams through 8 layers of audit, parsing balance sheets, checking competitive margins, and indexing sentiment feeds.'
  },
  {
    number: '03',
    icon: ClipboardCheck,
    title: 'Get sovereign decision',
    description: 'Receive a clear INVEST or PASS verdict backed by confidence ratings, risks, opportunities, and modular visual charts.'
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 relative border-t border-white/5">
      <div className="mx-auto max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-accent-purple">
            THE PIPELINE
          </h2>
          <h3 className="text-3xl font-extrabold sm:text-5xl mt-3 gradient-text">
            Three steps to sovereign research
          </h3>
          <p className="text-slate-400 mt-4">
            AURA operates as a sovereign agent workflow, automating the tedious research cycle of checking SEC files and market data down to a single click.
          </p>
        </div>

        {/* Steps container */}
        <div className="relative">
          {/* Timeline Connector Line (Desktop) */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-accent-blue/20 via-accent-purple/20 to-accent-cyan/20 -translate-y-1/2 hidden lg:block" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className="flex flex-col items-center lg:items-start text-center lg:text-left bg-white/[0.01] border border-white/5 p-8 rounded-2xl backdrop-blur-md relative group hover:border-white/10 transition-colors"
                >
                  {/* Step counter */}
                  <span className="text-5xl font-black bg-gradient-to-r from-accent-blue/35 to-accent-purple/35 bg-clip-text text-transparent group-hover:from-accent-blue group-hover:to-accent-purple transition-all">
                    {step.number}
                  </span>

                  {/* Icon */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white my-4 shadow-inner">
                    <Icon className="h-5 w-5 text-accent-blue" />
                  </div>

                  <h4 className="text-xl font-bold text-white tracking-tight">
                    {step.title}
                  </h4>
                  <p className="text-slate-400 mt-3 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
