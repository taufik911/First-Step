import React, { useState } from 'react';
import { Trash2, TrendingDown, TrendingUp } from 'lucide-react';
import { formatRupiah } from '../utils/formatters';

export default function Finance({
  finance,
  totalIncome,
  totalExpense,
  balance,
  addFinance,
  deleteFinance,
}) {
  const [finType, setFinType] = useState('keluar');
  const [finTitle, setFinTitle] = useState('');
  const [finAmount, setFinAmount] = useState('');
  const [finCat] = useState('Konsumsi');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!finTitle.trim() || !Number(finAmount) || Number(finAmount) <= 0) return;
    addFinance({ type: finType, title: finTitle, amount: finAmount, category: finCat });
    setFinTitle('');
    setFinAmount('');
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4">
          <div className="text-xs text-slate-400">Total Pemasukan</div>
          <div className="text-xl font-bold text-emerald-400 mt-1 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4" /> {formatRupiah(totalIncome)}
          </div>
        </div>
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4">
          <div className="text-xs text-slate-400">Total Pengeluaran</div>
          <div className="text-xl font-bold text-rose-400 mt-1 flex items-center gap-1.5">
            <TrendingDown className="w-4 h-4" /> {formatRupiah(totalExpense)}
          </div>
        </div>
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4">
          <div className="text-xs text-slate-400">Saldo Bersih</div>
          <div className="text-xl font-bold text-white mt-1">{formatRupiah(balance)}</div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 grid grid-cols-1 sm:grid-cols-5 gap-2.5">
        <select
          value={finType}
          onChange={(e) => setFinType(e.target.value)}
          className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
        >
          <option value="keluar">Pengeluaran</option>
          <option value="masuk">Pemasukan</option>
        </select>
        <input
          type="text"
          value={finTitle}
          onChange={(e) => setFinTitle(e.target.value)}
          placeholder="Keterangan..."
          className="sm:col-span-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
        />
        <input
          type="number"
          value={finAmount}
          onChange={(e) => setFinAmount(e.target.value)}
          placeholder="Nominal (Rp)"
          className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
        />
        <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold">
          Catat
        </button>
      </form>

      <div className="rounded-2xl bg-slate-900/90 border border-slate-800 divide-y divide-slate-800">
        {finance.map((f) => (
          <div key={f.id} className="p-4 flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-medium text-white">{f.title}</div>
              <div className="text-[11px] text-slate-400">{f.category} • {f.date}</div>
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-sm font-semibold ${f.type === 'masuk' ? 'text-emerald-400' : 'text-rose-400'}`}>
                {f.type === 'masuk' ? '+' : '-'}{formatRupiah(f.amount)}
              </span>
              <button onClick={() => deleteFinance(f.id)} className="text-slate-600 hover:text-rose-400">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
