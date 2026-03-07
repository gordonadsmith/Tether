import { useState, useCallback } from "react";
import {
  Timer, Target, FileText, RotateCcw, Pause, Play, SkipForward,
  ArrowLeft, Plus, Check, ListChecks, CheckCircle2, Sparkles, Rocket,
} from "lucide-react";
import type { Task } from "../types";
import { CATEGORIES } from "../constants";
import { fmtTime, sounds } from "../utils";
import { PIco } from "./Icons";

interface FocusProps {
  activeTasks: Task[];
  focusTaskId: string | null;
  focusTask: Task | null;
  setFocusTaskId: (id: string | null) => void;
  pomoTime: number;
  pomoRunning: boolean;
  pomoCount: number;
  pomoPct: number;
  phaseColor: string;
  phaseLabel: string;
  onToggle: () => void;
  onReset: () => void;
  onSkip: () => void;
  addSubtask: (taskId: string, text: string) => void;
  toggleSubtask: (taskId: string, subId: string) => void;
  completeTask: (id: string) => void;
  // 5-min quick start
  fiveMinDone: boolean;
  onContinueFull: () => void;
  onDismissFiveMin: () => void;
}

export const Focus = ({
  activeTasks, focusTaskId, focusTask, setFocusTaskId,
  pomoTime, pomoRunning, pomoCount, pomoPct, phaseColor, phaseLabel,
  onToggle, onReset, onSkip,
  addSubtask, toggleSubtask, completeTask,
  fiveMinDone, onContinueFull, onDismissFiveMin,
}: FocusProps) => {
  const [newStep, setNewStep] = useState("");
  const [animatedSubs, setAnimatedSubs] = useState<Set<string>>(new Set());
  const [animatedSubRows, setAnimatedSubRows] = useState<Set<string>>(new Set());
  const [completeAnim, setCompleteAnim] = useState(false);
  const [showTaskPicker, setShowTaskPicker] = useState(false);

  const circ = 2 * Math.PI * 100;
  const dashOff = circ - (pomoPct / 100) * circ;

  const handleToggleSub = useCallback((subId: string, wasDone: boolean) => {
    if (!focusTaskId) return;

    if (!wasDone) {
      sounds.pop();
      // Step 1: Add animation classes FIRST
      setAnimatedSubs(prev => new Set(prev).add(subId));
      setAnimatedSubRows(prev => new Set(prev).add(subId));

      // Step 2: Toggle data on next frame so browser paints animation start
      requestAnimationFrame(() => {
        toggleSubtask(focusTaskId, subId);
      });

      // Step 3: Clean up
      setTimeout(() => {
        setAnimatedSubs(prev => { const n = new Set(prev); n.delete(subId); return n; });
        setAnimatedSubRows(prev => { const n = new Set(prev); n.delete(subId); return n; });
      }, 500);
    } else {
      toggleSubtask(focusTaskId, subId);
    }
  }, [focusTaskId, toggleSubtask]);

  const handleAddStep = () => {
    if (!newStep.trim() || !focusTaskId) return;
    addSubtask(focusTaskId, newStep);
    setNewStep("");
  };

  const handleComplete = () => {
    if (!focusTaskId) return;
    sounds.done();
    setCompleteAnim(true);
    // Delay actual completion so animation plays
    setTimeout(() => {
      completeTask(focusTaskId);
      setFocusTaskId(null);
      onReset();
      setNewStep("");
      setCompleteAnim(false);
    }, 600);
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
        <button className="btn btn-primary" style={{ minWidth: 110 }} onClick={() => {
          if (!pomoRunning) sounds.start();
          onToggle();
        }}>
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
              {focusTask.subtasks.map(sub => {
                const isPopping = animatedSubs.has(sub.id);
                const isRowLit = animatedSubRows.has(sub.id);
                return (
                  <div className={`subtask-item ${isRowLit ? "anim-row-flash" : ""}`} key={sub.id} style={{ padding: "6px 0" }}>
                    <button
                      className={`subtask-check ${sub.done ? "done" : ""} ${isPopping ? "anim-pop" : ""}`}
                      onClick={() => handleToggleSub(sub.id, sub.done)}
                    >
                      {sub.done && <Check size={10} strokeWidth={3} />}
                    </button>
                    <span className={sub.done && !isPopping ? "subtask-text-done" : ""}>{sub.text}</span>
                  </div>
                );
              })}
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
        <button
          className={`focus-complete-btn ${completeAnim ? "anim-done" : ""}`}
          onClick={handleComplete}
        >
          <CheckCircle2 size={18} strokeWidth={2.2} /> {completeAnim ? "Done!" : "Complete Task"}
        </button>
      </div>
      <button className="btn-ghost" style={{ marginTop: 12, display: "flex", width: "100%", justifyContent: "center" }} onClick={handleSwitch}>
        <ArrowLeft size={14} /> Switch Task
      </button>

      {/* 5-Minute Quick Start Completion Prompt */}
      {fiveMinDone && (
        <div className="modal-overlay" onClick={() => { onDismissFiveMin(); setShowTaskPicker(false); }}>
          <div className="fivemin-modal" onClick={e => e.stopPropagation()}>
            {!showTaskPicker ? (
              <>
                <div className="fivemin-celebration">
                  <div className="fivemin-sparkle"><Sparkles size={32} strokeWidth={1.8} /></div>
                </div>
                <div className="fivemin-title">You did it!</div>
                <div className="fivemin-message">
                  5 minutes down — and you showed up. That's the hardest part.
                  Want to ride the momentum?
                </div>
                <button className="fivemin-continue" onClick={() => setShowTaskPicker(true)}>
                  <Rocket size={18} strokeWidth={2} /> Keep going — pick a task
                </button>
                <button className="fivemin-done" onClick={() => { onDismissFiveMin(); setShowTaskPicker(false); }}>
                  That's enough for now — take a break
                </button>
              </>
            ) : (
              <>
                <div className="fivemin-title" style={{ fontSize: 18 }}>What do you want to focus on?</div>
                <div className="fivemin-message" style={{ marginBottom: 16 }}>
                  Pick any task — you've already warmed up.
                </div>
                <div className="fivemin-tasklist">
                  {activeTasks.map(t => {
                    const cat = CATEGORIES[t.category] || CATEGORIES.work;
                    return (
                      <button
                        key={t.id}
                        className="fivemin-task-option"
                        onClick={() => {
                          setFocusTaskId(t.id);
                          onContinueFull();
                          setShowTaskPicker(false);
                        }}
                      >
                        <PIco p={t.priority} size={15} />
                        <div style={{ flex: 1, textAlign: "left" }}>
                          <div style={{ fontSize: 13, fontWeight: 600 }}>{t.text}</div>
                          <div style={{ fontSize: 11, color: cat.color }}>{cat.label}</div>
                        </div>
                        <Play size={14} color="var(--accent)" />
                      </button>
                    );
                  })}
                </div>
                <button
                  className="fivemin-done"
                  style={{ marginTop: 10 }}
                  onClick={() => { onDismissFiveMin(); setShowTaskPicker(false); }}
                >
                  Actually, I'll take a break
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};