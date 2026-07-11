'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Loader2, CheckCircle2, ChevronRight, XCircle } from 'lucide-react';
import { AnalysisStep } from '@/lib/types';

interface AnalysisFlowProps {
  steps: AnalysisStep[];
  companyName: string;
  error: string | null;
  onCancel: () => void;
  onComplete: () => void;
}

export function AnalysisFlow({ steps, companyName, error, onCancel, onComplete }: AnalysisFlowProps) {
  const [completed, setCompleted] = useState(false);

  // Auto transition to results when done
  useEffect(() => {
    if (steps.length > 0 && steps.every(s => s.status === 'complete')) {
      const timer = setTimeout(() => {
        setCompleted(true);
        onComplete();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [steps, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl p-4 overflow-y-auto"
      >
        <div className="w-full max-w-2xl glass rounded-3xl p-6 sm:p-8 border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.8)] relative">
          
          {/* Header */}
          <div className="text-center max-w-md mx-auto mb-8">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-blue/10 text-accent-blue mb-4">
              <Search className="h-6 w-6 animate-pulse" />
            </div>
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Analyzing {companyName}
            </h3>
            <p className="text-sm text-slate-400 mt-2">
              APEX Neural core is executing real-time financial audits. This takes around 8-10 seconds.
            </p>
          </div>

          {/* Steps List */}
          <div className="space-y-4">
            {steps.map((step, idx) => {
              const isActive = step.status === 'active';
              const isComplete = step.status === 'complete';

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                    isActive
                      ? 'border-accent-blue/20 bg-accent-blue/5 glow-blue shadow-[0_0_20px_rgba(59,130,246,0.05)]'
                      : isComplete
                      ? 'border-white/5 bg-white/[0.01]'
                      : 'border-transparent bg-transparent opacity-40'
                  }`}
                >
                  {/* Status Indicator Icon */}
                  <div className="flex shrink-0">
                    {isActive ? (
                      <Loader2 className="h-5 w-5 text-accent-blue animate-spin" />
                    ) : isComplete ? (
                      <CheckCircle2 className="h-5 w-5 text-accent-emerald" />
                    ) : (
                      <div className="h-5 w-5 rounded-full border-2 border-slate-600 shrink-0" />
                    )}
                  </div>

                  {/* Text Details */}
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold leading-none ${isActive ? 'text-white' : isComplete ? 'text-slate-300' : 'text-slate-500'}`}>
                      {step.title}
                    </p>
                    <p className="text-xs text-slate-400 mt-1 truncate">
                      {step.description}
                    </p>
                  </div>

                  {isActive && (
                    <motion.div
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="text-[10px] uppercase font-mono font-bold tracking-wider text-accent-blue bg-accent-blue/10 border border-accent-blue/20 px-2 py-0.5 rounded"
                    >
                      Running
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Error Banner */}
          {error && (
            <div className="mt-6 flex items-start gap-3 p-4 rounded-xl border border-accent-rose/20 bg-accent-rose/5 text-accent-rose text-sm">
              <XCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Analysis Interrupted</p>
                <p className="text-xs text-slate-400 mt-1">{error}</p>
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="mt-8 flex justify-between items-center border-t border-white/5 pt-6">
            <button
              onClick={onCancel}
              className="text-xs font-semibold text-slate-400 hover:text-white transition-colors"
            >
              Cancel Audit
            </button>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
              <span>Secure SSE Session</span>
              <ChevronRight className="h-3 w-3" />
            </div>
          </div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}
