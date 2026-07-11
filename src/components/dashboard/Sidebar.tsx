'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Clock,
  Bookmark,
  GitCompare,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, shortcut: '⌥1' },
  { name: 'History', path: '/dashboard/history', icon: Clock, shortcut: '⌥2' },
  { name: 'Bookmarks', path: '/dashboard/bookmarks', icon: Bookmark, shortcut: '⌥3' },
  { name: 'Compare', path: '/dashboard/compare', icon: GitCompare, shortcut: '⌥4' },
  { name: 'Settings', path: '/dashboard/settings', icon: Settings, shortcut: '⌥5' },
];

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <motion.aside
      animate={{ width: isCollapsed ? 76 : 240 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="relative flex flex-col h-full bg-[#07051a]/60 border-r border-white/5 backdrop-blur-xl shrink-0"
    >
      {/* Header */}
      <div className="flex h-20 items-center justify-between px-4 border-b border-white/5">
        <Link href="/" className="flex items-center gap-2 overflow-hidden">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-accent-blue to-accent-purple shadow-md">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-lg font-bold tracking-tight text-white"
            >
              APEX AI
            </motion.span>
          )}
        </Link>
        {!isCollapsed && (
          <button
            onClick={() => setIsCollapsed(true)}
            className="p-1 rounded-lg border border-white/5 bg-white/[0.02] hover:bg-white/5 text-slate-400 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Collapse button for minimized state */}
      {isCollapsed && (
        <div className="flex justify-center py-4 border-b border-white/5">
          <button
            onClick={() => setIsCollapsed(false)}
            className="p-1 rounded-lg border border-white/5 bg-white/[0.02] hover:bg-white/5 text-slate-400 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Nav list */}
      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          const isActive = pathname === item.path;

          return (
            <Link
              key={idx}
              href={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group relative ${
                isActive
                  ? 'bg-gradient-to-r from-accent-blue/15 to-accent-purple/5 border border-accent-blue/20 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-white/[0.02] border border-transparent'
              }`}
            >
              <Icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-accent-blue' : 'group-hover:text-white'}`} />
              
              {!isCollapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex-1 overflow-hidden whitespace-nowrap"
                >
                  {item.name}
                </motion.span>
              )}

              {/* Keyboard shortcut */}
              {!isCollapsed && (
                <span className="text-[10px] text-slate-500 font-mono tracking-wider ml-auto bg-white/5 border border-white/5 px-1.5 py-0.5 rounded uppercase hidden group-hover:block">
                  {item.shortcut}
                </span>
              )}

              {/* Tooltip on collapse */}
              {isCollapsed && (
                <div className="absolute left-16 px-2 py-1 rounded bg-black border border-white/10 text-xs font-semibold text-white whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
                  {item.name}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

    </motion.aside>
  );
}
