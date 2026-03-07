import { useState, useCallback, useRef } from "react";
import { Check, Plus, Star, ChevronDown, ChevronRight, Clock, CalendarDays } from "lucide-react";
import type { Task } from "../types";
import { CATEGORIES, PRI } from "../constants";
import { PIco } from "./Icons";
import { sounds } from "../utils";

interface TaskCardProps {
  task: Task;
  showExpand?: boolean;
  isScheduled: boolean;
  onComplete: (id: string) => void;
  onUncomplete: (id: string) => void;
  onAddSubtask: (taskId: string, text: string) => void;
  onToggleSubtask: (taskId: string, subId: string) => void;
  onSchedule: (task: Task) => void;
}

export const TaskCard = ({
  task, showExpand = true, isScheduled,
  onComplete, onUncomplete, onAddSubtask, onToggleSubtask, onSchedule,
}: TaskCardProps) => {
  const [expanded, setExpanded] = useState(false);
  const [stepText, setStepText] = useState("");

  // Animation state
  const [cardGlow, setCardGlow] = useState(false);
  const [checkAnim, setCheckAnim] = useState(false);
  const [animatingComplete, setAnimatingComplete] = useState(false);
  const [animatedSubs, setAnimatedSubs] = useState<Set<string>>(new Set());
  const [animatedSubRows, setAnimatedSubRows] = useState<Set<string>>(new Set());

  const cat = CATEGORIES[task.category] || CATEGORIES.work;
  const pri = PRI[task.priority];
  const isDone = task.status === "done";
  const subDone = task.subtasks.filter(s => s.done).length;

  const handleComplete = useCallback(() => {
    if (isDone) {
      onUncomplete(task.id);
      return;
    }
    
    sounds.done();
    
    // Play animations FIRST, then delay the actual completion
    // so the card stays mounted during the animation
    setCheckAnim(true);
    setCardGlow(true);
    setAnimatingComplete(true);
    setTimeout(() => {
      onComplete(task.id);
      setCheckAnim(false);
      setCardGlow(false);
      setAnimatingComplete(false);
    }, 650);
  }, [isDone, task.id, onComplete, onUncomplete]);

  const handleToggleSub = useCallback((subId: string, wasDone: boolean) => {
    if (!wasDone) {
      sounds.pop();
      
      // Step 1: Add animation classes FIRST (this render frame)
      setAnimatedSubs(prev => new Set(prev).add(subId));
      setAnimatedSubRows(prev => new Set(prev).add(subId));

      // Step 2: Toggle the actual data on the NEXT frame
      // so the browser paints the animation start state first
      requestAnimationFrame(() => {
        onToggleSubtask(task.id, subId);
      });

      // Step 3: Clean up animation classes
      setTimeout(() => {
        setAnimatedSubs(prev => { const n = new Set(prev); n.delete(subId); return n; });
        setAnimatedSubRows(prev => { const n = new Set(prev); n.delete(subId); return n; });
      }, 500);
    } else {
      // Unchecking — no animation needed
      onToggleSubtask(task.id, subId);
    }
  }, [task.id, onToggleSubtask]);

  const handleAddStep = () => {
    if (!stepText.trim()) return;
    onAddSubtask(task.id, stepText);
    setStepText("");
  };

  return (
    <div className={`card ${cardGlow ? "anim-glow" : ""}`}>
      <div className="task-card">
        <button
          className={`task-check ${isDone || animatingComplete ? "done" : ""} ${checkAnim ? "anim-complete" : ""}`}
          onClick={handleComplete}
          title={isDone ? "Undo — move back to active" : "Mark complete"}
        >
          {(isDone || animatingComplete) && <Check size={12} strokeWidth={3} />}
        </button>

        <div className="task-content">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
            <div className={`task-text ${isDone ? "done" : ""}`}>{task.text}</div>
            {!isDone && !animatingComplete && (
              <button
                className="sched-btn-inline"
                title={isScheduled ? "Already scheduled" : "Add to schedule"}
                onClick={e => { e.stopPropagation(); if (!isScheduled) onSchedule(task); }}
                style={isScheduled ? { color: "var(--accent)", background: "var(--accent-bg)" } : {}}
              >
                <Clock size={14} strokeWidth={2.2} />
              </button>
            )}
          </div>

          <div className="task-meta">
            <span className="badge" style={{ background: cat.bg, color: cat.color }}>{cat.label}</span>
            <span className="badge" style={{ background: pri.color + "18", color: pri.color }}>
              <PIco p={task.priority} size={11} /> {pri.label}
            </span>
            <span className="badge" style={{ background: "var(--warning-bg)", color: "var(--warning)" }}>
              <Star size={10} strokeWidth={2.5} /> +{task.points}
            </span>
            {isScheduled && (
              <span className="badge" style={{ background: "var(--accent-bg)", color: "var(--accent)" }}>
                <CalendarDays size={10} strokeWidth={2.5} /> Scheduled
              </span>
            )}
          </div>

          {task.subtasks.length > 0 && (
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: `${(subDone / task.subtasks.length) * 100}%`, background: "var(--success)" }} />
            </div>
          )}

          {showExpand && !isDone && (
            <button className="expand-btn" onClick={() => setExpanded(!expanded)} style={{ marginTop: 6 }}>
              {expanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
              {expanded ? "Hide steps" : "Break into steps"}
            </button>
          )}

          {expanded && (
            <div className="subtask-area">
              {task.subtasks.map(sub => {
                const isPopping = animatedSubs.has(sub.id);
                const isRowLit = animatedSubRows.has(sub.id);
                return (
                  <div
                    className={`subtask-item ${isRowLit ? "anim-row-flash" : ""}`}
                    key={sub.id}
                  >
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
              <div className="subtask-input-row">
                <input
                  placeholder="Add a step..."
                  value={stepText}
                  onChange={e => setStepText(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter") handleAddStep(); }}
                  style={{ fontSize: 13, padding: "6px 10px" }}
                />
                <button className="btn btn-primary btn-sm" onClick={handleAddStep}><Plus size={14} /></button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};