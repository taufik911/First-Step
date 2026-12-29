export function formatRupiah(num) {
  return 'Rp' + Number(num || 0).toLocaleString('id-ID');
}

export function formatTimer(secs) {
  const m = Math.floor(secs / 60).toString().padStart(2, '0');
  const s = (secs % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}
