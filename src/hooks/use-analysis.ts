'use client';

import { useState, useCallback, useRef } from 'react';
import { AnalysisResult, AnalysisStep } from '@/lib/types';

export type AnalysisStatus = 'idle' | 'analyzing' | 'complete' | 'error';

export function useAnalysis() {
  const [status, setStatus] = useState<AnalysisStatus>('idle');
  const [steps, setSteps] = useState<AnalysisStep[]>([]);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const analyze = useCallback(async (companyName: string) => {
    // Abort any existing analysis
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    setStatus('analyzing');
    setResult(null);
    setError(null);
    setSteps([]);

    try {
      const response = await fetch(`/api/analyze?company=${encodeURIComponent(companyName)}`, {
        signal: abortController.signal,
      });

      if (!response.ok) throw new Error('Analysis failed');

      const reader = response.body?.getReader();
      if (!reader) throw new Error('No response body');

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const data = line.slice(6);
          if (data === '[DONE]') continue;

          try {
            const parsed = JSON.parse(data);
            if (parsed.type === 'step') {
              setSteps(prev => {
                const existing = prev.findIndex(s => s.id === parsed.step.id);
                if (existing >= 0) {
                  const updated = [...prev];
                  updated[existing] = parsed.step;
                  return updated;
                }
                return [...prev, parsed.step];
              });
            } else if (parsed.type === 'result') {
              setResult(parsed.data);
              setStatus('complete');
            } else if (parsed.type === 'error') {
              setError(parsed.error || 'Analysis failed');
              setStatus('error');
              return; // Stop processing
            }
          } catch {
            // Skip unparseable lines
          }
        }
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') return;
      setError(err instanceof Error ? err.message : 'Analysis failed');
      setStatus('error');
    }
  }, []);

  const reset = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setStatus('idle');
    setSteps([]);
    setResult(null);
    setError(null);
  }, []);

  return { status, steps, result, error, analyze, reset };
}
