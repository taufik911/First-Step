import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  LayoutDashboard,
  CheckSquare,
  Flame,
  FolderKanban,
  Target,
  Bot,
  BookOpen,
  Wallet,
  Plus,
  Search,
  Trash2,
  Check,
  Sparkles,
  Calendar,
  Menu,
  X,
  Send,
  Clock,
  ChevronRight,
  SlidersHorizontal,
  ArrowUpRight,
  Bookmark,
  StickyNote,
  Play,
  Pause,
  RotateCcw,
  LayoutList,
  Columns3,
  MessageSquarePlus,
  Wand2,
  TrendingUp,
  TrendingDown,
  Save,
  Layers,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

const STORAGE_KEY = 'first_step_v1_state';

const INITIAL_GOALS = [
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

const INITIAL_PROJECTS = [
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

const INITIAL_TASKS = [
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

const INITIAL_HABITS = [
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

const INITIAL_FINANCE = [
  { id: 'f1', type: 'masuk', title: 'Uang saku / Freelance', amount: 1500000, category: 'Utama', date: '2026-12-25' },
  { id: 'f2', type: 'keluar', title: 'Makan & kopi ngoding', amount: 65000, category: 'Konsumsi', date: '2026-12-28' },
  { id: 'f3', type: 'keluar', title: 'Paket internet bulanan', amount: 120000, category: 'Tagihan', date: '2026-12-27' },
  { id: 'f4', type: 'keluar', title: 'Beli buku referensi UI/UX', amount: 95000, category: 'Belajar', date: '2026-12-29' },
];

const INITIAL_VAULT = [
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

const WEEKLY_DATA = [
  { day: 'Sen', selesai: 4, habit: 3 },
  { day: 'Sel', selesai: 5, habit: 4 },
  { day: 'Rab', selesai: 3, habit: 2 },
  { day: 'Kam', selesai: 6, habit: 4 },
  { day: 'Jum', selesai: 4, habit: 3 },
  { day: 'Sab', selesai: 2, habit: 3 },
  { day: 'Min', selesai: 5, habit: 4 },
];

const DEFAULT_AI_CHATS = [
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

function formatRupiah(num) {
  return 'Rp' + Number(num || 0).toLocaleString('id-ID');
}

function loadSavedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function PriorityBadge({ priority }) {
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

function StatusBadge({ status }) {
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

function renderBoldText(text) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function RichMessage({ text }) {
  return (
    <div className="space-y-1.5 whitespace-pre-line">
      {String(text)
        .split('\n')
        .map((line, idx) => (
          <p key={idx} className="leading-relaxed">
            {renderBoldText(line)}
          </p>
        ))}
    </div>
  );
}

export default function App() {
  const saved = useMemo(() => loadSavedState(), []);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [aiDrawerOpen, setAiDrawerOpen] = useState(false);

  // Core data states
  const [tasks, setTasks] = useState(saved?.tasks || INITIAL_TASKS);
  const [habits, setHabits] = useState(saved?.habits || INITIAL_HABITS);
  const [projects, setProjects] = useState(saved?.projects || INITIAL_PROJECTS);
  const [goals, setGoals] = useState(saved?.goals || INITIAL_GOALS);
  const [finance, setFinance] = useState(saved?.finance || INITIAL_FINANCE);
  const [vault, setVault] = useState(saved?.vault || INITIAL_VAULT);
  const [mood, setMood] = useState(saved?.mood || 'Fokus');
  const [journal, setJournal] = useState(
    saved?.journal || 'Ingin mulai merancang langkah membuat website portofolio dengan bantuan AI di First Step.'
  );

  // Tasks view states
  const [taskViewMode, setTaskViewMode] = useState('list');
  const [taskFilter, setTaskFilter] = useState('Semua');
  const [priorityFilter, setPriorityFilter] = useState('Semua');
  const [taskSearch, setTaskSearch] = useState('');

  // Vault filter
  const [vaultSearch, setVaultSearch] = useState('');

  // Finance form
  const [finType, setFinType] = useState('keluar');
  const [finTitle, setFinTitle] = useState('');
  const [finAmount, setFinAmount] = useState('');
  const [finCat, setFinCat] = useState('Konsumsi');

  // Project inline form
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectGoal, setNewProjectGoal] = useState(INITIAL_GOALS[0].id);

  // Goal inline form
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalArea, setNewGoalArea] = useState('Belajar');
  const [newGoalHorizon, setNewGoalHorizon] = useState('Q2 2027');

  // Habit inline form
  const [newHabitName, setNewHabitName] = useState('');

  // Quick capture modal
  const [captureOpen, setCaptureOpen] = useState(false);
  const [captureType, setCaptureType] = useState('task');
  const [captureTitle, setCaptureTitle] = useState('');
  const [capturePriority, setCapturePriority] = useState('Sedang');
  const [captureDue, setCaptureDue] = useState('2026-12-30');
  const [captureProjectId, setCaptureProjectId] = useState('');
  const [captureNote, setCaptureNote] = useState('');

  // Pomodoro timer
  const [timerMode, setTimerMode] = useState('focus'); // focus (25m) | break (5m)
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // AI Chats (Multi-thread)
  const [aiChats, setAiChats] = useState(saved?.aiChats || DEFAULT_AI_CHATS);
  const [activeChatId, setActiveChatId] = useState(saved?.aiChats?.[0]?.id || 'chat_1');
  const [aiMode, setAiMode] = useState('Project Builder');
  const [aiInput, setAiInput] = useState('');
  const chatEndRef = useRef(null);

  // Toast
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ tasks, habits, projects, goals, finance, vault, mood, journal, aiChats })
      );
    } catch {
      // ignore quota error
    }
  }, [tasks, habits, projects, goals, finance, vault, mood, journal, aiChats]);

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
  }, [timerRunning, timerMode]);

  const activeChat = aiChats.find((c) => c.id === activeChatId) || aiChats[0];

  useEffect(() => {
    if (activeTab === 'ai' || aiDrawerOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeChat?.messages?.length, activeTab, aiDrawerOpen]);

  // Derived metrics
  const completedTasksCount = tasks.filter((t) => t.status === 'Selesai').length;
  const openTasksCount = tasks.length - completedTasksCount;
  const habitsDoneCount = habits.filter((h) => h.doneToday).length;
  const maxStreak = habits.reduce((max, h) => Math.max(max, h.streak), 0);
  const avgGoalProgress =
    goals.length > 0 ? Math.round(goals.reduce((a, g) => a + g.progress, 0) / goals.length) : 0;

  const totalIncome = finance.filter((f) => f.type === 'masuk').reduce((a, f) => a + f.amount, 0);
  const totalExpense = finance.filter((f) => f.type === 'keluar').reduce((a, f) => a + f.amount, 0);
  const balance = totalIncome - totalExpense;

  const getProjectStats = (projectId) => {
    const linked = tasks.filter((t) => t.projectId === projectId);
    const done = linked.filter((t) => t.status === 'Selesai').length;
    const pct = linked.length === 0 ? 0 : Math.round((done / linked.length) * 100);
    return { total: linked.length, done, pct };
  };

  const filteredTasks = tasks.filter((t) => {
    const matchStatus =
      taskFilter === 'Semua' ||
      (taskFilter === 'Aktif' && t.status !== 'Selesai') ||
      (taskFilter === 'Selesai' && t.status === 'Selesai');
    const matchPriority = priorityFilter === 'Semua' || t.priority === priorityFilter;
    const matchSearch = t.title.toLowerCase().includes(taskSearch.trim().toLowerCase());
    return matchStatus && matchPriority && matchSearch;
  });

  const filteredVault = vault.filter(
    (v) =>
      v.title.toLowerCase().includes(vaultSearch.trim().toLowerCase()) ||
      v.content.toLowerCase().includes(vaultSearch.trim().toLowerCase()) ||
      v.tag.toLowerCase().includes(vaultSearch.trim().toLowerCase())
  );

  // Mutations
  const cycleTaskStatus = (id) => {
    const order = ['Belum', 'Proses', 'Selesai'];
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const idx = order.indexOf(t.status);
        return { ...t, status: order[(idx + 1) % order.length] };
      })
    );
  };

  const toggleTaskDone = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: t.status === 'Selesai' ? 'Belum' : 'Selesai' } : t))
    );
  };

  const setTaskStatus = (id, status) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    showToast('Tugas dihapus');
  };

  const toggleHabit = (id) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const nextDone = !h.doneToday;
        return {
          ...h,
          doneToday: nextDone,
          streak: nextDone ? h.streak + 1 : Math.max(0, h.streak - 1),
          history: [...h.history.slice(0, 6), nextDone],
        };
      })
    );
  };

  const addHabit = (e) => {
    e.preventDefault();
    const name = newHabitName.trim();
    if (!name) return;
    setHabits((prev) => [
      ...prev,
      { id: `h_${Date.now()}`, name, streak: 0, doneToday: false, history: [false, false, false, false, false, false, false] },
    ]);
    setNewHabitName('');
    showToast('Habit ditambahkan');
  };

  const deleteHabit = (id) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
    showToast('Habit dihapus');
  };

  const addProject = (e) => {
    e.preventDefault();
    const name = newProjectName.trim();
    if (!name) return;
    setProjects((prev) => [
      {
        id: `p_${Date.now()}`,
        name,
        status: 'Perencanaan',
        goalId: newProjectGoal || null,
        deadline: '2027-02-15',
        description: 'Project baru yang siap dipecah langkahnya oleh AI.',
      },
      ...prev,
    ]);
    setNewProjectName('');
    showToast('Project dibuat');
  };

  const deleteProject = (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    setTasks((prev) => prev.map((t) => (t.projectId === id ? { ...t, projectId: null } : t)));
    showToast('Project dihapus');
  };

  const addGoal = (e) => {
    e.preventDefault();
    const title = newGoalTitle.trim();
    if (!title) return;
    setGoals((prev) => [
      {
        id: `g_${Date.now()}`,
        title,
        area: newGoalArea,
        horizon: newGoalHorizon,
        progress: 0,
        note: 'Target jangka panjang baru.',
      },
      ...prev,
    ]);
    setNewGoalTitle('');
    showToast('Goal ditambahkan');
  };

  const updateGoalProgress = (id, value) => {
    const num = Math.max(0, Math.min(100, Number(value) || 0));
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, progress: num } : g)));
  };

  const deleteGoal = (id) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
    showToast('Goal dihapus');
  };

  const addFinance = (e) => {
    e.preventDefault();
    const title = finTitle.trim();
    const amount = Number(finAmount);
    if (!title || !amount || amount <= 0) return;
    setFinance((prev) => [
      { id: `f_${Date.now()}`, type: finType, title, amount, category: finCat, date: '2026-12-29' },
      ...prev,
    ]);
    setFinTitle('');
    setFinAmount('');
    showToast('Transaksi dicatat');
  };

  const deleteFinance = (id) => {
    setFinance((prev) => prev.filter((f) => f.id !== id));
    showToast('Transaksi dihapus');
  };

  const saveToVault = (title, content, tag = 'AI') => {
    setVault((prev) => [
      {
        id: `v_${Date.now()}`,
        type: content.trim().startsWith('http') ? 'Bookmark' : 'Catatan',
        title,
        content,
        tag,
      },
      ...prev,
    ]);
    showToast('Disimpan ke Vault');
  };

  const deleteVaultItem = (id) => {
    setVault((prev) => prev.filter((v) => v.id !== id));
    showToast('Catatan dihapus');
  };

  const handleQuickCapture = (e) => {
    e.preventDefault();
    const clean = captureTitle.trim();
    if (!clean) return;
    if (captureType === 'task') {
      setTasks((prev) => [
        {
          id: `t_${Date.now()}`,
          title: clean,
          priority: capturePriority,
          status: 'Belum',
          due: captureDue || '2026-12-30',
          projectId: captureProjectId || null,
          category: captureProjectId ? 'Project' : 'Pribadi',
        },
        ...prev,
      ]);
      showToast('Tugas ditambahkan');
    } else if (captureType === 'habit') {
      setHabits((prev) => [
        ...prev,
        { id: `h_${Date.now()}`, name: clean, streak: 0, doneToday: false, history: [false, false, false, false, false, false, false] },
      ]);
      showToast('Habit ditambahkan');
    } else {
      saveToVault(clean, captureNote || 'Catatan cepat dari Quick Capture.', 'Umum');
    }
    setCaptureTitle('');
    setCaptureNote('');
    setCaptureOpen(false);
  };

  // Smart AI Copilot Response Generator (Client-side simulation)
  const buildAiReply = (rawPrompt) => {
    const q = rawPrompt.toLowerCase();

    // 1. Portfolio blueprint
    if (q.includes('portofolio') || q.includes('portfolio') || q.includes('porto')) {
      return {
        text:
          'Ini panduan lengkap **langkah-langkah membuat Website Portofolio** yang rapi dan menarik:\n\n' +
          '1. **Tentukan tujuan & target audiens**: apakah untuk magang, kerja frontend/fullstack, atau freelance.\n' +
          '2. **Pilih 3–4 project terbaik**: tulis singkat masalah, solusi, tech stack, serta link GitHub & live demo.\n' +
          '3. **Susun struktur halaman sederhana**: Hero (nama + peran), Tentang Saya, Project Unggulan, Skill, dan Kontak.\n' +
          '4. **Desain wireframe & tema**: pilih maksimal 2 warna aksen, pastikan nyaman dibuka di HP maupun laptop.\n' +
          '5. **Bangun dengan React + Tailwind**: buat komponen modular (`Hero`, `ProjectCard`, `Contact`).\n' +
          '6. **Deploy & uji coba**: deploy ke Vercel/Netlify/GitHub Pages, cek kecepatan dan semua link.\n\n' +
          'Mau langsung saya buatkan **Project + semua daftar tugasnya** di trackermu?',
        blueprint: {
          projectName: 'Website Portofolio Pribadi',
          description: 'Portofolio React + Tailwind berisi 3 studi kasus project terbaik, halaman kontak, dan deployment live.',
          goalId: goals[0]?.id || null,
          deadline: '2027-01-31',
          tasks: [
            { title: 'Tentukan target audiens & kumpulkan 3 project terbaik', priority: 'Tinggi', due: '2026-12-30' },
            { title: 'Tulis ringkasan studi kasus tiap project (masalah, solusi, tech stack)', priority: 'Tinggi', due: '2027-01-02' },
            { title: 'Sketsa wireframe Hero, Project, About, dan Contact', priority: 'Sedang', due: '2027-01-04' },
            { title: 'Implementasi komponen React + Tailwind dark mode responsif', priority: 'Tinggi', due: '2027-01-12' },
            { title: 'Deploy ke Vercel / GitHub Pages & uji semua tautan', priority: 'Sedang', due: '2027-01-18' },
          ],
        },
        suggestions: [],
      };
    }

    // 2. React / API / Bruno learning blueprint
    if (q.includes('react') || q.includes('bruno') || q.includes('api') || q.includes('backend')) {
      return {
        text:
          'Untuk membangun aplikasi **React + REST API + Bruno** secara terstruktur:\n\n' +
          '1. **Rancang kontrak JSON & endpoint** dulu sebelum coding UI.\n' +
          '2. **Buat koleksi di folder `bruno/`** dengan file environment (`local.bru`) agar ikut tersimpan di Git.\n' +
          '3. **Tes semua CRUD di Bruno** (`GET`, `POST`, `PATCH`, `DELETE`).\n' +
          '4. **Sambungkan ke React** melalui satu modul `src/api/client.js` (Axios/Fetch) plus *loading & error state*.\n\n' +
          'Klik tombol di bawah kalau mau langsung dibuatkan blueprint tugasnya:',
        blueprint: {
          projectName: 'Belajar Full-Stack React + Bruno',
          description: 'Latihan merancang API, testing dengan Bruno (.bru), dan integrasi ke frontend React.',
          goalId: goals[1]?.id || null,
          deadline: '2027-02-01',
          tasks: [
            { title: 'Desain daftar endpoint REST API & contoh response JSON', priority: 'Tinggi', due: '2026-12-31' },
            { title: 'Setup koleksi Bruno & environment local.bru', priority: 'Tinggi', due: '2027-01-03' },
            { title: 'Uji endpoint GET/POST/PATCH/DELETE di Bruno', priority: 'Sedang', due: '2027-01-06' },
            { title: 'Sambungkan endpoint ke React dengan error handling', priority: 'Sedang', due: '2027-01-10' },
          ],
        },
        suggestions: [],
      };
    }

    // 3. Auto add task command
    if (q.includes('tambah tugas') || q.includes('buat tugas')) {
      const cleanTitle = rawPrompt
        .replace(/tambah tugas|buat tugas|prioritas tinggi|prioritas sedang|prioritas rendah|:/gi, '')
        .trim();
      const prio = q.includes('tinggi') ? 'Tinggi' : q.includes('rendah') ? 'Rendah' : 'Sedang';
      return {
        text: 'Siap! Saya sudah menangkap tugas baru yang kamu minta. Klik **+ Tambah** di bawah untuk memasukkannya ke daftar Tugas:',
        blueprint: null,
        suggestions: [{ title: cleanTitle || 'Tugas baru dari AI Copilot', priority: prio }],
      };
    }

    // 4. Daily schedule / focus plan
    if (q.includes('jadwal') || q.includes('fokus') || q.includes('hari ini')) {
      const topTasks = tasks.filter((t) => t.status !== 'Selesai');
      const undoneHabits = habits.filter((h) => !h.doneToday);
      const t1 = topTasks[0]?.title || 'Istirahat atau rapikan catatan di Vault';
      const t2 = topTasks[1]?.title || 'Review progres project minggu ini';
      return {
        text:
          `Ini saran **jadwal fokus hari ini** berdasarkan data trackermu:\n\n` +
          `• **Blok 1 (45 mnt — Fokus Penuh)**: ${t1}\n` +
          `• **Istirahat (10 mnt)**: regangkan badan & minum air\n` +
          `• **Blok 2 (45 mnt — Eksekusi)**: ${t2}\n` +
          `• **Penutup Malam**: ${undoneHabits.length ? `centang habit "${undoneHabits[0].name}"` : 'semua habit hari ini sudah tuntas!'}\n\n` +
          `Kamu juga bisa langsung nyalakan **Focus Timer** di tab Keseharian.`,
        blueprint: null,
        suggestions: [],
      };
    }

    // 5. Evaluation / Review
    if (q.includes('evaluasi') || q.includes('review') || q.includes('progres') || q.includes('analisis')) {
      return {
        text:
          `**Ringkasan Kondisi Tracker Saat Ini:**\n\n` +
          `• **Tugas**: ${completedTasksCount} selesai, **${openTasksCount} masih terbuka**.\n` +
          `• **Habit**: ${habitsDoneCount}/${habits.length} tercentang hari ini (streak tertinggi: **${maxStreak} hari**).\n` +
          `• **Project**: ${projects.length} project aktif/perencanaan.\n` +
          `• **Goal Masa Depan**: rata-rata progres **${avgGoalProgress}%**.\n` +
          `• **Keuangan**: saldo tercatat **${formatRupiah(balance)}**.\n\n` +
          `Saran singkat: selesaikan 1 tugas prioritas tinggi dulu sebelum membuka project baru agar momentum tetap terjaga.`,
        blueprint: null,
        suggestions: [],
      };
    }

    // 6. Generic breakdown / any topic
    const cleanTopic = rawPrompt
      .replace(/langkah|cara|membuat|bikin|pecah|rencana|tolong|saya ingin|mau|aku|saya/gi, '')
      .trim() || 'project baru';

    return {
      text:
        `Berikut rancangan langkah awal untuk **${cleanTopic}**:\n\n` +
        `1. **Definisikan hasil akhir (MVP)**: tentukan versi paling kecil yang sudah bisa dipakai.\n` +
        `2. **Riset & kumpulkan referensi**: simpan semua link/catatan penting di tab **Vault**.\n` +
        `3. **Kerjakan inti fitur dulu**: jangan terjebak menyempurnakan detail sebelum fungsi utama jalan.\n` +
        `4. **Uji & evaluasi**: minta feedback, catat perbaikan, lalu tandai selesai.\n\n` +
        `Mau langsung dimasukkan ke trackermu sebagai project & tugas?`,
      blueprint: {
        projectName: cleanTopic.charAt(0).toUpperCase() + cleanTopic.slice(1),
        description: `Roadmap awal hasil diskusi bersama AI Copilot untuk "${cleanTopic}".`,
        goalId: goals[0]?.id || null,
        deadline: '2027-02-01',
        tasks: [
          { title: `Tentukan ruang lingkup MVP untuk ${cleanTopic}`, priority: 'Tinggi', due: '2026-12-30' },
          { title: `Kumpulkan referensi & catat di Vault: ${cleanTopic}`, priority: 'Sedang', due: '2027-01-02' },
          { title: `Eksekusi versi pertama ${cleanTopic}`, priority: 'Tinggi', due: '2027-01-08' },
          { title: `Review hasil & rapikan dokumentasi ${cleanTopic}`, priority: 'Rendah', due: '2027-01-14' },
        ],
      },
      suggestions: [],
    };
  };

  const sendAiMessage = (overrideText) => {
    const content = (overrideText ?? aiInput).trim();
    if (!content) return;

    const userMsg = { id: `u_${Date.now()}`, role: 'user', text: content };
    const reply = buildAiReply(content);
    const botMsg = {
      id: `a_${Date.now() + 1}`,
      role: 'assistant',
      text: reply.text,
      blueprint: reply.blueprint,
      suggestions: reply.suggestions,
    };

    setAiChats((prev) =>
      prev.map((c) => {
        if (c.id !== activeChat.id) return c;
        const isFirstUserMsg = c.messages.filter((m) => m.role === 'user').length === 0;
        return {
          ...c,
          title: isFirstUserMsg ? content.slice(0, 28) + (content.length > 28 ? '...' : '') : c.title,
          mode: aiMode,
          messages: [...c.messages, userMsg, botMsg],
        };
      })
    );
    setAiInput('');
  };

  const applyBlueprint = (bp) => {
    const existing = projects.find((p) => p.name.toLowerCase() === bp.projectName.toLowerCase());
    const targetProjectId = existing ? existing.id : `p_${Date.now()}`;

    if (!existing) {
      setProjects((prev) => [
        {
          id: targetProjectId,
          name: bp.projectName,
          status: 'Berjalan',
          goalId: bp.goalId || null,
          deadline: bp.deadline || '2027-02-01',
          description: bp.description,
        },
        ...prev,
      ]);
    }

    const createdTasks = bp.tasks.map((t, i) => ({
      id: `t_${Date.now()}_${i}`,
      title: t.title,
      priority: t.priority || 'Sedang',
      status: 'Belum',
      due: t.due || '2027-01-05',
      projectId: targetProjectId,
      category: 'AI Plan',
    }));

    setTasks((prev) => [...createdTasks, ...prev]);
    showToast(`Project + ${createdTasks.length} tugas berhasil ditambahkan!`);
  };

  const applySingleTask = (sug) => {
    setTasks((prev) => [
      {
        id: `t_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        title: sug.title,
        priority: sug.priority || 'Sedang',
        status: 'Belum',
        due: '2026-12-30',
        projectId: projects[0]?.id || null,
        category: 'AI Copilot',
      },
      ...prev,
    ]);
    showToast(`Tugas ditambahkan: ${sug.title}`);
  };

  const createNewChat = () => {
    const id = `chat_${Date.now()}`;
    setAiChats((prev) => [
      {
        id,
        title: 'Obrolan Baru',
        mode: aiMode,
        messages: [
          {
            id: `m_${Date.now()}`,
            role: 'assistant',
            text: 'Obrolan baru siap! Tanyakan langkah project, jadwal hari ini, evaluasi progres, atau ide bebas lainnya.',
            blueprint: null,
            suggestions: [],
          },
        ],
      },
      ...prev,
    ]);
    setActiveChatId(id);
  };

  const askAiAbout = (promptText, openFullTab = false) => {
    if (openFullTab) {
      setActiveTab('ai');
      setAiDrawerOpen(false);
    } else {
      setAiDrawerOpen(true);
    }
    setTimeout(() => sendAiMessage(promptText), 50);
  };

  const formatTimer = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'ai', label: 'AI Copilot', icon: Bot, highlight: true },
    { id: 'tasks', label: 'Tugas', icon: CheckSquare, badge: openTasksCount },
    { id: 'habits', label: 'Keseharian', icon: Flame },
    { id: 'projects', label: 'Project', icon: FolderKanban },
    { id: 'goals', label: 'Masa Depan', icon: Target },
    { id: 'finance', label: 'Keuangan', icon: Wallet },
    { id: 'vault', label: 'Vault', icon: BookOpen },
  ];

  const activeNavLabel = navItems.find((n) => n.id === activeTab)?.label || 'Dashboard';

  // Reusable AI Chat Stream UI
  const renderChatArea = (compact = false) => (
    <div className="flex flex-col h-full min-h-0">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeChat?.messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`${compact ? 'max-w-[94%]' : 'max-w-[85%]'} rounded-2xl px-4 py-3 text-xs ${
                msg.role === 'user'
                  ? 'bg-emerald-500 text-slate-950 font-medium'
                  : 'bg-slate-950 border border-slate-800 text-slate-200'
              }`}
            >
              <RichMessage text={msg.text} />
              {msg.role === 'assistant' && msg.text.length > 60 && (
                <button
                  onClick={() => saveToVault(`Insight AI: ${activeChat.title}`, msg.text.replace(/\*\*/g, ''), 'AI')}
                  className="mt-2.5 inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-cyan-300 transition-colors"
                >
                  <Save className="w-3 h-3" /> Simpan ke Vault
                </button>
              )}
            </div>

            {msg.blueprint && (
              <div className={`mt-2 w-full ${compact ? 'max-w-[94%]' : 'max-w-[85%]'} rounded-2xl bg-slate-950 border border-cyan-500/35 p-3.5 space-y-2.5`}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] text-cyan-300 font-medium flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5" /> Blueprint Siap Dipakai
                    </div>
                    <div className="text-xs font-semibold text-white mt-0.5">{msg.blueprint.projectName}</div>
                  </div>
                  <button
                    onClick={() => applyBlueprint(msg.blueprint)}
                    className="shrink-0 px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-semibold transition-colors"
                  >
                    + Buat Project & {msg.blueprint.tasks.length} Tugas
                  </button>
                </div>
                <div className="space-y-1.5 border-t border-slate-800 pt-2">
                  {msg.blueprint.tasks.map((bt, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="text-slate-300 truncate">
                        {idx + 1}. {bt.title}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <PriorityBadge priority={bt.priority} />
                        <button
                          onClick={() => applySingleTask(bt)}
                          className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-emerald-300"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {msg.suggestions && msg.suggestions.length > 0 && (
              <div className="mt-2 space-y-1.5 w-full max-w-[85%]">
                {msg.suggestions.map((sug, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-950 border border-emerald-500/30 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <PriorityBadge priority={sug.priority} />
                      <span className="text-slate-200 truncate">{sug.title}</span>
                    </div>
                    <button
                      onClick={() => applySingleTask(sug)}
                      className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 font-medium"
                    >
                      + Tambah
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* Quick Prompts */}
      <div className="px-4 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
        {[
          'Langkah-langkah membuat website portofolio',
          'Jadwal fokus hari ini',
          'Evaluasi progres saya',
          'Belajar React, API & Bruno',
        ].map((qp) => (
          <button
            key={qp}
            onClick={() => sendAiMessage(qp)}
            className="shrink-0 text-[11px] px-2.5 py-1.5 rounded-full bg-slate-950 border border-slate-800 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
          >
            {qp}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendAiMessage();
        }}
        className="p-3 border-t border-slate-800 flex gap-2"
      >
        <input
          type="text"
          value={aiInput}
          onChange={(e) => setAiInput(e.target.value)}
          placeholder="Tanya langkah buat portofolio, evaluasi, atau tambah tugas..."
          className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
        />
        <button
          type="submit"
          className="px-4 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-xs hover:bg-cyan-400 flex items-center gap-1.5"
        >
          <Send className="w-3.5 h-3.5" />
          {!compact && <span>Kirim</span>}
        </button>
      </form>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-slate-900/95 border-r border-slate-800/80 flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="px-5 py-5 flex items-center justify-between border-b border-slate-800/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 via-cyan-400 to-violet-500 flex items-center justify-center text-slate-950 font-bold">
              FS
            </div>
            <div>
              <div className="font-semibold text-sm text-white">First Step</div>
              <div className="text-[11px] text-slate-400">Life & Project Copilot</div>
            </div>
          </div>
          <button className="lg:hidden text-slate-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-colors ${
                  active
                    ? item.highlight
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-medium'
                      : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 font-medium'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 border border-transparent'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  {item.label}
                </span>
                {item.highlight && !active && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/25">
                    AI
                  </span>
                )}
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="text-[11px] px-1.5 py-0.5 rounded-md bg-slate-800 text-slate-300">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800/80">
          <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-medium text-cyan-300">
              <Sparkles className="w-3.5 h-3.5" />
              Prototipe AI Lokal
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Semua aksi tersimpan di browser. Nanti siap disambung ke API backend + LLM + Bruno.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Layout */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              className="lg:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <h1 className="text-lg font-semibold text-white truncate">{activeNavLabel}</h1>
              <p className="text-xs text-slate-400 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                Selasa, 29 Desember 2026
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAiDrawerOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/25 transition-colors"
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Tanya AI</span>
            </button>
            <button
              onClick={() => setCaptureOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Catat Cepat</span>
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full mx-auto space-y-6">
          {/* DASHBOARD */}
          {activeTab === 'dashboard' && (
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
          )}

          {/* AI COPILOT FULL STUDIO */}
          {activeTab === 'ai' && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 h-[calc(100vh-140px)] min-h-[540px]">
              {/* Left Thread List */}
              <div className="hidden lg:flex flex-col rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-3">
                <button
                  onClick={createNewChat}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/25 text-xs font-medium"
                >
                  <MessageSquarePlus className="w-4 h-4" /> Obrolan Baru
                </button>
                <div className="space-y-1.5 overflow-y-auto flex-1">
                  {aiChats.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setActiveChatId(c.id)}
                      className={`w-full text-left p-2.5 rounded-xl text-xs transition-colors border ${
                        c.id === activeChat?.id
                          ? 'bg-slate-800 border-slate-700 text-white font-medium'
                          : 'bg-transparent border-transparent text-slate-400 hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="truncate">{c.title}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">{c.messages.length} pesan</div>
                    </button>
                  ))}
                </div>
                <div className="border-t border-slate-800 pt-3 space-y-1.5">
                  <div className="text-[11px] text-slate-400">Mode Asisten</div>
                  {['Project Builder', 'Coach & Review', 'Tanya Bebas'].map((m) => (
                    <button
                      key={m}
                      onClick={() => setAiMode(m)}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] ${
                        aiMode === m ? 'bg-emerald-500/15 text-emerald-300 font-medium' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Main Chat Panel */}
              <div className="lg:col-span-3 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col overflow-hidden min-h-0">
                <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-300">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{activeChat?.title || 'AI Copilot'}</div>
                      <div className="text-[11px] text-slate-400">Mode: {aiMode} • Bisa buat Project & Tugas 1-klik</div>
                    </div>
                  </div>
                  <button
                    onClick={createNewChat}
                    className="lg:hidden px-2.5 py-1.5 rounded-lg bg-slate-800 text-xs text-cyan-300"
                  >
                    + Baru
                  </button>
                </div>
                {renderChatArea(false)}
              </div>
            </div>
          )}

          {/* TASKS (LIST + KANBAN) */}
          {activeTab === 'tasks' && (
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
          )}

          {/* HABITS + FOCUS TIMER + JOURNAL */}
          {activeTab === 'habits' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2 space-y-4">
                <form onSubmit={addHabit} className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 flex gap-2.5">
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
          )}

          {/* PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-5">
              <form
                onSubmit={addProject}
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
          )}

          {/* GOALS */}
          {activeTab === 'goals' && (
            <div className="space-y-5">
              <form
                onSubmit={addGoal}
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
          )}

          {/* FINANCE */}
          {activeTab === 'finance' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4">
                  <div className="text-xs text-slate-400">Total Pemasukan</div>
                  <div className="text-xl font-bold text-emerald-400 mt-1 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4" /> {formatRupiah(totalIncome)}
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4">
                  <div className="text-xs text-slate-400">Total Pengeluaran</div>
                  <div className="text-xl font-bold text-rose-400 mt-1 flex items-center gap-1.5">
                    <TrendingDown className="w-4 h-4" /> {formatRupiah(totalExpense)}
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4">
                  <div className="text-xs text-slate-400">Saldo Bersih</div>
                  <div className="text-xl font-bold text-white mt-1">{formatRupiah(balance)}</div>
                </div>
              </div>

              <form onSubmit={addFinance} className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                <select
                  value={finType}
                  onChange={(e) => setFinType(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                >
                  <option value="keluar">Pengeluaran</option>
                  <option value="masuk">Pemasukan</option>
                </select>
                <input
                  type="text"
                  value={finTitle}
                  onChange={(e) => setFinTitle(e.target.value)}
                  placeholder="Keterangan..."
                  className="sm:col-span-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
                <input
                  type="number"
                  value={finAmount}
                  onChange={(e) => setFinAmount(e.target.value)}
                  placeholder="Nominal (Rp)"
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
                <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold">
                  Catat
                </button>
              </form>

              <div className="rounded-2xl bg-slate-900/90 border border-slate-800 divide-y divide-slate-800">
                {finance.map((f) => (
                  <div key={f.id} className="p-4 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-medium text-white">{f.title}</div>
                      <div className="text-[11px] text-slate-400">{f.category} • {f.date}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-sm font-semibold ${f.type === 'masuk' ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {f.type === 'masuk' ? '+' : '-'}{formatRupiah(f.amount)}
                      </span>
                      <button onClick={() => deleteFinance(f.id)} className="text-slate-600 hover:text-rose-400">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VAULT */}
          {activeTab === 'vault' && (
            <div className="space-y-4">
              <div className="relative max-w-md">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={vaultSearch}
                  onChange={(e) => setVaultSearch(e.target.value)}
                  placeholder="Cari catatan, bookmark, atau insight AI..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredVault.map((v) => (
                  <div key={v.id} className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 flex flex-col justify-between gap-3">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                          {v.type === 'Bookmark' ? <Bookmark className="w-3 h-3" /> : <StickyNote className="w-3 h-3" />}
                          {v.type}
                        </span>
                        <button onClick={() => deleteVaultItem(v.id)} className="text-slate-500 hover:text-rose-400">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <h3 className="text-sm font-semibold text-white">{v.title}</h3>
                      <p className="text-xs text-slate-400 leading-relaxed whitespace-pre-line break-words">{v.content}</p>
                    </div>
                    <div className="text-[11px] text-emerald-400">#{v.tag}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Global Slide-Over AI Drawer */}
      {aiDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/60" onClick={() => setAiDrawerOpen(false)} />
          <div className="relative w-full max-w-md bg-slate-900 border-l border-slate-800 h-full flex flex-col shadow-2xl">
            <div className="px-4 py-3.5 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-cyan-300" />
                <div>
                  <div className="text-sm font-semibold text-white">AI Copilot Cepat</div>
                  <div className="text-[10px] text-slate-400">Tersedia di semua halaman</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setActiveTab('ai');
                    setAiDrawerOpen(false);
                  }}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800 text-cyan-300 hover:bg-slate-700"
                >
                  Layar Penuh
                </button>
                <button onClick={() => setAiDrawerOpen(false)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            {renderChatArea(true)}
          </div>
        </div>
      )}

      {/* Quick Capture Modal */}
      {captureOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-white">Catat Cepat</h2>
              <button onClick={() => setCaptureOpen(false)} className="text-slate-400 hover:text-white">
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

            <form onSubmit={handleQuickCapture} className="space-y-3">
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
                <button type="button" onClick={() => setCaptureOpen(false)} className="px-4 py-2 text-xs text-slate-400">
                  Batal
                </button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold">
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-slate-900 border border-emerald-500/40 text-xs text-emerald-300 shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
