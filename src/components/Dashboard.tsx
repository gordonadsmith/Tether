import { useState } from "react";
import { Check, Timer, Star, Plus, Send, Brain, ArrowRight } from "lucide-react";
import type { Task, Priority, Tab } from "../types";
import { CATEGORIES, PRI } from "../constants";
import { PIco } from "./Icons";
import { TaskCard } from "./TaskCard";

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
}

export const Dashboard = ({
  tasks, activeTasks, doneTasks, pomoCount, availablePoints, scheduledIds,
  setTab, addTask, completeTask, uncompleteTask, addSubtask, toggleSubtask, scheduleFromTask,
}: DashboardProps) => {
  const [quickText, setQuickText]     = useState("");
  const [quickCat, setQuickCat]       = useState("work");
  const [showCat, setShowCat]         = useState(false);
  const [quickPri, setQuickPri]       = useState<Priority>("unset");
  const [showPri, setShowPri]         = useState(false);

  const quickAdd = () => {
    if (!quickText.trim()) return;
    addTask(quickText.trim(), quickPri, quickCat);
    setQuickText(""); setShowCat(false); setShowPri(false);
  };

  const hasAny = tasks.length > 0;
  const h = new Date().getHours();
  const greeting = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";

  return (
    <div>
      {/* Welcome Hero */}
      <div className="welcome-card">
        <svg style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 20, opacity: 0.06 }} viewBox="0 0 480 20" preserveAspectRatio="none">
          <path d="M0,10 Q60,0 120,10 T240,10 T360,10 T480,10 L480,20 L0,20 Z" fill="var(--accent)" />
        </svg>
        <div className="welcome-greeting">{greeting}!</div>
        <div className="welcome-sub">
          {!hasAny ? "Ready to take control of your day? Start by getting everything out of your head."
            : activeTasks.length === 0 ? "All caught up — you've crushed it today!"
            : `You have ${activeTasks.length} task${activeTasks.length !== 1 ? "s" : ""} to tackle. You've got this.`}
        </div>
      </div>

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

      {/* Stats */}
      {hasAny && (
        <div className="stats-row">
          <div className="stat-mini"><Check size={16} color="var(--success)" strokeWidth={2.5} /><div><div className="stat-mini-value" style={{ color: "var(--success)" }}>{doneTasks.length}</div><div className="stat-mini-label">Done</div></div></div>
          <div className="stat-mini"><Timer size={16} color="var(--warning)" strokeWidth={2.5} /><div><div className="stat-mini-value" style={{ color: "var(--warning)" }}>{pomoCount}</div><div className="stat-mini-label">Pomos</div></div></div>
          <div className="stat-mini"><Star size={16} color="var(--accent)" strokeWidth={2.5} /><div><div className="stat-mini-value" style={{ color: "var(--accent)" }}>{availablePoints}</div><div className="stat-mini-label">Points</div></div></div>
        </div>
      )}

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
