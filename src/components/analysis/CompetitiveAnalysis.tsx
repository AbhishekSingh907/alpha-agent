'use client';

import { AnalysisResult } from '@/lib/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface CompetitiveAnalysisProps {
  result: AnalysisResult;
}

export function CompetitiveAnalysis({ result }: CompetitiveAnalysisProps) {
  // Combine analyzed company + competitors for comparative charting
  const chartData = [
    {
      name: result.company.name,
      peRatio: result.financials.peRatio,
      growth: result.financials.revenueGrowth,
    },
    ...result.competitors.map(c => ({
      name: c.name,
      peRatio: c.peRatio,
      growth: c.revenueGrowth,
    })),
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      <div>
        <span className="text-xs uppercase font-mono font-bold text-slate-400">
          COMPETITIVE MAP
        </span>
        <h3 className="text-2xl font-bold text-white mt-1">Peer Matrix Comparison</h3>
        <p className="text-sm text-slate-400 mt-2">
          Comparing valuation multiples and financial velocity indices against main peers.
        </p>
      </div>

      {/* Comparison Table */}
      <div className="glass rounded-3xl overflow-hidden border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.01] text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="px-6 py-4">Company</th>
                <th className="px-6 py-4">Market Cap</th>
                <th className="px-6 py-4">P/E Ratio</th>
                <th className="px-6 py-4">Revenue Growth</th>
                <th className="px-6 py-4">Core Moat Advantage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {/* Target Company row */}
              <tr className="bg-accent-blue/5 text-white font-medium">
                <td className="px-6 py-4 flex items-center gap-2">
                  <span className="text-lg">{result.company.logo}</span>
                  <span>{result.company.name} (This Audit)</span>
                </td>
                <td className="px-6 py-4">{result.company.marketCap}</td>
                <td className="px-6 py-4 font-mono font-bold">{result.financials.peRatio}x</td>
                <td className="px-6 py-4 font-mono text-accent-emerald">
                  +{result.financials.revenueGrowth}%
                </td>
                <td className="px-6 py-4 text-xs text-slate-300">
                  Global premium ecosystem integration
                </td>
              </tr>
              {/* Competitors rows */}
              {result.competitors.map((peer, idx) => (
                <tr key={idx} className="hover:bg-white/[0.02] text-slate-300">
                  <td className="px-6 py-4 font-semibold text-white">{peer.name}</td>
                  <td className="px-6 py-4">{peer.marketCap}</td>
                  <td className="px-6 py-4 font-mono">{peer.peRatio}x</td>
                  <td className="px-6 py-4 font-mono">
                    {peer.revenueGrowth > 0 ? `+${peer.revenueGrowth}%` : `${peer.revenueGrowth}%`}
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-400">{peer.advantage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Peer Multiples Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        
        {/* P/E Ratio compare */}
        <div className="glass rounded-3xl p-6">
          <span className="text-xs uppercase font-mono font-bold text-slate-400">Valuation Multiples</span>
          <h4 className="text-lg font-bold text-white mt-1 mb-6">P/E Ratio Comparison</h4>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(7, 5, 26, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    color: '#FFF',
                  }}
                />
                <Bar dataKey="peRatio" fill="#8B5CF6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Growth Compare */}
        <div className="glass rounded-3xl p-6">
          <span className="text-xs uppercase font-mono font-bold text-slate-400">Financial Speed</span>
          <h4 className="text-lg font-bold text-white mt-1 mb-6">Revenue Growth (%) Comparison</h4>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(7, 5, 26, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    color: '#FFF',
                  }}
                />
                <Bar dataKey="growth" fill="#06B6D4" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
}
