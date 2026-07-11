'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Cpu, ShieldAlert, Database, Wifi } from 'lucide-react';

export default function SettingsPage() {
  const [model, setModel] = useState('groq');
  const [cache, setCache] = useState(true);
  const [realtime, setRealtime] = useState(true);

  return (
    <div className="p-6 sm:p-10 space-y-8 select-none max-w-5xl mx-auto">
      <div>
        <span className="text-xs uppercase font-mono font-bold tracking-wider text-accent-blue">
          SYSTEM PARAMETERS
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-white mt-1">System Settings</h1>
        <p className="text-sm text-slate-400 mt-2">
          Adjust the AI inference configurations, caching limits, and API routes.
        </p>
      </div>

      <div className="glass rounded-3xl p-6 sm:p-8 space-y-8 border border-white/5 bg-[#07051a]/30">
        {/* API connection status */}
        <div className="flex items-center justify-between border-b border-white/5 pb-6">
          <div className="space-y-1">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Wifi className="h-4 w-4 text-accent-blue" />
              API Connection Status
            </h3>
            <p className="text-xs text-slate-500">Current connection status with model providers.</p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-1 rounded bg-accent-emerald/10 text-accent-emerald border border-accent-emerald/20">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-emerald animate-ping" />
            GROQ CONNECTED
          </span>
        </div>

        {/* Inference Model selection */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
          <div className="space-y-1">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Cpu className="h-4 w-4 text-accent-purple" />
              Core AI Inference Model
            </h3>
            <p className="text-xs text-slate-500">Configure the default Large Language Model engine.</p>
          </div>
          <div className="flex bg-[#030014] p-1 rounded-xl border border-white/10 shrink-0">
            <button
              onClick={() => setModel('groq')}
              className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all ${
                model === 'groq' ? 'bg-accent-blue text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Llama 3.3 (Groq)
            </button>
            <button
              onClick={() => setModel('gemini')}
              className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all ${
                model === 'gemini' ? 'bg-accent-blue text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Gemini 2.0 (Google)
            </button>
          </div>
        </div>

        {/* Caching Mode */}
        <div className="flex items-center justify-between border-b border-white/5 pb-6">
          <div className="space-y-1">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Database className="h-4 w-4 text-accent-emerald" />
              In-Memory Caching
            </h3>
            <p className="text-xs text-slate-500">Store reports in memory for sub-second repeat search rendering.</p>
          </div>
          <button
            onClick={() => setCache(!cache)}
            className={`w-11 h-6 rounded-full transition-all relative flex items-center ${
              cache ? 'bg-accent-blue' : 'bg-white/10'
            }`}
          >
            <motion.span
              animate={{ x: cache ? 22 : 4 }}
              className="w-4 h-4 rounded-full bg-white shadow-sm"
            />
          </button>
        </div>

        {/* Real-time metrics */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-accent-rose" />
              Real-time Underwriting
            </h3>
            <p className="text-xs text-slate-500">Use dynamic web contexts instead of mock local variables.</p>
          </div>
          <button
            onClick={() => setRealtime(!realtime)}
            className={`w-11 h-6 rounded-full transition-all relative flex items-center ${
              realtime ? 'bg-accent-blue' : 'bg-white/10'
            }`}
          >
            <motion.span
              animate={{ x: realtime ? 22 : 4 }}
              className="w-4 h-4 rounded-full bg-white shadow-sm"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
