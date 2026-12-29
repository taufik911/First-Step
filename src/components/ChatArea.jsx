import React from 'react';
import { Layers, Save, Send } from 'lucide-react';
import PriorityBadge from './PriorityBadge';
import RichMessage from './RichMessage';

const QUICK_PROMPTS = [
  'Langkah-langkah membuat website portofolio',
  'Jadwal fokus hari ini',
  'Evaluasi progres saya',
  'Belajar React, API & Bruno',
];

export default function ChatArea({
  compact = false,
  activeChat,
  aiInput,
  setAiInput,
  sendAiMessage,
  saveToVault,
  applyBlueprint,
  applySingleTask,
  chatEndRef,
}) {
  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeChat?.messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`${compact ? 'max-w-[94%]' : 'max-w-[85%]'} rounded-2xl px-4 py-3 text-xs ${
                msg.role === 'user'
                  ? 'bg-emerald-500 text-slate-950 font-medium'
                  : 'bg-slate-950 border border-slate-800 text-slate-200'
              }`}
            >
              <RichMessage text={msg.text} />
              {msg.role === 'assistant' && msg.text.length > 60 && (
                <button
                  onClick={() => saveToVault(`Insight AI: ${activeChat.title}`, msg.text.replace(/\*\*/g, ''), 'AI')}
                  className="mt-2.5 inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-cyan-300 transition-colors"
                >
                  <Save className="w-3 h-3" /> Simpan ke Vault
                </button>
              )}
            </div>

            {msg.blueprint && (
              <div
                className={`mt-2 w-full ${
                  compact ? 'max-w-[94%]' : 'max-w-[85%]'
                } rounded-2xl bg-slate-950 border border-cyan-500/35 p-3.5 space-y-2.5`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] text-cyan-300 font-medium flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5" /> Blueprint Siap Dipakai
                    </div>
                    <div className="text-xs font-semibold text-white mt-0.5">{msg.blueprint.projectName}</div>
                  </div>
                  <button
                    onClick={() => applyBlueprint(msg.blueprint)}
                    className="shrink-0 px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-semibold transition-colors"
                  >
                    + Buat Project & {msg.blueprint.tasks.length} Tugas
                  </button>
                </div>
                <div className="space-y-1.5 border-t border-slate-800 pt-2">
                  {msg.blueprint.tasks.map((bt, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="text-slate-300 truncate">
                        {idx + 1}. {bt.title}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <PriorityBadge priority={bt.priority} />
                        <button
                          onClick={() => applySingleTask(bt)}
                          className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-emerald-300"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {msg.suggestions && msg.suggestions.length > 0 && (
              <div className="mt-2 space-y-1.5 w-full max-w-[85%]">
                {msg.suggestions.map((sug, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-950 border border-emerald-500/30 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <PriorityBadge priority={sug.priority} />
                      <span className="text-slate-200 truncate">{sug.title}</span>
                    </div>
                    <button
                      onClick={() => applySingleTask(sug)}
                      className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 font-medium"
                    >
                      + Tambah
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* Quick Prompts */}
      <div className="px-4 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
        {QUICK_PROMPTS.map((qp) => (
          <button
            key={qp}
            onClick={() => sendAiMessage(qp)}
            className="shrink-0 text-[11px] px-2.5 py-1.5 rounded-full bg-slate-950 border border-slate-800 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
          >
            {qp}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendAiMessage();
        }}
        className="p-3 border-t border-slate-800 flex gap-2"
      >
        <input
          type="text"
          value={aiInput}
          onChange={(e) => setAiInput(e.target.value)}
          placeholder="Tanya langkah buat portofolio, evaluasi, atau tambah tugas..."
          className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
        />
        <button
          type="submit"
          className="px-4 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-xs hover:bg-cyan-400 flex items-center gap-1.5"
        >
          <Send className="w-3.5 h-3.5" />
          {!compact && <span>Kirim</span>}
        </button>
      </form>
    </div>
  );
}
