import React from 'react';

export default function PriorityBadge({ priority }) {
  const styles = {
    Tinggi: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    Sedang: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    Rendah: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  };
  return (
    <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${styles[priority] || styles.Sedang}`}>
      {priority}
    </span>
  );
}
