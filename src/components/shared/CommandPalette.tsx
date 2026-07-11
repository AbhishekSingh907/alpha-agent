'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Terminal, FileText, ArrowRight, CornerDownLeft } from 'lucide-react';
import { useKeyboardShortcuts } from '@/hooks/use-keyboard-shortcuts';

interface CommandPaletteProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const commandList = [
  { category: 'Console', name: 'Go to Research Console', desc: 'Open main workspace terminal', path: '/dashboard', icon: Terminal },
  { category: 'Reports', name: 'Audit Apple Inc. (AAPL)', desc: 'Run analysis on Apple Inc.', path: '/analysis/apple', icon: FileText },
  { category: 'Reports', name: 'Audit Microsoft Corp. (MSFT)', desc: 'Run analysis on Microsoft Corp.', path: '/analysis/microsoft', icon: FileText },
];

export function CommandPalette({ isOpen: externalIsOpen, onClose: externalOnClose }: CommandPaletteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  // Synchronize state if controlled externally
  useEffect(() => {
    if (externalIsOpen !== undefined) {
      setIsOpen(externalIsOpen);
    }
  }, [externalIsOpen]);

  const handleOpen = () => {
    setIsOpen(true);
    setSearch('');
    setSelectedIdx(0);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const handleClose = () => {
    setIsOpen(false);
    if (externalOnClose) externalOnClose();
  };

  // Keyboard shortcut Cmd+K to toggle open
  useKeyboardShortcuts([
    { keys: ['CmdOrCtrl', 'k'], callback: () => (isOpen ? handleClose() : handleOpen()) },
    { keys: ['Escape'], callback: handleClose },
  ]);

  // Handle keyboard navigation when open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx(prev => (prev + 1) % filteredCommands.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIdx]) {
          handleExecute(filteredCommands[selectedIdx].path);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const filteredCommands = commandList.filter(cmd =>
    cmd.name.toLowerCase().includes(search.toLowerCase()) ||
    cmd.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleExecute = (path: string) => {
    router.push(path);
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm p-4 pt-[15vh]">
      {/* Backdrop click closer */}
      <div className="absolute inset-0" onClick={handleClose} />

      <div className="w-full max-w-xl glass-strong rounded-2xl shadow-[0_32px_64px_rgba(0,0,0,0.6)] border-white/10 overflow-hidden relative z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Search bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/5 bg-white/[0.01]">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={e => {
              setSearch(e.target.value);
              setSelectedIdx(0);
            }}
            placeholder="Type a command or search ticker..."
            className="flex-1 bg-transparent text-white font-medium outline-none placeholder:text-slate-500 text-sm"
          />
          <span className="text-[10px] text-slate-500 font-mono border border-white/10 px-1.5 py-0.5 rounded uppercase">
            ESC
          </span>
        </div>

        {/* Command list */}
        <div className="max-h-[300px] overflow-y-auto py-2">
          {filteredCommands.length > 0 ? (
            filteredCommands.map((cmd, idx) => {
              const Icon = cmd.icon;
              const isSelected = idx === selectedIdx;

              return (
                <button
                  key={idx}
                  onClick={() => handleExecute(cmd.path)}
                  onMouseEnter={() => setSelectedIdx(idx)}
                  className={`flex items-center gap-3 w-full px-4 py-3 text-left transition-colors ${
                    isSelected ? 'bg-accent-blue/10 text-white' : 'text-slate-300'
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${isSelected ? 'text-accent-blue' : 'text-slate-500'}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold">{cmd.name}</span>
                      <span className="text-[9px] uppercase font-mono font-bold text-slate-500 bg-white/5 border border-white/5 px-1.5 py-0.2 rounded">
                        {cmd.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">{cmd.desc}</p>
                  </div>
                  {isSelected && (
                    <div className="flex items-center gap-1 text-[10px] text-accent-blue font-mono font-bold shrink-0">
                      <span>RUN</span>
                      <CornerDownLeft className="h-3 w-3" />
                    </div>
                  )}
                </button>
              );
            })
          ) : (
            <div className="px-4 py-8 text-center">
              <p className="text-sm text-slate-500">No matching commands found.</p>
            </div>
          )}
        </div>

        {/* Footer shortcuts helper */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-white/5 bg-white/[0.01] text-[10px] text-slate-500 font-mono">
          <div className="flex gap-4">
            <span className="flex items-center gap-1">
              <ArrowRight className="h-3 w-3 rotate-90" /> Navigate
            </span>
            <span>⏎ Select</span>
          </div>
          <span>⌘K to toggle console</span>
        </div>

      </div>
    </div>
  );
}
