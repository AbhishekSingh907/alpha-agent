'use client';

import { motion } from 'framer-motion';
import { Clock, ArrowRight, TrendingUp, ShieldAlert, Award } from 'lucide-react';
import Link from 'next/link';

const mockHistory = [
  { company: 'Apple Inc.', ticker: 'AAPL', logo: '🍎', date: '2026-07-11', recommendation: 'INVEST', score: 85, risk: 'Low' },
  { company: 'Nvidia Corp.', ticker: 'NVDA', logo: '💚', date: '2026-07-10', recommendation: 'INVEST', score: 94, risk: 'Medium' },
  { company: 'Tesla Inc.', ticker: 'TSLA', logo: '⚡', date: '2026-07-09', recommendation: 'PASS', score: 48, risk: 'High' },
  { company: 'Microsoft Corp.', ticker: 'MSFT', logo: 'Ⓜ️', date: '2026-07-08', recommendation: 'INVEST', score: 88, risk: 'Low' },
  { company: 'Meta Platforms', ticker: 'META', logo: 'Ⓜ️', date: '2026-07-05', recommendation: 'INVEST', score: 82, risk: 'Medium' },
];

export default function HistoryPage() {
  return (
    <div className="p-6 sm:p-10 space-y-8 select-none max-w-5xl mx-auto">
      <div>
        <span className="text-xs uppercase font-mono font-bold tracking-wider text-accent-blue">
          AUDIT ARCHIVES
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-white mt-1">Research History</h1>
        <p className="text-sm text-slate-400 mt-2">
          Access previously compiled research reports and investment analyses.
        </p>
      </div>

      <div className="glass rounded-3xl overflow-hidden border border-white/5 bg-[#07051a]/30">
        <div className="divide-y divide-white/5">
          {mockHistory.map((item, idx) => (
            <motion.div
              key={item.ticker}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="p-5 flex items-center justify-between hover:bg-white/[0.02] transition-colors"
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl">{item.logo}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-white text-base">{item.company}</h3>
                    <span className="text-[10px] font-mono font-bold bg-white/5 border border-white/5 px-2 py-0.5 rounded text-slate-400">
                      {item.ticker}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {item.date}
                    </span>
                    <span>•</span>
                    <span className={item.risk === 'Low' ? 'text-accent-emerald' : item.risk === 'Medium' ? 'text-accent-purple' : 'text-accent-rose'}>
                      {item.risk} Risk
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right hidden sm:block">
                  <span className={`inline-flex items-center gap-1 text-xs font-mono font-bold px-2 py-0.5 rounded ${
                    item.recommendation === 'INVEST' ? 'bg-accent-emerald/10 text-accent-emerald' : 'bg-accent-rose/10 text-accent-rose'
                  }`}>
                    {item.recommendation}
                  </span>
                  <p className="text-[10px] text-slate-500 mt-1">Verdict Verdict</p>
                </div>

                <div className="text-right">
                  <span className="text-base font-black text-white flex items-center gap-1 justify-end">
                    <Award className="h-4 w-4 text-accent-blue" />
                    {item.score}
                  </span>
                  <p className="text-[10px] text-slate-500 mt-1">Score</p>
                </div>

                <Link
                  href={`/analysis/${item.ticker.toLowerCase()}`}
                  className="p-2 border border-white/5 bg-white/[0.02] hover:bg-white/5 text-slate-400 hover:text-white rounded-xl transition-colors"
                >
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
