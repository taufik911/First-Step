import React, { useEffect, useState } from 'react';
import { Check, Flame, Pause, Play, RotateCcw, Trash2 } from 'lucide-react';
import { formatTimer } from '../utils/formatters';

export default function Habits({
  habits,
  toggleHabit,
  addHabit,
  deleteHabit,
  mood,
  setMood,
  journal,
  setJournal,
  showToast,
}) {
  const [newHabitName, setNewHabitName] = useState('');

  // Pomodoro timer
  const [timerMode, setTimerMode] = useState('focus'); // focus (25m) | break (5m)
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          showToast(timerMode === 'focus' ? 'Sesi fokus selesai! Saatnya istirahat.' : 'Istirahat selesai!');
          return timerMode === 'focus' ? 5 * 60 : 25 * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, timerMode, showToast]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;
    addHabit(newHabitName);
    setNewHabitName('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <div className="lg:col-span-2 space-y-4">
        <form onSubmit={handleSubmit} className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 flex gap-2.5">
          <input
            type="text"
            value={newHabitName}
            onChange={(e) => setNewHabitName(e.target.value)}
            placeholder="Tambah habit harian baru..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
          />
          <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold">
            Tambah
          </button>
        </form>

        <div className="space-y-3">
          {habits.map((h) => (
            <div
              key={h.id}
              className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <button onClick={() => toggleHabit(h.id)} className="flex items-center gap-3 text-left flex-1 min-w-0">
                <span
                  className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 ${
                    h.doneToday ? 'bg-emerald-500 border-emerald-500 text-slate-950' : 'border-slate-600'
                  }`}
                >
                  {h.doneToday && <Check className="w-4 h-4 stroke-[3]" />}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-white truncate">{h.name}</div>
                  <div className="text-xs text-amber-400 flex items-center gap-1 mt-0.5">
                    <Flame className="w-3.5 h-3.5" /> {h.streak} hari berturut-turut
                  </div>
                </div>
              </button>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1" title="7 hari terakhir">
                  {h.history.map((ok, i) => (
                    <span key={i} className={`w-4 h-4 rounded-sm ${ok ? 'bg-emerald-500/80' : 'bg-slate-800'}`} />
                  ))}
                </div>
                <button onClick={() => deleteHabit(h.id)} className="p-1.5 text-slate-500 hover:text-rose-400">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {/* Focus Pomodoro Timer */}
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-4 text-center">
          <div className="flex justify-center gap-2">
            <button
              onClick={() => {
                setTimerMode('focus');
                setTimerRunning(false);
                setSecondsLeft(25 * 60);
              }}
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                timerMode === 'focus' ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30' : 'text-slate-400'
              }`}
            >
              Fokus 25m
            </button>
            <button
              onClick={() => {
                setTimerMode('break');
                setTimerRunning(false);
                setSecondsLeft(5 * 60);
              }}
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                timerMode === 'break' ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30' : 'text-slate-400'
              }`}
            >
              Istirahat 5m
            </button>
          </div>
          <div className="text-4xl font-bold tracking-wider text-white font-mono">
            {formatTimer(secondsLeft)}
          </div>
          <div className="flex justify-center gap-2">
            <button
              onClick={() => setTimerRunning((r) => !r)}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-semibold flex items-center gap-1.5"
            >
              {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {timerRunning ? 'Pause' : 'Mulai'}
            </button>
            <button
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(timerMode === 'focus' ? 25 * 60 : 5 * 60);
              }}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mood & Journal */}
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-3">
          <h2 className="text-sm font-semibold text-white">Mood & Jurnal Harian</h2>
          <div className="flex flex-wrap gap-2">
            {['Fokus', 'Semangat', 'Biasa', 'Lelah'].map((m) => (
              <button
                key={m}
                onClick={() => setMood(m)}
                className={`px-3 py-1 rounded-xl text-xs border ${
                  mood === m
                    ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <textarea
            rows={4}
            value={journal}
            onChange={(e) => setJournal(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 resize-none"
          />
        </div>
      </div>
    </div>
  );
}
