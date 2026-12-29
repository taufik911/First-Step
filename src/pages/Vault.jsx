import React, { useState } from 'react';
import { Bookmark, Search, StickyNote, Trash2 } from 'lucide-react';

export default function Vault({ vault, deleteVaultItem }) {
  const [vaultSearch, setVaultSearch] = useState('');

  const filteredVault = vault.filter(
    (v) =>
      v.title.toLowerCase().includes(vaultSearch.trim().toLowerCase()) ||
      v.content.toLowerCase().includes(vaultSearch.trim().toLowerCase()) ||
      v.tag.toLowerCase().includes(vaultSearch.trim().toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={vaultSearch}
          onChange={(e) => setVaultSearch(e.target.value)}
          placeholder="Cari catatan, bookmark, atau insight AI..."
          className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredVault.map((v) => (
          <div key={v.id} className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 flex flex-col justify-between gap-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                  {v.type === 'Bookmark' ? <Bookmark className="w-3 h-3" /> : <StickyNote className="w-3 h-3" />}
                  {v.type}
                </span>
                <button onClick={() => deleteVaultItem(v.id)} className="text-slate-500 hover:text-rose-400">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <h3 className="text-sm font-semibold text-white">{v.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed whitespace-pre-line break-words">{v.content}</p>
            </div>
            <div className="text-[11px] text-emerald-400">#{v.tag}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
