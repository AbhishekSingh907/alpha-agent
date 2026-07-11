'use client';

import { useState } from 'react';
import { MessageSquare, Send, X, Bot, User } from 'lucide-react';
import { AnalysisResult } from '@/lib/types';

interface AIChatProps {
  result: AnalysisResult;
}

export function AIChat({ result }: AIChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string }>>([
    { sender: 'bot', text: `Hi, I am AURA chat companion. Ask me anything about our audit on ${result.company.name}.` }
  ]);

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Append user message
    const newMsgs = [...messages, { sender: 'user' as const, text: textToSend }];
    setMessages(newMsgs);
    setInput('');

    // Generate responsive bot text
    setTimeout(() => {
      let reply = `Checking details for ${result.company.name}...`;
      const query = textToSend.toLowerCase();

      if (query.includes('eli5') || query.includes('simple') || query.includes('explain like')) {
        reply = `Explain like I'm 5: Think of ${result.company.name} as a store that makes super popular gadgets that everyone wants. Since people love their brand, they keep buying new versions and subscribing to their apps, making them a lot of pocket money. We recommend to ${result.recommendation} because they have plenty of cash and loyal customers.`;
      } else if (query.includes('technically') || query.includes('pe ratio') || query.includes('margin')) {
        reply = `Technical breakdown: ${result.company.name} operates with a P/E multiple of ${result.financials.peRatio}x, compared to the sector average. Gross margins sit at ${result.financials.grossMargin}% with an operating leverage profile of ${result.financials.operatingMargin}%. Free cash flow is robust at ${result.financials.freeCashFlow}.`;
      } else if (query.includes('risk') || query.includes('bad')) {
        reply = `Our risk underwriting highlights ${result.risks.length} key areas. Primarily: ${result.risks[0]?.title} (${result.risks[0]?.severity} severity) which is categorized under ${result.risks[0]?.category}.`;
      } else if (query.includes('compet') || query.includes('peer')) {
        reply = `${result.company.name} maintains a competitive edge. Compared to peers like ${result.competitors[0]?.name || 'market rivals'}, its primary moat lies in the high-switching cost ecosystem.`;
      } else {
        reply = `Based on our ${result.confidenceScore}% confidence index, ${result.company.name} remains a solid ${result.recommendation === 'INVEST' ? 'underwriting candidate' : 'hold candidate'}. Their financial trends show positive returns.`;
      }

      setMessages(prev => [...prev, { sender: 'bot' as const, text: reply }]);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Floating Chat Icon Toggle */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-accent-blue to-accent-purple text-white shadow-lg hover:scale-[1.05] active:scale-[0.95] transition-all"
        >
          <MessageSquare className="h-5 w-5" />
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className="w-[320px] sm:w-[360px] h-[450px] glass-strong rounded-3xl border border-white/10 shadow-[0_16px_48px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-2 duration-200">
          
          {/* Header */}
          <div className="px-4 py-3 border-b border-white/5 bg-white/[0.01] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="h-4 w-4 text-accent-blue animate-pulse" />
              <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                AURA Assistant
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages scroll box */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs">
            {messages.map((msg, idx) => {
              const isBot = msg.sender === 'bot';

              return (
                <div
                  key={idx}
                  className={`flex gap-2.5 max-w-[85%] ${isBot ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
                >
                  <div className={`h-6 w-6 rounded-full shrink-0 flex items-center justify-center ${
                    isBot ? 'bg-accent-blue/15 text-accent-blue' : 'bg-accent-purple/15 text-accent-purple'
                  }`}>
                    {isBot ? <Bot className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}
                  </div>
                  <div className={`p-3 rounded-2xl leading-relaxed ${
                    isBot ? 'bg-white/5 text-slate-300' : 'bg-accent-purple/20 text-white border border-accent-purple/20'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Prompt Suggestion Quick chips */}
          <div className="px-4 py-2 border-t border-white/5 bg-white/[0.005] flex gap-2 overflow-x-auto no-scrollbar">
            <button
              onClick={() => handleSend('Explain like I am 5')}
              className="text-[9px] font-semibold text-slate-400 hover:text-white bg-white/5 border border-white/5 px-2 py-1 rounded-full whitespace-nowrap"
            >
              Explain ELI5
            </button>
            <button
              onClick={() => handleSend('Explain technically')}
              className="text-[9px] font-semibold text-slate-400 hover:text-white bg-white/5 border border-white/5 px-2 py-1 rounded-full whitespace-nowrap"
            >
              Technical details
            </button>
            <button
              onClick={() => handleSend('What are the main risks?')}
              className="text-[9px] font-semibold text-slate-400 hover:text-white bg-white/5 border border-white/5 px-2 py-1 rounded-full whitespace-nowrap"
            >
              Main risks
            </button>
          </div>

          {/* Input control box */}
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSend(input);
            }}
            className="p-3 border-t border-white/5 bg-white/[0.01] flex gap-2 items-center"
          >
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask AURA..."
              className="flex-1 bg-transparent text-white placeholder:text-slate-500 outline-none text-xs"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="p-1.5 rounded-lg bg-accent-blue disabled:opacity-50 text-white"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
}
