import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function QuickCaptureModal({
  open,
  onClose,
  projects,
  onAddTask,
  onAddHabit,
  onSaveVault,
}) {
  const [captureType, setCaptureType] = useState('task');
  const [captureTitle, setCaptureTitle] = useState('');
  const [capturePriority, setCapturePriority] = useState('Sedang');
  const [captureDue, setCaptureDue] = useState('2026-12-30');
  const [captureProjectId, setCaptureProjectId] = useState('');
  const [captureNote, setCaptureNote] = useState('');

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const clean = captureTitle.trim();
    if (!clean) return;

    if (captureType === 'task') {
      onAddTask({
        title: clean,
        priority: capturePriority,
        due: captureDue || '2026-12-30',
        projectId: captureProjectId || null,
      });
    } else if (captureType === 'habit') {
      onAddHabit(clean);
    } else {
      onSaveVault(clean, captureNote || 'Catatan cepat dari Quick Capture.', 'Umum');
    }

    setCaptureTitle('');
    setCaptureNote('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">Catat Cepat</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'task', label: 'Tugas' },
            { id: 'habit', label: 'Habit' },
            { id: 'vault', label: 'Catatan' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setCaptureType(opt.id)}
              className={`py-2 rounded-xl text-xs font-medium border ${
                captureType === opt.id
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                  : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs text-slate-400 block mb-1">Judul</label>
            <input
              type="text"
              required
              value={captureTitle}
              onChange={(e) => setCaptureTitle(e.target.value)}
              placeholder="Tulis di sini..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          {captureType === 'task' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Prioritas</label>
                  <select
                    value={capturePriority}
                    onChange={(e) => setCapturePriority(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="Tinggi">Tinggi</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Rendah">Rendah</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Deadline</label>
                  <input
                    type="date"
                    value={captureDue}
                    onChange={(e) => setCaptureDue(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Project (Opsional)</label>
                <select
                  value={captureProjectId}
                  onChange={(e) => setCaptureProjectId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                >
                  <option value="">Tanpa Project</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
            </>
          )}

          {captureType === 'vault' && (
            <div>
              <label className="text-xs text-slate-400 block mb-1">Isi / URL</label>
              <textarea
                rows={3}
                value={captureNote}
                onChange={(e) => setCaptureNote(e.target.value)}
                placeholder="Isi catatan atau link..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white resize-none"
              />
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-xs text-slate-400">
              Batal
            </button>
            <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold">
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
