'use client';

import { motion } from 'framer-motion';
import { Bookmark, ArrowRight, Star, TrendingUp, DollarSign } from 'lucide-react';
import Link from 'next/link';

const mockBookmarks = [
  { company: 'Nvidia Corp.', ticker: 'NVDA', logo: '💚', sector: 'Semiconductors', mcap: '$3.10T', score: 94 },
  { company: 'Microsoft Corp.', ticker: 'MSFT', logo: 'Ⓜ️', sector: 'Software', mcap: '$3.15T', score: 88 },
  { company: 'Google Alphabet', ticker: 'GOOGL', logo: '🔍', sector: 'Internet Services', mcap: '$2.20T', score: 92 },
];

export default function BookmarksPage() {
  return (
    <div className="p-6 sm:p-10 space-y-8 select-none max-w-5xl mx-auto">
      <div>
        <span className="text-xs uppercase font-mono font-bold tracking-wider text-accent-blue">
          SAVED INTEL
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-white mt-1">Bookmarked Reports</h1>
        <p className="text-sm text-slate-400 mt-2">
          Your curated list of premium research and starred audits.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockBookmarks.map((item, idx) => (
          <motion.div
            key={item.ticker}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="glass rounded-3xl p-6 flex flex-col justify-between min-h-[220px] relative group overflow-hidden border border-white/5"
          >
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 rounded-full bg-accent-blue/5 blur-xl pointer-events-none" />
            
            <div className="flex items-start justify-between">
              <span className="text-3xl">{item.logo}</span>
              <Star className="h-4 w-4 text-accent-blue fill-accent-blue/30" />
            </div>

            <div className="mt-4">
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-white text-base truncate">{item.company}</h3>
                <span className="text-[9px] font-mono font-bold bg-white/5 border border-white/5 px-1.5 py-0.5 rounded text-slate-400">
                  {item.ticker}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">{item.sector}</p>
            </div>

            <div className="mt-6 border-t border-white/5 pt-4 flex items-center justify-between">
              <div>
                <p className="text-[9px] text-slate-500 font-mono uppercase">Valuation</p>
                <p className="text-sm font-bold text-white mt-0.5">{item.mcap}</p>
              </div>

              <Link
                href={`/analysis/${item.ticker.toLowerCase()}`}
                className="p-2 border border-white/5 bg-white/[0.02] hover:bg-white/5 hover:border-accent-blue/30 text-slate-400 hover:text-white rounded-xl transition-all flex items-center justify-center gap-2 text-xs"
              >
                <span>Report</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
