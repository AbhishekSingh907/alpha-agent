'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, Sparkles, Mic } from 'lucide-react';
import { searchCompanies } from '@/lib/company-data';
import { Company } from '@/lib/types';

interface SearchBoxProps {
  onAnalyze: (companyName: string) => void;
}

const placeholders = [
  'Search Apple...',
  'Search Microsoft...',
  'Search Reliance...',
  'Search Nvidia...',
  'Search Tesla...',
  'Search HDFC Bank...',
];

export function SearchBox({ onAnalyze }: SearchBoxProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Company[]>([]);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Cycle placeholder texts
  useEffect(() => {
    const timer = setInterval(() => {
      setPlaceholderIdx(prev => (prev + 1) % placeholders.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Handle autocomplete search
  useEffect(() => {
    if (query.trim().length > 0) {
      const results = searchCompanies(query);
      setSuggestions(results);
    } else {
      setSuggestions([]);
    }
  }, [query]);

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (companyName: string) => {
    setQuery(companyName);
    setSuggestions([]);
    setIsFocused(false);
    onAnalyze(companyName);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onAnalyze(query);
      setIsFocused(false);
    }
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto z-20">
      <form onSubmit={handleSubmit} className="relative">
        <div
          className={`flex items-center gap-3 glass rounded-2xl px-5 py-4 transition-all duration-300 ${
            isFocused
              ? 'ring-2 ring-accent-blue/50 border-accent-blue/30 shadow-[0_0_30px_rgba(59,130,246,0.2)] bg-black/60'
              : 'hover:bg-white/[0.04]'
          }`}
        >
          <Search className={`h-5 w-5 ${isFocused ? 'text-accent-blue' : 'text-slate-400'}`} />
          
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            placeholder={placeholders[placeholderIdx]}
            className="flex-1 bg-transparent text-white font-medium outline-none placeholder:text-slate-500 placeholder:transition-all text-base sm:text-lg"
          />

          <button
            type="button"
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors hidden sm:block"
          >
            <Mic className="h-4 w-4" />
          </button>

          <button
            type="submit"
            disabled={!query.trim()}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple px-5 py-2.5 text-xs font-semibold text-white shadow-md disabled:opacity-50 disabled:pointer-events-none hover:scale-[1.02] active:scale-[0.98] transition-all glow-btn hover-glow"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Analyze
          </button>
        </div>
      </form>

      {/* Autocomplete Dropdown */}
      {isFocused && suggestions.length > 0 && (
        <div
          ref={dropdownRef}
          className="absolute top-full left-0 right-0 mt-2 glass-strong rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.5)] border-white/10 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200"
        >
          <div className="py-2">
            <div className="px-4 py-2 border-b border-white/5">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
                Suggestions
              </span>
            </div>
            <div className="max-h-[300px] overflow-y-auto">
              {suggestions.map((company, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelect(company.name)}
                  className="flex items-center gap-3 w-full px-4 py-3 hover:bg-white/[0.04] text-left transition-colors group border-b border-white/5 last:border-b-0"
                >
                  <span className="text-xl">{company.logo}</span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white group-hover:text-accent-blue transition-colors">
                      {company.name}
                    </p>
                    <p className="text-xs text-slate-400">{company.sector}</p>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/5">
                    {company.ticker}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
