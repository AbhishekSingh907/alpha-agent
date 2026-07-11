'use client';

import { useEffect } from 'react';

import { useRouter } from 'next/navigation';
import { useAnalysis } from '@/hooks/use-analysis';
import { SearchBox } from '@/components/dashboard/SearchBox';
import { AnalysisFlow } from '@/components/analysis/AnalysisFlow';
import { TrendingUp, Award, Target, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const defaultRecentAudits = [
  { company: 'Apple Inc.', ticker: 'AAPL', logo: '🍎', date: '2026-07-04', recommendation: 'INVEST', score: 92 },
  { company: 'Microsoft Corp.', ticker: 'MSFT', logo: 'Ⓜ️', date: '2026-07-03', recommendation: 'INVEST', score: 94 },
];

export default function DashboardPage() {
  const router = useRouter();
  const { status, steps, result, error, analyze, reset } = useAnalysis();

  const handleAnalyze = (companyName: string) => {
    analyze(companyName);
  };

  // Auto-navigate when analysis is complete
  useEffect(() => {
    if (status === 'complete' && result) {
      sessionStorage.setItem('aura_last_result', JSON.stringify(result));
      // Ensure ID is set, fallback to slug from name
      const id = result.company.id || result.company.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      router.push(`/analysis/${encodeURIComponent(id)}`);
    }
  }, [status, result, router]);

  const handleComplete = () => {}; // kept for AnalysisFlow compatibility

  return (
    <div className="relative min-h-screen px-6 py-12 select-none">
      
      {/* Overlay Analysis Flow */}
      {(status === 'analyzing' || status === 'complete' || status === 'error') && (
        <AnalysisFlow
          steps={steps}
          companyName={result?.company?.name || 'Enterprise'}
          error={error}
          onCancel={reset}
          onComplete={handleComplete}
        />
      )}

      <div className="mx-auto max-w-5xl space-y-12">
        {/* Welcome Header */}
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase font-mono font-bold tracking-wider text-accent-blue">
            RESEARCH TERMINAL CONSOLE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-heading">
            Welcome back, Researcher
          </h2>
          <p className="text-sm text-slate-400">
            Query corporate statements, evaluate capital allocations, and run risk scores from the command line below.
          </p>
        </div>

        {/* Center Search Widget */}
        <div className="py-8 border-y border-white/5 bg-white/[0.01] rounded-3xl p-6 sm:p-8 backdrop-blur-md">
          <div className="text-center max-w-md mx-auto mb-6">
            <h3 className="text-lg font-bold text-white">Select company for audit</h3>
            <p className="text-xs text-slate-400 mt-1">
              Select one of our 12 pre-loaded corporations (e.g. Apple, Microsoft, Reliance, TCS, HDFC Bank) or run any custom name.
            </p>
          </div>
          <SearchBox onAnalyze={handleAnalyze} />
        </div>

        {/* Console stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass rounded-2xl p-5 flex items-center gap-4 interactive-card">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-blue/10 text-accent-blue">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total Audits</p>
              <p className="text-xl font-black text-white mt-0.5">2,847</p>
            </div>
          </div>
          <div className="glass rounded-2xl p-5 flex items-center gap-4 interactive-card">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-purple/10 text-accent-purple">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Avg Confidence</p>
              <p className="text-xl font-black text-white mt-0.5">87.3%</p>
            </div>
          </div>
          <div className="glass rounded-2xl p-5 flex items-center gap-4 interactive-card">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-emerald/10 text-accent-emerald">
              <Target className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Pass Verdict Rate</p>
              <p className="text-xl font-black text-white mt-0.5">26.8%</p>
            </div>
          </div>
          <div className="glass rounded-2xl p-5 flex items-center gap-4 interactive-card">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-cyan/10 text-accent-cyan">
              <Activity className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Neural Engine</p>
              <p className="text-xl font-black text-white mt-0.5">v2.4 Active</p>
            </div>
          </div>
        </div>

        {/* Recent Audits section */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
              Recent Audits
            </h3>
            <span className="text-xs text-slate-500 font-mono">Live feed</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {defaultRecentAudits.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.01 }}
                className="flex items-center gap-4 glass hover-glow p-5 rounded-2xl cursor-pointer"
                onClick={() => handleAnalyze(item.company)}
              >
                <span className="text-2xl">{item.logo}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white truncate">{item.company}</p>
                  <p className="text-xs text-slate-400">{item.ticker} • {item.date}</p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="text-xs font-mono font-bold text-accent-emerald bg-accent-emerald/10 border border-accent-emerald/20 px-2 py-0.5 rounded">
                    {item.recommendation}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">Score {item.score}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
