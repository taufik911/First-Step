import React, { useState } from 'react';
import {
  Check,
  Clock,
  Columns3,
  LayoutList,
  Search,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import PriorityBadge from '../components/PriorityBadge';
import StatusBadge from '../components/StatusBadge';

export default function Tasks({
  tasks,
  projects,
  cycleTaskStatus,
  setTaskStatus,
  deleteTask,
}) {
  const [taskViewMode, setTaskViewMode] = useState('list');
  const [taskFilter, setTaskFilter] = useState('Semua');
  const [priorityFilter, setPriorityFilter] = useState('Semua');
  const [taskSearch, setTaskSearch] = useState('');

  const filteredTasks = tasks.filter((t) => {
    const matchStatus =
      taskFilter === 'Semua' ||
      (taskFilter === 'Aktif' && t.status !== 'Selesai') ||
      (taskFilter === 'Selesai' && t.status === 'Selesai');
    const matchPriority = priorityFilter === 'Semua' || t.priority === priorityFilter;
    const matchSearch = t.title.toLowerCase().includes(taskSearch.trim().toLowerCase());
    return matchStatus && matchPriority && matchSearch;
  });

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={taskSearch}
            onChange={(e) => setTaskSearch(e.target.value)}
            placeholder="Cari tugas..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {['Semua', 'Aktif', 'Selesai'].map((st) => (
            <button
              key={st}
              onClick={() => setTaskFilter(st)}
              className={`px-3 py-2 rounded-xl text-xs font-medium border ${
                taskFilter === st
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                  : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}
            >
              {st}
            </button>
          ))}
          <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="bg-transparent text-xs text-slate-300 focus:outline-none"
            >
              <option value="Semua">Semua Prioritas</option>
              <option value="Tinggi">Tinggi</option>
              <option value="Sedang">Sedang</option>
              <option value="Rendah">Rendah</option>
            </select>
          </div>
          <div className="flex rounded-xl bg-slate-950 border border-slate-800 p-0.5">
            <button
              onClick={() => setTaskViewMode('list')}
              className={`p-1.5 rounded-lg ${taskViewMode === 'list' ? 'bg-slate-800 text-white' : 'text-slate-500'}`}
              title="Tampilan List"
            >
              <LayoutList className="w-4 h-4" />
            </button>
            <button
              onClick={() => setTaskViewMode('kanban')}
              className={`p-1.5 rounded-lg ${taskViewMode === 'kanban' ? 'bg-slate-800 text-white' : 'text-slate-500'}`}
              title="Tampilan Kanban"
            >
              <Columns3 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {taskViewMode === 'list' ? (
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 divide-y divide-slate-800/80">
          {filteredTasks.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">Tidak ada tugas yang cocok.</div>
          ) : (
            filteredTasks.map((t) => (
              <div key={t.id} className="p-4 flex items-center justify-between gap-3 hover:bg-slate-800/30">
                <button onClick={() => cycleTaskStatus(t.id)} className="flex items-start gap-3 text-left flex-1 min-w-0">
                  <span
                    className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                      t.status === 'Selesai'
                        ? 'bg-emerald-500 border-emerald-500 text-slate-950'
                        : t.status === 'Proses'
                        ? 'bg-cyan-500/30 border-cyan-400'
                        : 'border-slate-600'
                    }`}
                  >
                    {t.status === 'Selesai' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </span>
                  <div className="min-w-0">
                    <div className={`text-sm font-medium ${t.status === 'Selesai' ? 'line-through text-slate-500' : 'text-slate-100'}`}>
                      {t.title}
                    </div>
                    <div className="text-[11px] text-slate-400 flex flex-wrap items-center gap-2 mt-1">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {t.due}
                      </span>
                      <StatusBadge status={t.status} />
                      {t.projectId && (
                        <span className="text-cyan-400">{projects.find((p) => p.id === t.projectId)?.name}</span>
                      )}
                    </div>
                  </div>
                </button>
                <div className="flex items-center gap-2 shrink-0">
                  <PriorityBadge priority={t.priority} />
                  <button onClick={() => deleteTask(t.id)} className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['Belum', 'Proses', 'Selesai'].map((col) => {
            const colTasks = filteredTasks.filter((t) => t.status === col);
            return (
              <div key={col} className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">{col}</span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">{colTasks.length}</span>
                </div>
                <div className="space-y-2.5">
                  {colTasks.map((t) => (
                    <div key={t.id} className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-medium text-slate-100">{t.title}</span>
                        <button onClick={() => deleteTask(t.id)} className="text-slate-600 hover:text-rose-400">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <PriorityBadge priority={t.priority} />
                        <div className="flex gap-1">
                          {['Belum', 'Proses', 'Selesai']
                            .filter((s) => s !== col)
                            .map((nextSt) => (
                              <button
                                key={nextSt}
                                onClick={() => setTaskStatus(t.id, nextSt)}
                                className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
                              >
                                → {nextSt}
                              </button>
                            ))}
                        </div>
                      </div>
                    </div>
                  ))}
                  {colTasks.length === 0 && (
                    <div className="text-xs text-slate-600 text-center py-6">Kosong</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
