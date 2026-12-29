import React from 'react';
import { Check, ChevronRight, Sparkles } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import PriorityBadge from '../components/PriorityBadge';
import { WEEKLY_DATA } from '../data/initialData';
import { formatRupiah } from '../utils/formatters';

export default function Dashboard({
  tasks,
  habits,
  projects,
  completedTasksCount,
  openTasksCount,
  habitsDoneCount,
  maxStreak,
  avgGoalProgress,
  totalExpense,
  balance,
  toggleHabit,
  toggleTaskDone,
  setActiveTab,
  askAiAbout,
}) {
  return (
    <>
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/60 border border-slate-800 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300">
            <Sparkles className="w-3.5 h-3.5" />
            AI Daily Briefing
          </div>
          <p className="text-sm text-slate-200 leading-relaxed max-w-2xl">
            Ada <strong className="text-white">{openTasksCount} tugas terbuka</strong>,{' '}
            <strong className="text-white">{habits.length - habitsDoneCount} habit</strong> belum dicentang, dan{' '}
            <strong className="text-white">{projects.length} project</strong> terdaftar. Mau langsung susun langkah{' '}
            <span className="text-emerald-300">Website Portofolio</span>?
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            onClick={() => askAiAbout('Langkah-langkah membuat website portofolio', true)}
            className="px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-semibold transition-colors"
          >
            Tanya Langkah Portofolio
          </button>
          <button
            onClick={() => askAiAbout('Evaluasi progres saya', false)}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-white transition-colors"
          >
            Evaluasi Hari Ini
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4">
          <div className="text-xs text-slate-400">Tugas Selesai</div>
          <div className="text-2xl font-bold text-white mt-1.5">
            {completedTasksCount}
            <span className="text-sm font-normal text-slate-500">/{tasks.length}</span>
          </div>
          <div className="text-[11px] text-emerald-400 mt-1">{openTasksCount} aktif</div>
        </div>
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4">
          <div className="text-xs text-slate-400">Habit Hari Ini</div>
          <div className="text-2xl font-bold text-white mt-1.5">
            {habitsDoneCount}
            <span className="text-sm font-normal text-slate-500">/{habits.length}</span>
          </div>
          <div className="text-[11px] text-amber-400 mt-1">Streak terbaik {maxStreak} hari</div>
        </div>
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4">
          <div className="text-xs text-slate-400">Rata-rata Goal</div>
          <div className="text-2xl font-bold text-white mt-1.5">{avgGoalProgress}%</div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${avgGoalProgress}%` }} />
          </div>
        </div>
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4">
          <div className="text-xs text-slate-400">Saldo Tercatat</div>
          <div className="text-xl sm:text-2xl font-bold text-white mt-1.5 truncate">{formatRupiah(balance)}</div>
          <div className="text-[11px] text-cyan-400 mt-1">Keluar: {formatRupiah(totalExpense)}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 rounded-2xl bg-slate-900/90 border border-slate-800 p-5">
          <h2 className="text-sm font-semibold text-white">Tren Aktivitas Mingguan</h2>
          <p className="text-xs text-slate-400 mb-4">Tugas selesai dibandingkan habit harian</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={WEEKLY_DATA} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="day" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: '1px solid #334155',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#f8fafc',
                  }}
                />
                <Bar dataKey="selesai" name="Tugas" fill="#34d399" radius={[6, 6, 0, 0]} />
                <Bar dataKey="habit" name="Habit" fill="#22d3ee" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-white">Checklist Habit</h2>
            <button onClick={() => setActiveTab('habits')} className="text-xs text-emerald-400 flex items-center gap-0.5">
              Detail <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-2.5 flex-1">
            {habits.map((h) => (
              <button
                key={h.id}
                onClick={() => toggleHabit(h.id)}
                className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-colors ${
                  h.doneToday ? 'bg-emerald-500/10 border-emerald-500/25' : 'bg-slate-950/60 border-slate-800'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 ${
                      h.doneToday ? 'bg-emerald-500 border-emerald-500 text-slate-950' : 'border-slate-600'
                    }`}
                  >
                    {h.doneToday && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </span>
                  <span className={`text-xs truncate ${h.doneToday ? 'line-through text-slate-400' : 'text-slate-200'}`}>
                    {h.name}
                  </span>
                </div>
                <span className="text-[11px] text-amber-400 shrink-0 ml-2">{h.streak}h</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-white">Fokus Tugas Berikutnya</h2>
          <button onClick={() => setActiveTab('tasks')} className="text-xs text-emerald-400 flex items-center gap-0.5">
            Lihat Semua <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="divide-y divide-slate-800/80">
          {tasks.slice(0, 5).map((t) => (
            <div key={t.id} className="py-3 flex items-center justify-between gap-3">
              <button onClick={() => toggleTaskDone(t.id)} className="flex items-center gap-3 min-w-0 text-left flex-1">
                <span
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                    t.status === 'Selesai' ? 'bg-emerald-500 border-emerald-500 text-slate-950' : 'border-slate-600'
                  }`}
                >
                  {t.status === 'Selesai' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </span>
                <div className="min-w-0">
                  <div className={`text-sm truncate ${t.status === 'Selesai' ? 'line-through text-slate-500' : 'text-slate-100'}`}>
                    {t.title}
                  </div>
                  <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                    <span>{t.due}</span>
                    {t.projectId && (
                      <span className="text-cyan-400">{projects.find((p) => p.id === t.projectId)?.name}</span>
                    )}
                  </div>
                </div>
              </button>
              <PriorityBadge priority={t.priority} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
