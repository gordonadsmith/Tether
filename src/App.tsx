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
import { TetherLogo } from "./components/Icons";
import { Dashboard } from "./components/Dashboard";
import { BrainDump } from "./components/BrainDump";
import { Schedule } from "./components/Schedule";
import { Focus } from "./components/Focus";
import { Rewards } from "./components/Rewards";
import { MorningWelcome } from "./components/MorningWelcome";

export default function TetherApp() {
  const [tab, setTab] = useState<Tab>("dashboard");

  // ── Core hooks ──
  const {
    tasks, activeTasks, doneTasks, totalPoints,
    addTask, completeTask: rawComplete, uncompleteTask,
    addSubtask, toggleSubtask, incrementPomodoro,
  } = useTasks();

  const streakHook = useStreak();

  // Wrap completeTask to also record streak activity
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

  const rewardHook = useRewards(totalPoints - 0); // spentPoints tracked inside hook
  const availablePoints = totalPoints - rewardHook.spentPoints;

  // ── Google Calendar ──
  const gcal = useGoogleCalendar();

  // ── Points animation ──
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

  // ── Shared schedule helper ──
  const scheduleFromTask = useCallback((task: typeof tasks[0]) => {
    // This is handled inside Schedule component now,
    // but we expose it for Dashboard's task cards
    setTab("timeblock");
  }, []);

  // ── "Just 5 minutes" handler ──
  const handleStartFiveMin = useCallback((taskId: string) => {
    setFocusTaskId(taskId);
    pomo.startFiveMin();
    setTab("focus");
  }, [setFocusTaskId, pomo]);

  // ── Morning welcome ──
  const [lastWelcomeDate, setLastWelcomeDate] = useLocalStorage<string>("tether:lastWelcomeDate", "");
  const todayStr = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  const [showMorning, setShowMorning] = useState(() => lastWelcomeDate !== todayStr);

  // ── Brain dump tracking ──
  const [dumpLog, setDumpLog] = useLocalStorage<{ date: string; count: number }>("tether:dumpLog", { date: "", count: 0 });
  const dumpsToday = dumpLog.date === todayStr ? dumpLog.count : 0;

  const recordDump = useCallback(() => {
    setDumpLog(prev => prev.date === todayStr
      ? { date: todayStr, count: prev.count + 1 }
      : { date: todayStr, count: 1 }
    );
  }, [todayStr, setDumpLog]);

  const dismissMorning = useCallback(() => {
    setLastWelcomeDate(todayStr);
    setShowMorning(false);
  }, [todayStr, setLastWelcomeDate]);

  const handleMorningDump = useCallback(() => {
    dismissMorning();
    setTab("braindump");
  }, [dismissMorning]);

  const handleMorningSkip = useCallback(() => {
    dismissMorning();
  }, [dismissMorning]);

  // ── Tab config ──
  const tabItems: { key: Tab; Icon: React.ComponentType<any>; label: string }[] = [
    { key: "dashboard", Icon: Home,         label: "Home" },
    { key: "braindump", Icon: Brain,        label: "Dump" },
    { key: "timeblock", Icon: CalendarDays, label: "Schedule" },
    { key: "focus",     Icon: Timer,        label: "Focus" },
    { key: "rewards",   Icon: Trophy,       label: "Rewards" },
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        {/* Morning Welcome Overlay */}
        {showMorning && (
          <MorningWelcome
            streak={streakHook.current}
            activeTasks={activeTasks.length}
            onStartDump={handleMorningDump}
            onSkip={handleMorningSkip}
          />
        )}

        {/* Header */}
        <div className="header">
          <TetherLogo />
          <div className="header-pills">
            <div className="pill pill-streak"><Flame size={14} strokeWidth={2.5} /> {streakHook.current}d</div>
            <div className={`pill pill-points ${pointsAnim ? "anim-earned" : ""}`}><Star size={14} strokeWidth={2.5} /> {availablePoints}</div>
          </div>
        </div>

        {/* Content */}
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

        {/* Tab Bar */}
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
