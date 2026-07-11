'use client';

import { useState } from 'react';
import { AnalysisResult } from '@/lib/types';
import { Download, Copy, Share2, Bookmark, BookmarkCheck } from 'lucide-react';

interface ReportActionsProps {
  result: AnalysisResult;
}

export function ReportActions({ result }: ReportActionsProps) {
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const triggerStatus = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const handleCopy = () => {
    const text = `APEX AI AUDIT REPORT: ${result.company.name} (${result.company.ticker})
    Recommendation: ${result.recommendation} (Confidence: ${result.confidenceScore}%)
    Executive Summary: ${result.executiveSummary}
    Free Cash Flow: ${result.financials.freeCashFlow}
    P/E Ratio: ${result.financials.peRatio}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    triggerStatus('Summary copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(result, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `apex_report_${result.company.id}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    triggerStatus('JSON database exported!');
  };

  const handleStubs = (type: string) => {
    triggerStatus(`${type} export is ready for production integration!`);
  };

  return (
    <div className="relative flex items-center gap-2">
      {/* Toast Notification HUD */}
      {statusMsg && (
        <div className="absolute right-0 bottom-full mb-2 bg-[#07051a] border border-white/10 px-3 py-1.5 rounded-lg shadow-lg text-xs font-mono font-bold text-accent-blue whitespace-nowrap animate-in fade-in slide-in-from-bottom-1 duration-200">
          {statusMsg}
        </div>
      )}

      {/* Bookmark */}
      <button
        onClick={() => {
          setBookmarked(!bookmarked);
          triggerStatus(!bookmarked ? 'Added to console bookmarks!' : 'Removed from bookmarks!');
        }}
        className="p-2 border border-white/5 bg-white/[0.02] hover:bg-white/5 rounded-xl text-slate-400 hover:text-white transition-colors"
      >
        {bookmarked ? <BookmarkCheck className="h-4 w-4 text-accent-emerald" /> : <Bookmark className="h-4 w-4" />}
      </button>

      {/* Copy Summary */}
      <button
        onClick={handleCopy}
        className="p-2 border border-white/5 bg-white/[0.02] hover:bg-white/5 rounded-xl text-slate-400 hover:text-white transition-colors"
      >
        <Copy className="h-4 w-4" />
      </button>

      {/* Share stub */}
      <button
        onClick={() => handleStubs('Share Link')}
        className="p-2 border border-white/5 bg-white/[0.02] hover:bg-white/5 rounded-xl text-slate-400 hover:text-white transition-colors hidden sm:block"
      >
        <Share2 className="h-4 w-4" />
      </button>

      {/* Export JSON */}
      <button
        onClick={handleExportJSON}
        className="flex items-center gap-1.5 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/5 px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
      >
        <Download className="h-3.5 w-3.5" />
        Export
      </button>
    </div>
  );
}
