import { useState, useEffect, useMemo, useRef } from 'react';
import {
  STORAGE_KEY,
  INITIAL_GOALS,
  INITIAL_PROJECTS,
  INITIAL_TASKS,
  INITIAL_HABITS,
  INITIAL_FINANCE,
  INITIAL_VAULT,
  DEFAULT_AI_CHATS,
} from '../data/initialData';
import { buildAiReply } from '../utils/aiSimulator';

function loadSavedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function useTrackerState() {
  const saved = useMemo(() => loadSavedState(), []);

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

  // AI Chats (Multi-thread)
  const [aiChats, setAiChats] = useState(saved?.aiChats || DEFAULT_AI_CHATS);
  const [activeChatId, setActiveChatId] = useState(saved?.aiChats?.[0]?.id || 'chat_1');
  const [aiMode, setAiMode] = useState('Project Builder');
  const [aiInput, setAiInput] = useState('');
  const chatEndRef = useRef(null);

  // Toast
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2600);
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
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const activeChat = aiChats.find((c) => c.id === activeChatId) || aiChats[0];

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

  // Task mutations
  const addTask = ({ title, priority = 'Sedang', due = '2026-12-30', projectId = null, category }) => {
    const clean = title.trim();
    if (!clean) return;
    setTasks((prev) => [
      {
        id: `t_${Date.now()}`,
        title: clean,
        priority,
        status: 'Belum',
        due: due || '2026-12-30',
        projectId: projectId || null,
        category: category || (projectId ? 'Project' : 'Pribadi'),
      },
      ...prev,
    ]);
    showToast('Tugas ditambahkan');
  };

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

  // Habit mutations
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

  const addHabit = (name) => {
    const clean = name.trim();
    if (!clean) return;
    setHabits((prev) => [
      ...prev,
      {
        id: `h_${Date.now()}`,
        name: clean,
        streak: 0,
        doneToday: false,
        history: [false, false, false, false, false, false, false],
      },
    ]);
    showToast('Habit ditambahkan');
  };

  const deleteHabit = (id) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
    showToast('Habit dihapus');
  };

  // Project mutations
  const addProject = (name, goalId) => {
    const clean = name.trim();
    if (!clean) return;
    setProjects((prev) => [
      {
        id: `p_${Date.now()}`,
        name: clean,
        status: 'Perencanaan',
        goalId: goalId || null,
        deadline: '2027-02-15',
        description: 'Project baru yang siap dipecah langkahnya oleh AI.',
      },
      ...prev,
    ]);
    showToast('Project dibuat');
  };

  const deleteProject = (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    setTasks((prev) => prev.map((t) => (t.projectId === id ? { ...t, projectId: null } : t)));
    showToast('Project dihapus');
  };

  // Goal mutations
  const addGoal = (title, area, horizon) => {
    const clean = title.trim();
    if (!clean) return;
    setGoals((prev) => [
      {
        id: `g_${Date.now()}`,
        title: clean,
        area,
        horizon,
        progress: 0,
        note: 'Target jangka panjang baru.',
      },
      ...prev,
    ]);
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

  // Finance mutations
  const addFinance = ({ type, title, amount, category }) => {
    const clean = title.trim();
    const numAmount = Number(amount);
    if (!clean || !numAmount || numAmount <= 0) return;
    setFinance((prev) => [
      { id: `f_${Date.now()}`, type, title: clean, amount: numAmount, category, date: '2026-12-29' },
      ...prev,
    ]);
    showToast('Transaksi dicatat');
  };

  const deleteFinance = (id) => {
    setFinance((prev) => prev.filter((f) => f.id !== id));
    showToast('Transaksi dihapus');
  };

  // Vault mutations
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

  // AI Copilot actions
  const sendAiMessage = (overrideText) => {
    const content = (overrideText ?? aiInput).trim();
    if (!content) return;

    const userMsg = { id: `u_${Date.now()}`, role: 'user', text: content };
    const reply = buildAiReply(content, {
      goals,
      tasks,
      habits,
      projects,
      completedTasksCount,
      openTasksCount,
      habitsDoneCount,
      maxStreak,
      avgGoalProgress,
      balance,
    });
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

  return {
    // Core states
    tasks,
    habits,
    projects,
    goals,
    finance,
    vault,
    mood,
    setMood,
    journal,
    setJournal,
    toast,
    showToast,

    // Metrics
    completedTasksCount,
    openTasksCount,
    habitsDoneCount,
    maxStreak,
    avgGoalProgress,
    totalIncome,
    totalExpense,
    balance,
    getProjectStats,

    // CRUD
    addTask,
    cycleTaskStatus,
    toggleTaskDone,
    setTaskStatus,
    deleteTask,
    toggleHabit,
    addHabit,
    deleteHabit,
    addProject,
    deleteProject,
    addGoal,
    updateGoalProgress,
    deleteGoal,
    addFinance,
    deleteFinance,
    saveToVault,
    deleteVaultItem,

    // AI Copilot
    aiChats,
    activeChat,
    activeChatId,
    setActiveChatId,
    aiMode,
    setAiMode,
    aiInput,
    setAiInput,
    chatEndRef,
    sendAiMessage,
    applyBlueprint,
    applySingleTask,
    createNewChat,
  };
}
