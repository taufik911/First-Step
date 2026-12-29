import React from 'react';
import { Bot, X } from 'lucide-react';
import ChatArea from './ChatArea';

export default function AiDrawer({
  open,
  onClose,
  onExpandFull,
  chatProps,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative w-full max-w-md bg-slate-900 border-l border-slate-800 h-full flex flex-col shadow-2xl">
        <div className="px-4 py-3.5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-cyan-300" />
            <div>
              <div className="text-sm font-semibold text-white">AI Copilot Cepat</div>
              <div className="text-[10px] text-slate-400">Tersedia di semua halaman</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onExpandFull}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800 text-cyan-300 hover:bg-slate-700"
            >
              Layar Penuh
            </button>
            <button onClick={onClose} className="text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        <ChatArea compact {...chatProps} />
      </div>
    </div>
  );
}
