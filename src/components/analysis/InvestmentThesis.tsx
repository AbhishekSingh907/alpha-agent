'use client';

import { AnalysisResult } from '@/lib/types';
import { BookOpen, AlertCircle, Sparkles } from 'lucide-react';

interface InvestmentThesisProps {
  result: AnalysisResult;
}

export function InvestmentThesis({ result }: InvestmentThesisProps) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      <div>
        <span className="text-xs uppercase font-mono font-bold text-slate-400">
          INVESTMENT UNDERWRITING
        </span>
        <h3 className="text-2xl font-bold text-white mt-1">Sovereign Investment Thesis</h3>
        <p className="text-sm text-slate-400 mt-2">
          An in-depth writeup synthesizing financial audits and competitive moats.
        </p>
      </div>

      {/* Main Thesis block */}
      <div className="glass rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-accent-blue mb-2">
          <Sparkles className="h-5 w-5" />
          <span className="text-xs font-bold uppercase tracking-wider font-mono">
            Audit Consensus Summary
          </span>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
          {result.investmentThesis}
        </p>
      </div>

      {/* Bull and Bear cases */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Bull Case */}
        <div className="glass rounded-3xl p-6 sm:p-8 border-t-4 border-t-accent-emerald space-y-3">
          <div className="flex items-center gap-2 text-accent-emerald">
            <BookOpen className="h-5 w-5" />
            <h4 className="text-lg font-bold text-white uppercase tracking-tight">The Bull Case Catalyst</h4>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            {result.bullCase}
          </p>
        </div>

        {/* Bear Case */}
        <div className="glass rounded-3xl p-6 sm:p-8 border-t-4 border-t-accent-rose space-y-3">
          <div className="flex items-center gap-2 text-accent-rose">
            <AlertCircle className="h-5 w-5" />
            <h4 className="text-lg font-bold text-white uppercase tracking-tight">The Bear Case Risk</h4>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            {result.bearCase}
          </p>
        </div>

      </div>

      {/* Sources Citations list */}
      <div className="border-t border-white/5 pt-8">
        <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 font-mono mb-4">
          Citations & Source References
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {result.sources.map((src, idx) => (
            <a
              key={idx}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 glass rounded-xl hover:border-white/10 hover:bg-white/[0.04] transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-slate-500 bg-white/5 px-2 py-0.5 rounded border border-white/5 uppercase">
                  {src.type}
                </span>
                <span className="text-xs font-semibold text-white truncate max-w-[200px]">
                  {src.title}
                </span>
              </div>
              <span className="text-[10px] text-accent-blue font-mono group-hover:underline">
                View Source &rarr;
              </span>
            </a>
          ))}
        </div>
      </div>

    </div>
  );
}
