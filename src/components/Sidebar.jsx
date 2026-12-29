import React from 'react';
import { Sparkles, X } from 'lucide-react';

export default function Sidebar({
  navItems,
  activeTab,
  setActiveTab,
  sidebarOpen,
  setSidebarOpen,
}) {
  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-slate-900/95 border-r border-slate-800/80 flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="px-5 py-5 flex items-center justify-between border-b border-slate-800/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 via-cyan-400 to-violet-500 flex items-center justify-center text-slate-950 font-bold">
              FS
            </div>
            <div>
              <div className="font-semibold text-sm text-white">First Step</div>
              <div className="text-[11px] text-slate-400">Life & Project Copilot</div>
            </div>
          </div>
          <button className="lg:hidden text-slate-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-colors ${
                  active
                    ? item.highlight
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-medium'
                      : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 font-medium'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 border border-transparent'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  {item.label}
                </span>
                {item.highlight && !active && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/25">
                    AI
                  </span>
                )}
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="text-[11px] px-1.5 py-0.5 rounded-md bg-slate-800 text-slate-300">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800/80">
          <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-medium text-cyan-300">
              <Sparkles className="w-3.5 h-3.5" />
              Prototipe AI Lokal
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Semua aksi tersimpan di browser. Nanti siap disambung ke API backend + LLM + Bruno.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
