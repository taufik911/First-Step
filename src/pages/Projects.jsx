import React, { useState } from 'react';
import { Sparkles, Target, Trash2 } from 'lucide-react';

export default function Projects({
  projects,
  goals,
  getProjectStats,
  addProject,
  deleteProject,
  askAiAbout,
}) {
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectGoal, setNewProjectGoal] = useState(goals[0]?.id || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    addProject(newProjectName, newProjectGoal);
    setNewProjectName('');
  };

  return (
    <div className="space-y-5">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 flex flex-col sm:flex-row gap-3"
      >
        <input
          type="text"
          value={newProjectName}
          onChange={(e) => setNewProjectName(e.target.value)}
          placeholder="Nama project baru (misal: App Catatan Kuliah)..."
          className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
        />
        <select
          value={newProjectGoal}
          onChange={(e) => setNewProjectGoal(e.target.value)}
          className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300"
        >
          {goals.map((g) => (
            <option key={g.id} value={g.id}>
              Goal: {g.title}
            </option>
          ))}
        </select>
        <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold">
          Tambah Project
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p) => {
          const st = getProjectStats(p.id);
          const goal = goals.find((g) => g.id === p.goalId);
          return (
            <div key={p.id} className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-white text-sm">{p.name}</h3>
                  <button onClick={() => deleteProject(p.id)} className="text-slate-600 hover:text-rose-400">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{p.description}</p>
                {goal && (
                  <div className="text-[11px] text-emerald-300 flex items-center gap-1 pt-1">
                    <Target className="w-3 h-3" /> {goal.title}
                  </div>
                )}
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-800">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">{st.done}/{st.total} tugas</span>
                    <span className="font-semibold text-white">{st.pct}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"
                      style={{ width: `${st.pct}%` }}
                    />
                  </div>
                </div>
                <button
                  onClick={() => askAiAbout(`Langkah-langkah membuat ${p.name}`, true)}
                  className="w-full py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 text-xs font-medium flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Minta AI Rancang Langkah
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
