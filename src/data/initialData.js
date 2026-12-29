export const STORAGE_KEY = 'first_step_v1_state';

export const INITIAL_GOALS = [
  {
    id: 'g1',
    title: 'Punya Website Portofolio yang Keren',
    area: 'Karier',
    horizon: 'Q1 2027',
    progress: 20,
    note: 'Tampilkan 3 project terbaik, studi kasus singkat, dan kontak aktif.',
  },
  {
    id: 'g2',
    title: 'Kuasai React, REST API & Bruno',
    area: 'Belajar',
    horizon: '2027',
    progress: 40,
    note: 'Bangun web full-stack dan dokumentasikan endpoint di GitHub.',
  },
  {
    id: 'g3',
    title: 'Jaga Pola Hidup & Olahraga Rutin',
    area: 'Kesehatan',
    horizon: '2027',
    progress: 55,
    note: 'Minimal 4x latihan ringan per minggu dan tidur cukup.',
  },
  {
    id: 'g4',
    title: 'Tabungan Dana Darurat Awal',
    area: 'Finansial',
    horizon: '2027',
    progress: 30,
    note: 'Catat pemasukan/pengeluaran harian agar arus kas terkontrol.',
  },
];

export const INITIAL_PROJECTS = [
  {
    id: 'p1',
    name: 'Website Portofolio Pribadi',
    status: 'Perencanaan',
    goalId: 'g1',
    deadline: '2027-01-31',
    description: 'Web portofolio React + Tailwind untuk showcase project & CV.',
  },
  {
    id: 'p2',
    name: 'First Step AI Tracker',
    status: 'Berjalan',
    goalId: 'g2',
    deadline: '2027-01-20',
    description: 'Life OS tracker terintegrasi AI Copilot dan koleksi API Bruno.',
  },
];

export const INITIAL_TASKS = [
  {
    id: 't1',
    title: 'Kumpulkan 3 project terbaik untuk studi kasus portofolio',
    priority: 'Tinggi',
    status: 'Belum',
    due: '2026-12-30',
    projectId: 'p1',
    category: 'Karier',
  },
  {
    id: 't2',
    title: 'Eksplorasi fitur AI Copilot di First Step',
    priority: 'Sedang',
    status: 'Proses',
    due: '2026-12-29',
    projectId: 'p2',
    category: 'Project',
  },
  {
    id: 't3',
    title: 'Siapkan endpoint dasar untuk testing di Bruno',
    priority: 'Tinggi',
    status: 'Belum',
    due: '2027-01-02',
    projectId: 'p2',
    category: 'Project',
  },
  {
    id: 't4',
    title: 'Olahraga ringan 30 menit sore',
    priority: 'Sedang',
    status: 'Selesai',
    due: '2026-12-29',
    projectId: null,
    category: 'Pribadi',
  },
];

export const INITIAL_HABITS = [
  {
    id: 'h1',
    name: 'Coding / Bangun Project 1 jam',
    streak: 8,
    doneToday: true,
    history: [true, true, false, true, true, true, true],
  },
  {
    id: 'h2',
    name: 'Olahraga / Stretching',
    streak: 4,
    doneToday: false,
    history: [true, false, true, true, false, true, false],
  },
  {
    id: 'h3',
    name: 'Baca dokumentasi / buku 20 mnt',
    streak: 6,
    doneToday: true,
    history: [true, true, true, false, true, true, true],
  },
  {
    id: 'h4',
    name: 'Review tugas besok sebelum tidur',
    streak: 3,
    doneToday: false,
    history: [false, true, true, true, false, true, false],
  },
];

export const INITIAL_FINANCE = [
  { id: 'f1', type: 'masuk', title: 'Uang saku / Freelance', amount: 1500000, category: 'Utama', date: '2026-12-25' },
  { id: 'f2', type: 'keluar', title: 'Makan & kopi ngoding', amount: 65000, category: 'Konsumsi', date: '2026-12-28' },
  { id: 'f3', type: 'keluar', title: 'Paket internet bulanan', amount: 120000, category: 'Tagihan', date: '2026-12-27' },
  { id: 'f4', type: 'keluar', title: 'Beli buku referensi UI/UX', amount: 95000, category: 'Belajar', date: '2026-12-29' },
];

export const INITIAL_VAULT = [
  {
    id: 'v1',
    type: 'Catatan',
    title: 'Struktur Halaman Website Portofolio',
    content: 'Hero singkat + Foto/Logo -> Tentang Saya -> 3 Project Unggulan (masalah, solusi, tech stack, link demo/GitHub) -> Skill -> Kontak.',
    tag: 'Portofolio',
  },
  {
    id: 'v2',
    type: 'Bookmark',
    title: 'Dokumentasi Bruno API Client',
    content: 'https://docs.usebruno.com',
    tag: 'API',
  },
];

export const WEEKLY_DATA = [
  { day: 'Sen', selesai: 4, habit: 3 },
  { day: 'Sel', selesai: 5, habit: 4 },
  { day: 'Rab', selesai: 3, habit: 2 },
  { day: 'Kam', selesai: 6, habit: 4 },
  { day: 'Jum', selesai: 4, habit: 3 },
  { day: 'Sab', selesai: 2, habit: 3 },
  { day: 'Min', selesai: 5, habit: 4 },
];

export const DEFAULT_AI_CHATS = [
  {
    id: 'chat_1',
    title: 'Rencana Website Portofolio',
    mode: 'Project Builder',
    messages: [
      {
        id: 'm1',
        role: 'assistant',
        text: 'Halo! Saya **AI Copilot** di dalam First Step. Kamu bisa tanya apa saja—misalnya *"Langkah-langkah membuat website portofolio"*, minta evaluasi progres, susun jadwal hari ini, atau langsung suruh saya tambah tugas, habit, dan transaksi.\n\n**Catatan:** ini simulasi AI lokal di prototipe (tanpa API key). Nanti di React + backend bisa langsung disambung ke Gemini API / LLM pilihanmu.',
        blueprint: null,
        suggestions: [],
      },
    ],
  },
];
