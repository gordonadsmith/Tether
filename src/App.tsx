import { useState, useCallback, useEffect, useRef } from "react";
import { Home, Brain, CalendarDays, Timer, Trophy, Flame, Star } from "lucide-react";
import type { Tab, TimeBlock } from "./types";
import { styles } from "./styles";
import { useTasks } from "./hooks/useTasks";
import { usePomodoro } from "./hooks/usePomodoro";
import { useRewards } from "./hooks/useRewards";
import { useGoogleCalendar } from "./hooks/useGoogleCalendar";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useStreak } from "./hooks/useStreak";
import { useUserProfile } from "./hooks/useUserProfile";
import { TetherLogo } from "./components/Icons";
import { Dashboard } from "./components/Dashboard";
import { BrainDump } from "./components/BrainDump";
import { Schedule } from "./components/Schedule";
import { Focus } from "./components/Focus";
import { Rewards } from "./components/Rewards";
import { MorningWelcome } from "./components/MorningWelcome";
import { Onboarding } from "./components/Onboarding";

const getToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export default function TetherApp() {
  const [tab, setTab] = useState<Tab>("dashboard");
  const today = getToday();

  // ── 1. ALL HOOKS MUST BE DECLARED FIRST ──

  const userProfile = useUserProfile();
  const streakHook = useStreak();
  
  // Track if the user dismissed the welcome screen THIS session (resets on refresh/re-open)
  const [sessionWelcomeDismissed, setSessionWelcomeDismissed] = useState(false);

  const {
    tasks, activeTasks, doneTasks, totalPoints,
    addTask, completeTask: rawComplete, uncompleteTask,
    addSubtask, toggleSubtask, incrementPomodoro,
  } = useTasks();

  const completeTask = useCallback((id: string) => {
    rawComplete(id);
    streakHook.recordActivity();
  }, [rawComplete, streakHook.recordActivity]);

  const [focusTaskId, setFocusTaskId] = useLocalStorage<string | null>("tether:focusTaskId", null);
  const focusTask = tasks.find(t => t.id === focusTaskId) || null;

  const pomo = usePomodoro({
    onWorkComplete: useCallback(() => {
      if (focusTaskId) incrementPomodoro(focusTaskId);
    }, [focusTaskId, incrementPomodoro]),
  });

  const [timeBlocks, setTimeBlocks] = useLocalStorage<TimeBlock[]>("tether:timeBlocks", []);
  const sortedBlocks = [...timeBlocks].sort((a, b) => (a.startHour * 60 + a.startMin) - (b.startHour * 60 + b.startMin));
  const scheduledIds = new Set(timeBlocks.filter(b => b.taskId).map(b => b.taskId));
  const unscheduledTasks = activeTasks.filter(t => !scheduledIds.has(t.id));

  const rewardHook = useRewards(totalPoints);
  const availablePoints = totalPoints - rewardHook.spentPoints;

  const gcal = useGoogleCalendar();

  const [dumpLog, setDumpLog] = useLocalStorage<{ date: string; count: number }>("tether:dumpLog", { date: "", count: 0 });
  const dumpsToday = dumpLog.date === today ? dumpLog.count : 0;

  const recordDump = useCallback(() => {
    const t = getToday();
    setDumpLog(prev => prev.date === t
      ? { date: t, count: prev.count + 1 }
      : { date: t, count: 1 }
    );
  }, [setDumpLog]);

  const [pointsAnim, setPointsAnim] = useState(false);
  const prevPoints = useRef(availablePoints);
  useEffect(() => {
    if (availablePoints > prevPoints.current) {
      setPointsAnim(true);
      const t = setTimeout(() => setPointsAnim(false), 600);
      return () => clearTimeout(t);
    }
    prevPoints.current = availablePoints;
  }, [availablePoints]);

  const scheduleFromTask = useCallback(() => { setTab("timeblock"); }, []);

  const handleStartFiveMin = useCallback((taskId: string) => {
    setFocusTaskId(taskId);
    pomo.startFiveMin();
    setTab("focus");
  }, [setFocusTaskId, pomo]);

  const dismissMorning = useCallback(() => {
    setSessionWelcomeDismissed(true);
  }, []);

  // Derived state: Show if not a new user and hasn't been dismissed this session
  const showMorning = !userProfile.isNewUser && !sessionWelcomeDismissed;

  const tabItems: { key: Tab; Icon: React.ComponentType<any>; label: string }[] = [
    { key: "dashboard", Icon: Home, label: "Home" },
    { key: "braindump", Icon: Brain, label: "Dump" },
    { key: "timeblock", Icon: CalendarDays, label: "Schedule" },
    { key: "focus", Icon: Timer, label: "Focus" },
    { key: "rewards", Icon: Trophy, label: "Rewards" },
  ];

  // ── 2. CONDITIONAL RENDERS CAN SAFELY HAPPEN NOW ──

  if (userProfile.isNewUser) {
    return (
      <>
        <style>{styles}</style>
        <Onboarding
          name={userProfile.profile.name}
          goals={userProfile.profile.goals}
          onSetName={userProfile.setName}
          onSetGoals={userProfile.setGoals}
          onComplete={() => {
            setSessionWelcomeDismissed(true); // Skip welcome overlay right after onboarding
            userProfile.completeOnboarding();
          }}
        />
      </>
    );
  }

  // ── 3. MAIN APP RENDER ──

  return (
    <>
      <style>{styles}</style>

      {showMorning && (
        <MorningWelcome
          streak={streakHook.current}
          activeTasks={activeTasks.length}
          userName={userProfile.profile.name}
          onBrainDump={() => { dismissMorning(); setTab("braindump"); }}
          onDashboard={dismissMorning}
        />
      )}

      <div className="app">
        <div className="header">
          <TetherLogo />
          <div className="header-pills">
            <div className="pill pill-streak"><Flame size={14} strokeWidth={2.5} /> {streakHook.current}d</div>
            <div className={`pill pill-points ${pointsAnim ? "anim-earned" : ""}`}><Star size={14} strokeWidth={2.5} /> {availablePoints}</div>
          </div>
        </div>

        <div className="content">
          {tab === "dashboard" && (
            <Dashboard
              tasks={tasks} activeTasks={activeTasks} doneTasks={doneTasks}
              pomoCount={pomo.count} availablePoints={availablePoints}
              scheduledIds={scheduledIds} setTab={setTab}
              addTask={addTask} completeTask={completeTask} uncompleteTask={uncompleteTask}
              addSubtask={addSubtask} toggleSubtask={toggleSubtask}
              scheduleFromTask={scheduleFromTask}
              streak={streakHook.current} longestStreak={streakHook.longest}
              isActiveToday={streakHook.isActiveToday}
              onStartFiveMin={handleStartFiveMin}
              dumpsToday={dumpsToday}
              userName={userProfile.profile.name}
            />
          )}

          {tab === "braindump" && (
            <BrainDump
              addTask={addTask}
              onDumpComplete={recordDump}
              onStartFocus={() => setTab("focus")}
              onGoHome={() => setTab("dashboard")}
            />
          )}

          {tab === "timeblock" && (
            <Schedule
              activeTasks={activeTasks} tasks={tasks}
              timeBlocks={timeBlocks} setTimeBlocks={setTimeBlocks}
              unscheduledTasks={unscheduledTasks} sortedBlocks={sortedBlocks}
              calendarEvents={gcal.events} allDayEvents={gcal.allDayEvents}
              calConnected={gcal.connected} calLoading={gcal.loading}
              calError={gcal.error} calAvailable={gcal.available}
              calConnect={gcal.connect} calDisconnect={gcal.disconnect}
              calRefresh={gcal.refresh} calMissingConfig={gcal.missingConfig}
            />
          )}

          {tab === "focus" && (
            <Focus
              activeTasks={activeTasks}
              focusTaskId={focusTaskId} focusTask={focusTask}
              setFocusTaskId={setFocusTaskId}
              pomoTime={pomo.time} pomoRunning={pomo.running}
              pomoCount={pomo.count} pomoPct={pomo.progress}
              phaseColor={pomo.phaseColor} phaseLabel={pomo.phaseLabel}
              onToggle={pomo.toggle} onReset={pomo.reset} onSkip={pomo.skip}
              addSubtask={addSubtask} toggleSubtask={toggleSubtask}
              completeTask={completeTask}
              fiveMinDone={pomo.fiveMinDone}
              onContinueFull={pomo.continueFull}
              onDismissFiveMin={pomo.dismissFiveMin}
            />
          )}

          {tab === "rewards" && (
            <Rewards
              availablePoints={availablePoints}
              totalPoints={totalPoints}
              spentPoints={rewardHook.spentPoints}
              rewards={rewardHook.rewards}
              editingId={rewardHook.editingId} editCost={rewardHook.editCost} setEditCost={rewardHook.setEditCost}
              showForm={rewardHook.showForm} setShowForm={rewardHook.setShowForm}
              newName={rewardHook.newName} setNewName={rewardHook.setNewName}
              newCost={rewardHook.newCost} setNewCost={rewardHook.setNewCost}
              newIcon={rewardHook.newIcon} setNewIcon={rewardHook.setNewIcon}
              claim={rewardHook.claim} resetClaim={rewardHook.resetClaim}
              remove={rewardHook.remove} startEdit={rewardHook.startEdit}
              saveEdit={rewardHook.saveEdit} addCustom={rewardHook.addCustom}
            />
          )}
        </div>

        <div className="tab-bar">
          {tabItems.map(({ key, Icon, label }) => (
            <button key={key} className={`tab-btn ${tab === key ? "active" : ""}`} onClick={() => setTab(key)}>
              <span className="tab-icon"><Icon size={22} strokeWidth={tab === key ? 2.2 : 1.8} /></span>
              {label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}