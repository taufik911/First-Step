import React from 'react';

export default function StatusBadge({ status }) {
  const styles = {
    Belum: 'bg-slate-800 text-slate-300 border-slate-700',
    Proses: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    Selesai: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  };
  return (
    <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${styles[status] || styles.Belum}`}>
      {status}
    </span>
  );
}
