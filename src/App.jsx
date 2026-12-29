import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Bot,
  CheckSquare,
  Flame,
  FolderKanban,
  LayoutDashboard,
  Target,
  Wallet,
} from 'lucide-react';
import { useTrackerState } from './hooks/useTrackerState';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import AiDrawer from './components/AiDrawer';
import QuickCaptureModal from './components/QuickCaptureModal';
import Dashboard from './pages/Dashboard';
import AiCopilot from './pages/AiCopilot';
import Tasks from './pages/Tasks';
import Habits from './pages/Habits';
import Projects from './pages/Projects';
import Goals from './pages/Goals';
import Finance from './pages/Finance';
import Vault from './pages/Vault';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [aiDrawerOpen, setAiDrawerOpen] = useState(false);
  const [captureOpen, setCaptureOpen] = useState(false);

  const tracker = useTrackerState();

  useEffect(() => {
    if (activeTab === 'ai' || aiDrawerOpen) {
      tracker.chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [tracker.activeChat?.messages?.length, activeTab, aiDrawerOpen, tracker.chatEndRef]);

  const askAiAbout = (promptText, openFullTab = false) => {
    if (openFullTab) {
      setActiveTab('ai');
      setAiDrawerOpen(false);
    } else {
      setAiDrawerOpen(true);
    }
    setTimeout(() => tracker.sendAiMessage(promptText), 50);
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'ai', label: 'AI Copilot', icon: Bot, highlight: true },
    { id: 'tasks', label: 'Tugas', icon: CheckSquare, badge: tracker.openTasksCount },
    { id: 'habits', label: 'Keseharian', icon: Flame },
    { id: 'projects', label: 'Project', icon: FolderKanban },
    { id: 'goals', label: 'Masa Depan', icon: Target },
    { id: 'finance', label: 'Keuangan', icon: Wallet },
    { id: 'vault', label: 'Vault', icon: BookOpen },
  ];

  const activeNavLabel = navItems.find((n) => n.id === activeTab)?.label || 'Dashboard';

  const chatProps = {
    activeChat: tracker.activeChat,
    aiInput: tracker.aiInput,
    setAiInput: tracker.setAiInput,
    sendAiMessage: tracker.sendAiMessage,
    saveToVault: tracker.saveToVault,
    applyBlueprint: tracker.applyBlueprint,
    applySingleTask: tracker.applySingleTask,
    chatEndRef: tracker.chatEndRef,
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans">
      <Sidebar
        navItems={navItems}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          activeNavLabel={activeNavLabel}
          onOpenSidebar={() => setSidebarOpen(true)}
          onOpenAiDrawer={() => setAiDrawerOpen(true)}
          onOpenCapture={() => setCaptureOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full mx-auto space-y-6">
          {activeTab === 'dashboard' && (
            <Dashboard
              tasks={tracker.tasks}
              habits={tracker.habits}
              projects={tracker.projects}
              completedTasksCount={tracker.completedTasksCount}
              openTasksCount={tracker.openTasksCount}
              habitsDoneCount={tracker.habitsDoneCount}
              maxStreak={tracker.maxStreak}
              avgGoalProgress={tracker.avgGoalProgress}
              totalExpense={tracker.totalExpense}
              balance={tracker.balance}
              toggleHabit={tracker.toggleHabit}
              toggleTaskDone={tracker.toggleTaskDone}
              setActiveTab={setActiveTab}
              askAiAbout={askAiAbout}
            />
          )}

          {activeTab === 'ai' && (
            <AiCopilot
              aiChats={tracker.aiChats}
              activeChat={tracker.activeChat}
              setActiveChatId={tracker.setActiveChatId}
              aiMode={tracker.aiMode}
              setAiMode={tracker.setAiMode}
              createNewChat={tracker.createNewChat}
              chatProps={chatProps}
            />
          )}

          {activeTab === 'tasks' && (
            <Tasks
              tasks={tracker.tasks}
              projects={tracker.projects}
              cycleTaskStatus={tracker.cycleTaskStatus}
              setTaskStatus={tracker.setTaskStatus}
              deleteTask={tracker.deleteTask}
            />
          )}

          {activeTab === 'habits' && (
            <Habits
              habits={tracker.habits}
              toggleHabit={tracker.toggleHabit}
              addHabit={tracker.addHabit}
              deleteHabit={tracker.deleteHabit}
              mood={tracker.mood}
              setMood={tracker.setMood}
              journal={tracker.journal}
              setJournal={tracker.setJournal}
              showToast={tracker.showToast}
            />
          )}

          {activeTab === 'projects' && (
            <Projects
              projects={tracker.projects}
              goals={tracker.goals}
              getProjectStats={tracker.getProjectStats}
              addProject={tracker.addProject}
              deleteProject={tracker.deleteProject}
              askAiAbout={askAiAbout}
            />
          )}

          {activeTab === 'goals' && (
            <Goals
              goals={tracker.goals}
              addGoal={tracker.addGoal}
              updateGoalProgress={tracker.updateGoalProgress}
              deleteGoal={tracker.deleteGoal}
              askAiAbout={askAiAbout}
            />
          )}

          {activeTab === 'finance' && (
            <Finance
              finance={tracker.finance}
              totalIncome={tracker.totalIncome}
              totalExpense={tracker.totalExpense}
              balance={tracker.balance}
              addFinance={tracker.addFinance}
              deleteFinance={tracker.deleteFinance}
            />
          )}

          {activeTab === 'vault' && (
            <Vault vault={tracker.vault} deleteVaultItem={tracker.deleteVaultItem} />
          )}
        </main>
      </div>

      <AiDrawer
        open={aiDrawerOpen}
        onClose={() => setAiDrawerOpen(false)}
        onExpandFull={() => {
          setActiveTab('ai');
          setAiDrawerOpen(false);
        }}
        chatProps={chatProps}
      />

      <QuickCaptureModal
        open={captureOpen}
        onClose={() => setCaptureOpen(false)}
        projects={tracker.projects}
        onAddTask={tracker.addTask}
        onAddHabit={tracker.addHabit}
        onSaveVault={tracker.saveToVault}
      />

      {tracker.toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-slate-900 border border-emerald-500/40 text-xs text-emerald-300 shadow-xl">
          {tracker.toast}
        </div>
      )}
    </div>
  );
}
