'use client';

import { AnalysisResult } from '@/lib/types';
import { ShieldCheck, TrendingUp, Building2, Wallet } from 'lucide-react';

interface ExecutiveSummaryProps {
  result: AnalysisResult;
}

export function ExecutiveSummary({ result }: ExecutiveSummaryProps) {
  const isInvest = result.recommendation === 'INVEST';

  // SVG parameters for circular score gauge
  const radius = 50;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (result.confidenceScore / 100) * circumference;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Hero Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Verdict Box */}
        <div className="lg:col-span-2 glass rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden min-h-[300px]">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-accent-blue/5 blur-3xl pointer-events-none" />
          
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-mono font-bold text-slate-400 bg-white/5 border border-white/5 px-2.5 py-1 rounded">
                AUDITED VERDICT
              </span>
            </div>
            
            <div className="mt-6">
              <span
                className={`text-5xl font-black tracking-tighter uppercase inline-flex items-center gap-3 ${
                  isInvest ? 'text-accent-emerald' : 'text-accent-rose'
                }`}
              >
                {isInvest ? '✅ INVEST' : '❌ PASS'}
              </span>
              <p className="text-sm text-slate-400 mt-4 leading-relaxed max-w-xl">
                {result.executiveSummary}
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-white/5 pt-6 flex flex-wrap gap-6 text-xs text-slate-500 font-mono">
            <div>
              <span>VERDICT ID: </span>
              <span className="text-white">#{result.company.ticker}-DEC-2026</span>
            </div>
            <div>
              <span>AI CONFIDENCE: </span>
              <span className="text-white">{result.confidenceScore}%</span>
            </div>
          </div>
        </div>

        {/* Confidence Gauge */}
        <div className="glass rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[300px]">
          <span className="text-xs uppercase font-mono font-bold text-slate-400 mb-6">
            CONFIDENCE RATING
          </span>

          <div className="relative flex items-center justify-center">
            {/* SVG Circle Gauge */}
            <svg className="w-36 h-36 transform -rotate-90">
              <circle
                cx="72"
                cy="72"
                r={radius}
                className="stroke-white/5 fill-transparent"
                strokeWidth={strokeWidth}
              />
              <circle
                cx="72"
                cy="72"
                r={radius}
                className={`fill-transparent transition-all duration-1000 ${
                  isInvest ? 'stroke-accent-emerald' : 'stroke-accent-rose'
                }`}
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-3xl font-black text-white">{result.confidenceScore}</span>
              <span className="text-xs text-slate-400 block font-mono">Percent</span>
            </div>
          </div>

          <p className="text-xs text-slate-400 mt-6 max-w-[200px]">
            Determined by quantitative analysis of historical records and market positioning.
          </p>
        </div>

      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase font-mono font-bold text-slate-400">Market Cap</span>
            <Building2 className="h-4 w-4 text-accent-blue" />
          </div>
          <div>
            <p className="text-2xl font-black text-white">{result.company.marketCap}</p>
            <p className="text-xs text-slate-500 mt-1">Enterprise valuation</p>
          </div>
        </div>

        <div className="glass rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase font-mono font-bold text-slate-400">Revenue (LTM)</span>
            <TrendingUp className="h-4 w-4 text-accent-purple" />
          </div>
          <div>
            <p className="text-2xl font-black text-white">
              ${result.financials.revenue[result.financials.revenue.length - 1].value}B
            </p>
            <p className="text-xs text-slate-500 mt-1">Trailing twelve months</p>
          </div>
        </div>

        <div className="glass rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase font-mono font-bold text-slate-400">Risk Score</span>
            <ShieldCheck className="h-4 w-4 text-accent-rose" />
          </div>
          <div>
            <p className="text-2xl font-black text-white">{result.riskScore}/100</p>
            <p className="text-xs text-slate-500 mt-1">Audit severity scale</p>
          </div>
        </div>

        <div className="glass rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase font-mono font-bold text-slate-400">Free Cash Flow</span>
            <Wallet className="h-4 w-4 text-accent-emerald" />
          </div>
          <div>
            <p className="text-2xl font-black text-white">{result.financials.freeCashFlow}</p>
            <p className="text-xs text-slate-500 mt-1">Liquid operational yield</p>
          </div>
        </div>
      </div>

      {/* Description & Core Operations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-white/5 pt-8">
        <div>
          <h3 className="text-lg font-bold text-white mb-3">Business Model Overview</h3>
          <p className="text-sm text-slate-400 leading-relaxed">{result.businessModel}</p>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white mb-3">Market Positioning Moat</h3>
          <p className="text-sm text-slate-400 leading-relaxed">{result.marketPosition}</p>
        </div>
      </div>

    </div>
  );
}
