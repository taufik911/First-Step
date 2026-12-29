import React from 'react';
import { Calendar, Menu, Plus, Wand2 } from 'lucide-react';

export default function Header({
  activeNavLabel,
  onOpenSidebar,
  onOpenAiDrawer,
  onOpenCapture,
}) {
  return (
    <header className="sticky top-0 z-20 bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <button
          className="lg:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
          onClick={onOpenSidebar}
        >
          <Menu className="w-4 h-4" />
        </button>
        <div className="min-w-0">
          <h1 className="text-lg font-semibold text-white truncate">{activeNavLabel}</h1>
          <p className="text-xs text-slate-400 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            Selasa, 29 Desember 2026
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onOpenAiDrawer}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/25 transition-colors"
        >
          <Wand2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Tanya AI</span>
        </button>
        <button
          onClick={onOpenCapture}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Catat Cepat</span>
        </button>
      </div>
    </header>
  );
}
