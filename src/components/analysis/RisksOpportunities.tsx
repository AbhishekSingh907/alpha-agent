'use client';

import { AnalysisResult } from '@/lib/types';
import { ShieldAlert, Lightbulb } from 'lucide-react';

interface RisksOpportunitiesProps {
  result: AnalysisResult;
}

export function RisksOpportunities({ result }: RisksOpportunitiesProps) {
  // Semicircle gauge parameters for Risk Score
  const rScore = result.riskScore || 25;
  const radius = 60;
  const strokeWidth = 10;
  const circumference = Math.PI * radius; // semicircle
  const strokeDashoffset = circumference - (rScore / 100) * circumference;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Risks Gauge overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Risk meter */}
        <div className="glass rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center text-center min-h-[250px]">
          <span className="text-xs uppercase font-mono font-bold text-slate-400 mb-4">
            RISK ASSESSMENT SCALE
          </span>

          <div className="relative flex items-end justify-center w-40 h-24 overflow-hidden">
            {/* SVG Semicircle gauge */}
            <svg className="w-36 h-36 absolute top-0">
              <circle
                cx="72"
                cy="72"
                r={radius}
                className="stroke-white/5 fill-transparent"
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={0}
                strokeLinecap="round"
                transform="rotate(180 72 72)"
              />
              <circle
                cx="72"
                cy="72"
                r={radius}
                className="fill-transparent stroke-accent-rose transition-all duration-1000"
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                transform="rotate(180 72 72)"
              />
            </svg>
            <div className="text-center pb-2 z-10">
              <span className="text-4xl font-black text-white">{rScore}</span>
              <span className="text-[10px] text-slate-500 block uppercase font-bold tracking-wider">
                Risk Factor
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-500 mt-4 leading-normal max-w-[200px]">
            {rScore < 30 ? 'Conservative low-risk score' : rScore < 60 ? 'Moderate exposure risk' : 'High structural risk profile'}
          </p>
        </div>

        {/* Dynamic header cards */}
        <div className="lg:col-span-2 glass rounded-3xl p-6 sm:p-8 flex flex-col justify-center">
          <span className="text-xs uppercase font-mono font-bold text-slate-400">
            DUE DILIGENCE REVIEW
          </span>
          <h3 className="text-2xl font-bold text-white mt-1">Underwriting Exposures</h3>
          <p className="text-sm text-slate-400 mt-2 leading-relaxed">
            Our audit examines multiple sectors, focusing on supply chains, interest rate curves, regulatory interventions, and competitor products. Below are the key findings.
          </p>
        </div>

      </div>

      {/* Risks & Opps columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        
        {/* Risks */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-accent-rose" />
            <h4 className="text-lg font-bold text-white uppercase tracking-wider font-mono text-sm text-slate-400">
              Critical Risk Factors
            </h4>
          </div>

          <div className="space-y-4">
            {result.risks.map((risk, idx) => (
              <div key={idx} className="glass rounded-2xl p-5 border-l-4 border-l-accent-rose/70 space-y-2">
                <div className="flex justify-between items-start gap-3">
                  <h5 className="font-bold text-white text-sm">{risk.title}</h5>
                  <span className="text-[9px] uppercase font-mono font-bold text-accent-rose bg-accent-rose/10 border border-accent-rose/20 px-2 py-0.5 rounded">
                    {risk.severity}
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{risk.description}</p>
                <span className="text-[10px] text-slate-500 font-mono block">
                  Category: {risk.category}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Opportunities */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-accent-emerald" />
            <h4 className="text-lg font-bold text-white uppercase tracking-wider font-mono text-sm text-slate-400">
              Future Catalysts
            </h4>
          </div>

          <div className="space-y-4">
            {result.opportunities.map((opp, idx) => (
              <div key={idx} className="glass rounded-2xl p-5 border-l-4 border-l-accent-emerald/70 space-y-2">
                <div className="flex justify-between items-start gap-3">
                  <h5 className="font-bold text-white text-sm">{opp.title}</h5>
                  <span className="text-[9px] uppercase font-mono font-bold text-accent-emerald bg-accent-emerald/10 border border-accent-emerald/20 px-2 py-0.5 rounded">
                    {opp.impact} Impact
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{opp.description}</p>
                <span className="text-[10px] text-slate-500 font-mono block">
                  Horizon: {opp.timeframe}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
