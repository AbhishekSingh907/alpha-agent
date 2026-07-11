'use client';

import { Sidebar } from '@/components/dashboard/Sidebar';
import { CursorGlow } from '@/components/shared/CursorGlow';
import { CommandPalette } from '@/components/shared/CommandPalette';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-[#030014] overflow-hidden">
      <CursorGlow />
      <CommandPalette />
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
