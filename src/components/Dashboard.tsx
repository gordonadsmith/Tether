import { useState, useMemo } from "react";
import { Check, Timer, Star, Plus, Send, Brain, ArrowRight, Play } from "lucide-react";
import type { Task, Priority, Tab } from "../types";
import { CATEGORIES, PRI } from "../constants";
import { PIco } from "./Icons";
import { TaskCard } from "./TaskCard";
import { DailyRing } from "./DailyRing";

interface DashboardProps {
  tasks: Task[];
  activeTasks: Task[];
  doneTasks: Task[];
  pomoCount: number;
  availablePoints: number;
  scheduledIds: Set<string | undefined>;
  setTab: (tab: Tab) => void;
  addTask: (text: string, priority: Priority, category?: string) => void;
  completeTask: (id: string) => void;
  uncompleteTask: (id: string) => void;
  addSubtask: (taskId: string, text: string) => void;
  toggleSubtask: (taskId: string, subId: string) => void;
  scheduleFromTask: (task: Task) => void;
  // Streak
  streak: number;
  longestStreak: number;
  isActiveToday: boolean;
  // Just 5 min
  onStartFiveMin: (taskId: string) => void;
  // Brain dumps today
  dumpsToday: number;
  // User name
  userName: string;
}

export const Dashboard = ({
  tasks, activeTasks, doneTasks, pomoCount, availablePoints, scheduledIds,
  setTab, addTask, completeTask, uncompleteTask, addSubtask, toggleSubtask, scheduleFromTask,
  streak, longestStreak, isActiveToday, onStartFiveMin, dumpsToday, userName,
}: DashboardProps) => {
  const [quickText, setQuickText] = useState("");
  const [quickCat, setQuickCat]   = useState("work");
  const [showCat, setShowCat]     = useState(false);
  const [quickPri, setQuickPri]   = useState<Priority>("unset");
  const [showPri, setShowPri]     = useState(false);

  const quickAdd = () => {
    if (!quickText.trim()) return;
    addTask(quickText.trim(), quickPri, quickCat);
    setQuickText(""); setShowCat(false); setShowPri(false);
  };

  const hasAny = tasks.length > 0;

  // Compute daily progress numbers
  const todayStart = useMemo(() => {
    const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime();
  }, []);

  const todayDone = doneTasks.filter(t => t.createdAt >= todayStart || t.status === "done").length;

  // Pick the smallest/easiest task for "Just 5 min" — low friction to start
  const easyOrder: Priority[] = ["small", "unset", "medium", "big"];
  const easyTask = useMemo(() => {
    for (const p of easyOrder) {
      const found = activeTasks.find(t => t.priority === p);
      if (found) return found;
    }
    return activeTasks[0] || null;
  }, [activeTasks]);

  const h = new Date().getHours();
  const greeting = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  const displayGreeting = userName ? `${greeting}, ${userName}!` : `${greeting}!`;

  return (
    <div>
      {/* Greeting */}
      <div style={{ marginBottom: 4, padding: "0 2px" }}>
        <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.3px", color: "var(--text)" }}>{displayGreeting}</div>
      </div>

      {/* Daily Progress Ring */}
      <DailyRing
        tasksCompleted={todayDone}
        taskGoal={Math.max(activeTasks.length + todayDone, 3)}
        pomosCompleted={pomoCount}
        pomoGoal={2}
        dumpsCompleted={dumpsToday}
        dumpGoal={1}
        streak={streak}
        longestStreak={longestStreak}
        isActiveToday={isActiveToday}
      />

      {/* "Just 5 Minutes" Quick Start — picks smallest task */}
      {easyTask && (
        <button className="just5-btn" onClick={() => onStartFiveMin(easyTask.id)}>
          <div className="just5-icon"><Play size={18} fill="white" /></div>
          <div>
            <div className="just5-title">Just 5 minutes</div>
            <div className="just5-desc">Start with something small — momentum builds fast</div>
            <div className="just5-task">{easyTask.text}</div>
          </div>
        </button>
      )}

      {/* Quick Add */}
      <div className="quick-add-bar">
        <div className="quick-add-input-wrap">
          <input placeholder="Quick add a task..." value={quickText} onChange={e => setQuickText(e.target.value)} onKeyDown={e => { if (e.key === "Enter") quickAdd(); }} />
          <button className={`quick-add-send ${quickText.trim() ? "has-text" : ""}`} onClick={quickAdd}><Send size={15} /></button>
        </div>
        <button className="quick-opt-btn" onClick={() => { setShowPri(!showPri); setShowCat(false); }} style={{ borderColor: PRI[quickPri].color }} title="Priority">
          <PIco p={quickPri} size={16} />
        </button>
        <button className="quick-opt-btn" onClick={() => { setShowCat(!showCat); setShowPri(false); }} style={{ borderColor: CATEGORIES[quickCat].color }} title="Category">
          <span className="category-dot" style={{ background: CATEGORIES[quickCat].color, width: 12, height: 12 }} />
        </button>
      </div>

      {showPri && (
        <div className="quick-dropdown">
          <span className="quick-dropdown-label">Priority:</span>
          {(["big", "medium", "small", "unset"] as Priority[]).map(p => (
            <button key={p} className="quick-chip"
              style={{ background: quickPri === p ? PRI[p].color : PRI[p].color + "12", color: quickPri === p ? "white" : PRI[p].color, borderColor: PRI[p].color }}
              onClick={() => { setQuickPri(p); setShowPri(false); }}>
              <PIco p={p} size={11} /> {PRI[p].label}
            </button>
          ))}
        </div>
      )}
      {showCat && (
        <div className="quick-dropdown">
          {Object.entries(CATEGORIES).filter(([k]) => k !== "break").map(([key, cat]) => (
            <button key={key} className="quick-chip"
              style={{ background: quickCat === key ? cat.color : cat.bg, color: quickCat === key ? "white" : cat.color, borderColor: cat.color }}
              onClick={() => { setQuickCat(key); setShowCat(false); }}>
              {cat.label}
            </button>
          ))}
        </div>
      )}

      {/* Action Cards */}
      <div className="action-cards">
        <div className="action-card" onClick={() => setTab("braindump")}>
          <div className="action-card-icon" style={{ background: "#F1EEFF" }}><Brain size={20} color="#7C5CE6" strokeWidth={2} /></div>
          <div className="action-card-title">Brain Dump</div>
          <div className="action-card-desc">{!hasAny ? "Get everything out of your head and prioritize" : "Dump more thoughts and sort them"}</div>
          <div className="action-card-arrow" style={{ color: "#7C5CE6" }}>Start <ArrowRight size={12} /></div>
        </div>
        <div className="action-card" onClick={() => setTab("focus")}>
          <div className="action-card-icon" style={{ background: "var(--accent-bg)" }}><Timer size={20} color="var(--accent)" strokeWidth={2} /></div>
          <div className="action-card-title">Focus Session</div>
          <div className="action-card-desc">{activeTasks.length > 0 ? "Pick a task and start a Pomodoro" : "Add tasks first, then focus on them"}</div>
          <div className="action-card-arrow" style={{ color: "var(--accent)" }}>{activeTasks.length > 0 ? "Go" : "Soon"} <ArrowRight size={12} /></div>
        </div>
      </div>

      {/* Task Lists */}
      {activeTasks.length > 0 && (
        <>
          <div className="section-title">Active Tasks</div>
          {activeTasks.map(t => (
            <TaskCard key={t.id} task={t} isScheduled={scheduledIds.has(t.id)}
              onComplete={completeTask} onUncomplete={uncompleteTask}
              onAddSubtask={addSubtask} onToggleSubtask={toggleSubtask}
              onSchedule={task => { scheduleFromTask(task); setTab("timeblock"); }} />
          ))}
        </>
      )}
      {doneTasks.length > 0 && (
        <>
          <div className="section-title" style={{ color: "var(--text-3)" }}>Done ({doneTasks.length})</div>
          {doneTasks.slice(0, 3).map(t => (
            <TaskCard key={t.id} task={t} showExpand={false} isScheduled={false}
              onComplete={completeTask} onUncomplete={uncompleteTask}
              onAddSubtask={addSubtask} onToggleSubtask={toggleSubtask}
              onSchedule={() => {}} />
          ))}
        </>
      )}
    </div>
  );
};
