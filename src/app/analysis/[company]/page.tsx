'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { ArrowLeft, Sparkles } from 'lucide-react';
import Link from 'next/link';

import { companyDatabase, generateDynamicCompanyData } from '@/lib/company-data';
import { AnalysisResult } from '@/lib/types';

import { ExecutiveSummary } from '@/components/analysis/ExecutiveSummary';
import { FinancialHealth } from '@/components/analysis/FinancialHealth';
import { SWOTAnalysis } from '@/components/analysis/SWOTAnalysis';
import { CompetitiveAnalysis } from '@/components/analysis/CompetitiveAnalysis';
import { RisksOpportunities } from '@/components/analysis/RisksOpportunities';
import { InvestmentThesis } from '@/components/analysis/InvestmentThesis';
import { NewsSentiment } from '@/components/analysis/NewsSentiment';
import { ReportActions } from '@/components/analysis/ReportActions';
import { AIChat } from '@/components/shared/AIChat';


export default function AnalysisResultsPage() {
  const params = useParams();
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [activeTab, setActiveTab] = useState('summary');

  useEffect(() => {
    const companyId = params.company as string;
    
    // 1. Always use sessionStorage if available (this is the real AI result)
    const stored = sessionStorage.getItem('aura_last_result');
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as AnalysisResult;
        setResult(parsed);
        return;
      } catch {
        // Fallback to database
      }
    }

    // 2. Load from database directly or generate dynamically
    const decodedId = decodeURIComponent(companyId);
    const dbMatch = companyDatabase[decodedId] || 
                    Object.values(companyDatabase).find(item => item.company.id === decodedId);
    
    if (dbMatch) {
      setResult(dbMatch);
    } else {
      // Reconstruct company name from ID
      const name = decodedId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      setResult(generateDynamicCompanyData(name));
    }
  }, [params.company]);

  if (!result) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-[#030014] text-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent-blue" />
        <span className="text-xs text-slate-400 mt-4 font-mono">Loading APEX report...</span>
      </div>
    );
  }

  const tabs = [
    { id: 'summary', label: 'Executive Summary' },
    { id: 'financials', label: 'Financial Health' },
    { id: 'swot', label: 'SWOT Profile' },
    { id: 'competitors', label: 'Competitors' },
    { id: 'risks', label: 'Risks & Opps' },
    { id: 'thesis', label: 'Investment Thesis' },
    { id: 'news', label: 'News Sentiment' },
  ];

  return (
    <div className="min-h-screen bg-[#030014] pb-24 text-white">
      {/* Top Banner Header */}
      <header className="sticky top-0 z-40 bg-[#030014]/80 border-b border-white/5 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="p-2 border border-white/5 bg-white/[0.02] hover:bg-white/5 rounded-xl text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">{result.company.logo}</span>
                <h1 className="text-xl font-bold tracking-tight">{result.company.name}</h1>
                <span className="text-xs font-mono font-bold text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/5">
                  {result.company.ticker}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {result.company.sector} • {result.company.industry}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <ReportActions result={result} />
            
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono hidden md:flex">
              <Sparkles className="h-3.5 w-3.5 text-accent-blue" />
              <span>APEX Audit Valid</span>
            </div>
          </div>

        </div>
      </header>

      {/* Tabs Navigation */}
      <div className="border-b border-white/5 bg-[#07051a]/30">
        <div className="mx-auto max-w-7xl px-6">
          <nav className="flex gap-6 overflow-x-auto py-3 no-scrollbar">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-sm font-semibold tracking-tight pb-2 border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-accent-blue text-white'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tab Panels */}
      <main className="mx-auto max-w-7xl px-6 mt-8">
        {activeTab === 'summary' && <ExecutiveSummary result={result} />}
        {activeTab === 'financials' && <FinancialHealth result={result} />}
        {activeTab === 'swot' && <SWOTAnalysis result={result} />}
        {activeTab === 'competitors' && <CompetitiveAnalysis result={result} />}
        {activeTab === 'risks' && <RisksOpportunities result={result} />}
        {activeTab === 'thesis' && <InvestmentThesis result={result} />}
        {activeTab === 'news' && <NewsSentiment result={result} />}
      </main>

      <AIChat result={result} />
    </div>

  );
}
