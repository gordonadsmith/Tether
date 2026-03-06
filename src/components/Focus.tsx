import { useState } from "react";
import {
  Timer, Target, FileText, RotateCcw, Pause, Play, SkipForward,
  ArrowLeft, Plus, Check, ListChecks, CheckCircle2,
} from "lucide-react";
import type { Task } from "../types";
import { CATEGORIES } from "../constants";
import { fmtTime } from "../utils";
import { PIco } from "./Icons";

interface FocusProps {
  activeTasks: Task[];
  focusTaskId: string | null;
  focusTask: Task | null;
  setFocusTaskId: (id: string | null) => void;
  // Pomodoro
  pomoTime: number;
  pomoRunning: boolean;
  pomoCount: number;
  pomoPct: number;
  phaseColor: string;
  phaseLabel: string;
  onToggle: () => void;
  onReset: () => void;
  onSkip: () => void;
  // Task actions
  addSubtask: (taskId: string, text: string) => void;
  toggleSubtask: (taskId: string, subId: string) => void;
  completeTask: (id: string) => void;
}

export const Focus = ({
  activeTasks, focusTaskId, focusTask, setFocusTaskId,
  pomoTime, pomoRunning, pomoCount, pomoPct, phaseColor, phaseLabel,
  onToggle, onReset, onSkip,
  addSubtask, toggleSubtask, completeTask,
}: FocusProps) => {
  const [newStep, setNewStep] = useState("");

  const circ = 2 * Math.PI * 100;
  const dashOff = circ - (pomoPct / 100) * circ;

  const handleAddStep = () => {
    if (!newStep.trim() || !focusTaskId) return;
    addSubtask(focusTaskId, newStep);
    setNewStep("");
  };

  const handleComplete = () => {
    if (!focusTaskId) return;
    completeTask(focusTaskId);
    setFocusTaskId(null);
    onReset();
    setNewStep("");
  };

  const handleSwitch = () => {
    setFocusTaskId(null);
    onReset();
    setNewStep("");
  };

  // ── Task picker ──
  if (!focusTaskId) return (
    <div>
      <div className="section-title">Pick a task to focus on</div>
      {activeTasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon"><FileText size={36} strokeWidth={1.5} /></div>
          <div className="empty-state-text">Add tasks first via Brain Dump or Dashboard</div>
        </div>
      ) : activeTasks.map(t => (
        <div key={t.id} className="card" style={{ cursor: "pointer" }} onClick={() => setFocusTaskId(t.id)}>
          <div className="task-card">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 28 }}>
              <PIco p={t.priority} size={18} />
            </div>
            <div className="task-content">
              <div className="task-text">{t.text}</div>
              <div className="task-meta">
                <span className="badge" style={{ background: (CATEGORIES[t.category] || CATEGORIES.work).bg, color: (CATEGORIES[t.category] || CATEGORIES.work).color }}>
                  {(CATEGORIES[t.category] || CATEGORIES.work).label}
                </span>
                <span className="badge" style={{ background: "var(--accent-bg)", color: "var(--accent)" }}>
                  <Timer size={10} strokeWidth={2.5} /> {t.pomodorosCompleted}/{t.pomodorosEstimate}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  // ── Active focus session ──
  return (
    <div>
      <div className="focus-task-card">
        <div className="focus-task-label"><Target size={13} strokeWidth={2.5} /> Currently Working On</div>
        <div className="focus-task-name">{focusTask?.text}</div>
      </div>

      {/* Timer Ring */}
      <div className="pomo-ring">
        <svg className="ring-svg" width="240" height="240" viewBox="0 0 240 240">
          <circle cx="120" cy="120" r="100" fill="none" stroke="var(--border)" strokeWidth="8" />
          <circle cx="120" cy="120" r="100" fill="none" stroke={phaseColor} strokeWidth="8"
            strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={dashOff}
            style={{ transition: "stroke-dashoffset 1s linear" }} />
        </svg>
        <div className="time-display">
          <div className="pomo-time" style={{ color: phaseColor }}>{fmtTime(pomoTime)}</div>
          <div className="pomo-label">{phaseLabel}</div>
        </div>
      </div>

      <div className="pomo-dots">
        {[0, 1, 2, 3].map(i => <div key={i} className={`pomo-dot ${i < pomoCount % 4 ? "filled" : ""}`} />)}
      </div>

      <div className="pomo-controls">
        <button className="btn btn-secondary" onClick={onReset}><RotateCcw size={15} /> Reset</button>
        <button className="btn btn-primary" style={{ minWidth: 110 }} onClick={onToggle}>
          {pomoRunning ? <><Pause size={15} /> Pause</> : <><Play size={15} /> Start</>}
        </button>
        <button className="btn btn-secondary" onClick={onSkip}><SkipForward size={15} /> Skip</button>
      </div>

      {/* Steps Breakdown */}
      {focusTask && (
        <div className="focus-steps-section">
          <div className="focus-steps-header">
            <div className="focus-steps-title"><ListChecks size={16} strokeWidth={2.2} /> Steps</div>
            {focusTask.subtasks.length > 0 && (
              <div className="focus-steps-progress">
                <span className="done-count">{focusTask.subtasks.filter(s => s.done).length}</span>/{focusTask.subtasks.length}
              </div>
            )}
          </div>

          {focusTask.subtasks.length > 0 ? (
            <>
              {focusTask.subtasks.map(sub => (
                <div className="subtask-item" key={sub.id} style={{ padding: "6px 0" }}>
                  <button className={`subtask-check ${sub.done ? "done" : ""}`} onClick={() => toggleSubtask(focusTask.id, sub.id)}>
                    {sub.done && <Check size={10} strokeWidth={3} />}
                  </button>
                  <span style={sub.done ? { textDecoration: "line-through", opacity: 0.5 } : {}}>{sub.text}</span>
                </div>
              ))}
              <div className="progress-bar-bg" style={{ marginTop: 8, marginBottom: 8 }}>
                <div className="progress-bar-fill" style={{ width: `${(focusTask.subtasks.filter(s => s.done).length / focusTask.subtasks.length) * 100}%`, background: "var(--success)" }} />
              </div>
            </>
          ) : (
            <p style={{ fontSize: 12, color: "var(--text-3)", marginBottom: 10, lineHeight: 1.4 }}>
              Break this task into smaller steps to make it easier to work through.
            </p>
          )}

          <div className="subtask-input-row">
            <input
              placeholder={focusTask.subtasks.length === 0 ? "Add your first step..." : "Add another step..."}
              value={newStep} onChange={e => setNewStep(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") handleAddStep(); }}
              style={{ fontSize: 13, padding: "8px 12px" }}
            />
            <button className="btn btn-primary btn-sm" onClick={handleAddStep}><Plus size={14} /></button>
          </div>
        </div>
      )}

      {/* Actions */}
      <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
        <button className="focus-complete-btn" onClick={handleComplete}>
          <CheckCircle2 size={18} strokeWidth={2.2} /> Complete Task
        </button>
      </div>
      <button className="btn-ghost" style={{ marginTop: 12, display: "flex", width: "100%", justifyContent: "center" }} onClick={handleSwitch}>
        <ArrowLeft size={14} /> Switch Task
      </button>
    </div>
  );
};
