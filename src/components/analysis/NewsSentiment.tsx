'use client';

import { AnalysisResult } from '@/lib/types';
import { Newspaper, Calendar } from 'lucide-react';

interface NewsSentimentProps {
  result: AnalysisResult;
}

export function NewsSentiment({ result }: NewsSentimentProps) {
  const news = result.newsSentiment;

  // Simple distribution summary
  const positiveCount = news.filter(n => n.sentiment === 'positive').length;
  const negativeCount = news.filter(n => n.sentiment === 'negative').length;
  const neutralCount = news.filter(n => n.sentiment === 'neutral').length;
  const total = news.length || 1;

  const posPct = Math.round((positiveCount / total) * 100);
  const negPct = Math.round((negativeCount / total) * 100);
  const neuPct = Math.round((neutralCount / total) * 100);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      <div>
        <span className="text-xs uppercase font-mono font-bold text-slate-400">
          MARKET INTELLIGENCE
        </span>
        <h3 className="text-2xl font-bold text-white mt-1">Sentiment Analytics</h3>
        <p className="text-sm text-slate-400 mt-2">
          Tracking news reports and indexing semantic signals for public exposure audits.
        </p>
      </div>

      {/* Distribution percentages bar */}
      <div className="glass rounded-3xl p-6 sm:p-8 space-y-4">
        <span className="text-xs uppercase font-mono font-bold text-slate-400">
          Global Sentiment Index
        </span>
        
        <div className="space-y-2">
          <div className="h-4 w-full rounded-full bg-white/5 overflow-hidden flex">
            <div style={{ width: `${posPct}%` }} className="bg-accent-emerald h-full transition-all" />
            <div style={{ width: `${neuPct}%` }} className="bg-slate-500 h-full transition-all" />
            <div style={{ width: `${negPct}%` }} className="bg-accent-rose h-full transition-all" />
          </div>
          
          <div className="flex flex-wrap gap-6 text-xs font-mono">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-accent-emerald" />
              <span className="text-white">Positive: {posPct}%</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-slate-500" />
              <span className="text-white">Neutral: {neuPct}%</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-accent-rose" />
              <span className="text-white">Negative: {negPct}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* News timeline list */}
      <div className="space-y-4">
        {news.map((item, idx) => {
          const isPos = item.sentiment === 'positive';
          const isNeg = item.sentiment === 'negative';

          return (
            <div key={idx} className="glass rounded-2xl p-5 sm:p-6 space-y-4 hover:border-white/10 transition-colors">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Newspaper className="h-4 w-4 text-accent-blue" />
                  <span className="text-xs text-slate-400 font-semibold">{item.source}</span>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono">
                  <div className="flex items-center gap-1 text-slate-500">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{item.date}</span>
                  </div>
                  <span className={`uppercase font-bold px-2 py-0.5 rounded text-[9px] border ${
                    isPos
                      ? 'bg-accent-emerald/10 text-accent-emerald border-accent-emerald/20'
                      : isNeg
                      ? 'bg-accent-rose/10 text-accent-rose border-accent-rose/20'
                      : 'bg-white/5 text-slate-400 border-white/5'
                  }`}>
                    {item.sentiment}
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <h4 className="text-base font-bold text-white tracking-tight">{item.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{item.summary}</p>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
