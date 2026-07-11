'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GitCompare, HelpCircle, Check, ArrowRight } from 'lucide-react';

const compareOptions = [
  { name: 'Apple Inc.', ticker: 'AAPL', logo: '🍎', pe: 33.2, pb: 48.5, gross: 46.2, net: 25.8, roe: 154.3, debt: 1.45, rec: 'INVEST' },
  { name: 'Samsung Electronics', ticker: 'SSNLF', logo: '🔷', pe: 15.4, pb: 1.1, gross: 32.5, net: 8.5, roe: 9.8, debt: 0.25, rec: 'PASS' },
  { name: 'Microsoft Corp.', ticker: 'MSFT', logo: 'Ⓜ️', pe: 36.2, pb: 12.5, gross: 69.8, net: 35.6, roe: 38.5, debt: 1.1, rec: 'INVEST' },
  { name: 'Google Alphabet', ticker: 'GOOGL', logo: '🔍', pe: 26.5, pb: 6.8, gross: 56.4, net: 24.1, roe: 28.2, debt: 0.4, rec: 'INVEST' },
];

export default function ComparePage() {
  const [leftComp, setLeftComp] = useState(compareOptions[0]);
  const [rightComp, setRightComp] = useState(compareOptions[2]);

  return (
    <div className="p-6 sm:p-10 space-y-8 select-none max-w-5xl mx-auto">
      <div>
        <span className="text-xs uppercase font-mono font-bold tracking-wider text-accent-blue">
          METRIC COMPARATOR
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-white mt-1">Audit Compare Matrix</h1>
        <p className="text-sm text-slate-400 mt-2">
          Compare key valuation multiples and margins of different audited corporations side-by-side.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left selector */}
        <div className="glass rounded-3xl p-6 space-y-4">
          <label className="text-xs font-mono font-bold text-slate-400 uppercase">Select Target A</label>
          <select
            className="w-full bg-[#030014]/80 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-accent-blue"
            value={leftComp.ticker}
            onChange={(e) => setLeftComp(compareOptions.find(o => o.ticker === e.target.value) || compareOptions[0])}
          >
            {compareOptions.map(o => (
              <option key={o.ticker} value={o.ticker}>{o.logo} {o.name} ({o.ticker})</option>
            ))}
          </select>
        </div>

        {/* Right selector */}
        <div className="glass rounded-3xl p-6 space-y-4">
          <label className="text-xs font-mono font-bold text-slate-400 uppercase">Select Target B</label>
          <select
            className="w-full bg-[#030014]/80 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-accent-blue"
            value={rightComp.ticker}
            onChange={(e) => setRightComp(compareOptions.find(o => o.ticker === e.target.value) || compareOptions[2])}
          >
            {compareOptions.map(o => (
              <option key={o.ticker} value={o.ticker}>{o.logo} {o.name} ({o.ticker})</option>
            ))}
          </select>
        </div>
      </div>

      <div className="glass rounded-3xl overflow-hidden border border-white/5 bg-[#07051a]/30">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/5 bg-white/[0.01]">
              <th className="p-4 font-mono text-xs uppercase text-slate-500">Metric</th>
              <th className="p-4 font-bold text-white text-base">{leftComp.logo} {leftComp.ticker}</th>
              <th className="p-4 font-bold text-white text-base">{rightComp.logo} {rightComp.ticker}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-slate-300">
            <tr>
              <td className="p-4 font-semibold text-slate-400">P/E Ratio</td>
              <td className={`p-4 font-mono font-bold ${leftComp.pe < rightComp.pe ? 'text-accent-emerald' : 'text-slate-300'}`}>{leftComp.pe}x</td>
              <td className={`p-4 font-mono font-bold ${rightComp.pe < leftComp.pe ? 'text-accent-emerald' : 'text-slate-300'}`}>{rightComp.pe}x</td>
            </tr>
            <tr>
              <td className="p-4 font-semibold text-slate-400">P/B Ratio</td>
              <td className={`p-4 font-mono font-bold ${leftComp.pb < rightComp.pb ? 'text-accent-emerald' : 'text-slate-300'}`}>{leftComp.pb}x</td>
              <td className={`p-4 font-mono font-bold ${rightComp.pb < leftComp.pb ? 'text-accent-emerald' : 'text-slate-300'}`}>{rightComp.pb}x</td>
            </tr>
            <tr>
              <td className="p-4 font-semibold text-slate-400">Gross Margin</td>
              <td className={`p-4 font-mono font-bold ${leftComp.gross > rightComp.gross ? 'text-accent-emerald' : 'text-slate-300'}`}>{leftComp.gross}%</td>
              <td className={`p-4 font-mono font-bold ${rightComp.gross > leftComp.gross ? 'text-accent-emerald' : 'text-slate-300'}`}>{rightComp.gross}%</td>
            </tr>
            <tr>
              <td className="p-4 font-semibold text-slate-400">Net Margin</td>
              <td className={`p-4 font-mono font-bold ${leftComp.net > rightComp.net ? 'text-accent-emerald' : 'text-slate-300'}`}>{leftComp.net}%</td>
              <td className={`p-4 font-mono font-bold ${rightComp.net > leftComp.net ? 'text-accent-emerald' : 'text-slate-300'}`}>{rightComp.net}%</td>
            </tr>
            <tr>
              <td className="p-4 font-semibold text-slate-400">Return on Equity</td>
              <td className={`p-4 font-mono font-bold ${leftComp.roe > rightComp.roe ? 'text-accent-emerald' : 'text-slate-300'}`}>{leftComp.roe}%</td>
              <td className={`p-4 font-mono font-bold ${rightComp.roe > leftComp.roe ? 'text-accent-emerald' : 'text-slate-300'}`}>{rightComp.roe}%</td>
            </tr>
            <tr>
              <td className="p-4 font-semibold text-slate-400">Debt to Equity</td>
              <td className={`p-4 font-mono font-bold ${leftComp.debt < rightComp.debt ? 'text-accent-emerald' : 'text-slate-300'}`}>{leftComp.debt}</td>
              <td className={`p-4 font-mono font-bold ${rightComp.debt < leftComp.debt ? 'text-accent-emerald' : 'text-slate-300'}`}>{rightComp.debt}</td>
            </tr>
            <tr className="bg-white/[0.01]">
              <td className="p-4 font-semibold text-slate-400">APEX Recommendation</td>
              <td className="p-4">
                <span className={`inline-flex items-center gap-1 text-xs font-mono font-bold px-2 py-0.5 rounded ${
                  leftComp.rec === 'INVEST' ? 'bg-accent-emerald/10 text-accent-emerald' : 'bg-accent-rose/10 text-accent-rose'
                }`}>{leftComp.rec}</span>
              </td>
              <td className="p-4">
                <span className={`inline-flex items-center gap-1 text-xs font-mono font-bold px-2 py-0.5 rounded ${
                  rightComp.rec === 'INVEST' ? 'bg-accent-emerald/10 text-accent-emerald' : 'bg-accent-rose/10 text-accent-rose'
                }`}>{rightComp.rec}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
