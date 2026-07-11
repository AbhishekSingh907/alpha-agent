'use client';

import { AnalysisResult } from '@/lib/types';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface FinancialHealthProps {
  result: AnalysisResult;
}

export function FinancialHealth({ result }: FinancialHealthProps) {
  const f = result.financials;

  const ratios = [
    { label: 'P/E Ratio', value: f.peRatio, avg: 28.5, desc: 'Price to earnings multiple' },
    { label: 'P/B Ratio', value: f.pbRatio, avg: 8.2, desc: 'Price to book valuation' },
    { label: 'P/S Ratio', value: f.psRatio, avg: 6.4, desc: 'Price to sales index' },
    { label: 'Gross Margin', value: `${f.grossMargin}%`, avg: '38%', desc: 'Product profitability scale' },
    { label: 'Operating Margin', value: `${f.operatingMargin}%`, avg: '18%', desc: 'Operating leverage scale' },
    { label: 'Debt to Equity', value: f.debtToEquity, avg: 0.95, desc: 'Leverage balance index' },
    { label: 'Current Ratio', value: f.currentRatio, avg: 1.25, desc: 'Liquidity index' },
    { label: 'Return on Equity (ROE)', value: `${f.roe}%`, avg: '15%', desc: 'Shareholder return rate' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Revenue Trend */}
        <div className="glass rounded-3xl p-6 flex flex-col justify-between min-h-[350px]">
          <div>
            <span className="text-xs uppercase font-mono font-bold text-slate-400">
              REVENUE HISTORY (LTM)
            </span>
            <h3 className="text-xl font-bold text-white mt-1">Revenue Expansion Trend</h3>
          </div>
          
          <div className="h-60 w-full mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={f.revenue} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="year" stroke="#64748B" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(7, 5, 26, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    color: '#FFF',
                  }}
                  labelStyle={{ color: '#94A3B8', fontSize: '11px', fontFamily: 'monospace' }}
                />
                <Area type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Net Income Trend */}
        <div className="glass rounded-3xl p-6 flex flex-col justify-between min-h-[350px]">
          <div>
            <span className="text-xs uppercase font-mono font-bold text-slate-400">
              NET INCOME PROFILE
            </span>
            <h3 className="text-xl font-bold text-white mt-1">Net Earnings Yield</h3>
          </div>

          <div className="h-60 w-full mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={f.netIncome} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="year" stroke="#64748B" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(7, 5, 26, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    color: '#FFF',
                  }}
                  labelStyle={{ color: '#94A3B8', fontSize: '11px', fontFamily: 'monospace' }}
                />
                <Line type="monotone" dataKey="value" stroke="#8B5CF6" strokeWidth={2.5} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Ratios Metrics Grid */}
      <div>
        <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider text-slate-400 font-mono text-xs">
          Financial ratios comparison
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ratios.map((ratio, idx) => {
            const isGrowthOrMargin = String(ratio.value).includes('%');
            const numericVal = parseFloat(String(ratio.value));
            const numericAvg = parseFloat(String(ratio.avg));
            
            // Check performance comparison
            const isFavorable = numericVal >= numericAvg;

            return (
              <div key={idx} className="glass rounded-2xl p-5 space-y-3">
                <span className="text-xs font-semibold text-slate-400">{ratio.label}</span>
                <div className="flex items-baseline justify-between">
                  <p className="text-2xl font-black text-white">{ratio.value}</p>
                  
                  {/* Performance Indicators */}
                  <span className={`inline-flex items-center gap-0.5 text-xs font-mono font-bold px-1.5 py-0.5 rounded ${
                    isFavorable ? 'bg-accent-emerald/10 text-accent-emerald' : 'bg-accent-rose/10 text-accent-rose'
                  }`}>
                    {isFavorable ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                    {ratio.avg} avg
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 leading-tight">{ratio.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
