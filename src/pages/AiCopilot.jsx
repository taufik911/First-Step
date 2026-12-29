import React from 'react';
import { Bot, MessageSquarePlus } from 'lucide-react';
import ChatArea from '../components/ChatArea';

const AI_MODES = ['Project Builder', 'Coach & Review', 'Tanya Bebas'];

export default function AiCopilot({
  aiChats,
  activeChat,
  setActiveChatId,
  aiMode,
  setAiMode,
  createNewChat,
  chatProps,
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 h-[calc(100vh-140px)] min-h-[540px]">
      {/* Left Thread List */}
      <div className="hidden lg:flex flex-col rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-3">
        <button
          onClick={createNewChat}
          className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/25 text-xs font-medium"
        >
          <MessageSquarePlus className="w-4 h-4" /> Obrolan Baru
        </button>
        <div className="space-y-1.5 overflow-y-auto flex-1">
          {aiChats.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveChatId(c.id)}
              className={`w-full text-left p-2.5 rounded-xl text-xs transition-colors border ${
                c.id === activeChat?.id
                  ? 'bg-slate-800 border-slate-700 text-white font-medium'
                  : 'bg-transparent border-transparent text-slate-400 hover:bg-slate-800/50'
              }`}
            >
              <div className="truncate">{c.title}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">{c.messages.length} pesan</div>
            </button>
          ))}
        </div>
        <div className="border-t border-slate-800 pt-3 space-y-1.5">
          <div className="text-[11px] text-slate-400">Mode Asisten</div>
          {AI_MODES.map((m) => (
            <button
              key={m}
              onClick={() => setAiMode(m)}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] ${
                aiMode === m ? 'bg-emerald-500/15 text-emerald-300 font-medium' : 'text-slate-400 hover:text-white'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Panel */}
      <div className="lg:col-span-3 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col overflow-hidden min-h-0">
        <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-300">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">{activeChat?.title || 'AI Copilot'}</div>
              <div className="text-[11px] text-slate-400">Mode: {aiMode} • Bisa buat Project & Tugas 1-klik</div>
            </div>
          </div>
          <button
            onClick={createNewChat}
            className="lg:hidden px-2.5 py-1.5 rounded-lg bg-slate-800 text-xs text-cyan-300"
          >
            + Baru
          </button>
        </div>
        <ChatArea compact={false} {...chatProps} />
      </div>
    </div>
  );
}
