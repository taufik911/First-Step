import React, { useState } from 'react';
import { ArrowUpRight, Trash2, Wand2 } from 'lucide-react';

export default function Goals({
  goals,
  addGoal,
  updateGoalProgress,
  deleteGoal,
  askAiAbout,
}) {
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalArea, setNewGoalArea] = useState('Belajar');
  const [newGoalHorizon, setNewGoalHorizon] = useState('Q2 2027');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;
    addGoal(newGoalTitle, newGoalArea, newGoalHorizon);
    setNewGoalTitle('');
  };

  return (
    <div className="space-y-5">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 flex flex-col sm:flex-row gap-3"
      >
        <input
          type="text"
          value={newGoalTitle}
          onChange={(e) => setNewGoalTitle(e.target.value)}
          placeholder="Tambah target masa depan..."
          className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
        />
        <select
          value={newGoalArea}
          onChange={(e) => setNewGoalArea(e.target.value)}
          className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300"
        >
          <option value="Karier">Karier</option>
          <option value="Belajar">Belajar</option>
          <option value="Finansial">Finansial</option>
          <option value="Kesehatan">Kesehatan</option>
        </select>
        <input
          type="text"
          value={newGoalHorizon}
          onChange={(e) => setNewGoalHorizon(e.target.value)}
          className="w-full sm:w-28 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
        />
        <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold">
          Simpan
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {goals.map((g) => (
          <div key={g.id} className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-cyan-300">{g.area}</span>
                  <span className="text-[11px] text-slate-400">{g.horizon}</span>
                </div>
                <h3 className="text-sm font-semibold text-white mt-2">{g.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{g.note}</p>
              </div>
              <button onClick={() => deleteGoal(g.id)} className="text-slate-500 hover:text-rose-400">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Progres</span>
                <span className="font-semibold text-emerald-400">{g.progress}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={g.progress}
                onChange={(e) => updateGoalProgress(g.id, e.target.value)}
                className="w-full accent-emerald-400"
              />
            </div>
            <button
              onClick={() => askAiAbout(`Langkah-langkah membuat ${g.title}`, true)}
              className="text-xs text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1"
            >
              <Wand2 className="w-3.5 h-3.5" /> Pecah target ini dengan AI <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
