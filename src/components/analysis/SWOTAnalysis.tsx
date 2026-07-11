'use client';

import { AnalysisResult } from '@/lib/types';
import { CheckCircle2, AlertTriangle, ArrowUpRight, HelpCircle } from 'lucide-react';

interface SWOTAnalysisProps {
  result: AnalysisResult;
}

export function SWOTAnalysis({ result }: SWOTAnalysisProps) {
  const { swot } = result;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      <div className="max-w-2xl">
        <span className="text-xs uppercase font-mono font-bold text-slate-400">
          STRATEGIC AUDITING
        </span>
        <h3 className="text-2xl font-bold text-white mt-1">SWOT Matrix Audit</h3>
        <p className="text-sm text-slate-400 mt-2">
          A qualitative review of internal capabilities and external market exposures.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Strengths */}
        <div className="glass rounded-3xl p-6 sm:p-8 border-l-4 border-l-accent-emerald space-y-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-accent-emerald" />
            <h4 className="text-lg font-bold text-white uppercase tracking-tight">Strengths</h4>
          </div>
          <ul className="space-y-3">
            {swot.strengths.map((str, idx) => (
              <li key={idx} className="text-sm text-slate-300 leading-relaxed flex items-start gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-emerald shrink-0 mt-2" />
                {str}
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="glass rounded-3xl p-6 sm:p-8 border-l-4 border-l-accent-rose space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-accent-rose" />
            <h4 className="text-lg font-bold text-white uppercase tracking-tight">Weaknesses</h4>
          </div>
          <ul className="space-y-3">
            {swot.weaknesses.map((wk, idx) => (
              <li key={idx} className="text-sm text-slate-300 leading-relaxed flex items-start gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-rose shrink-0 mt-2" />
                {wk}
              </li>
            ))}
          </ul>
        </div>

        {/* Opportunities */}
        <div className="glass rounded-3xl p-6 sm:p-8 border-l-4 border-l-accent-blue space-y-4">
          <div className="flex items-center gap-2">
            <ArrowUpRight className="h-5 w-5 text-accent-blue" />
            <h4 className="text-lg font-bold text-white uppercase tracking-tight">Opportunities</h4>
          </div>
          <ul className="space-y-3">
            {swot.opportunities.map((opp, idx) => (
              <li key={idx} className="text-sm text-slate-300 leading-relaxed flex items-start gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-blue shrink-0 mt-2" />
                {opp}
              </li>
            ))}
          </ul>
        </div>

        {/* Threats */}
        <div className="glass rounded-3xl p-6 sm:p-8 border-l-4 border-l-accent-purple space-y-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-accent-purple" />
            <h4 className="text-lg font-bold text-white uppercase tracking-tight">Threats</h4>
          </div>
          <ul className="space-y-3">
            {swot.threats.map((thr, idx) => (
              <li key={idx} className="text-sm text-slate-300 leading-relaxed flex items-start gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-purple shrink-0 mt-2" />
                {thr}
              </li>
            ))}
          </ul>
        </div>

      </div>

    </div>
  );
}
