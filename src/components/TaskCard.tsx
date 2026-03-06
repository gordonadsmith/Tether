import { useState } from "react";
import { Check, Plus, Star, ChevronDown, ChevronRight, Clock, CalendarDays } from "lucide-react";
import type { Task } from "../types";
import { CATEGORIES, PRI } from "../constants";
import { PIco } from "./Icons";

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

  const cat = CATEGORIES[task.category] || CATEGORIES.work;
  const pri = PRI[task.priority];
  const isDone = task.status === "done";
  const subDone = task.subtasks.filter(s => s.done).length;

  const handleAddStep = () => {
    if (!stepText.trim()) return;
    onAddSubtask(task.id, stepText);
    setStepText("");
  };

  return (
    <div className="card">
      <div className="task-card">
        <button
          className={`task-check ${isDone ? "done" : ""}`}
          onClick={() => isDone ? onUncomplete(task.id) : onComplete(task.id)}
          title={isDone ? "Undo — move back to active" : "Mark complete"}
        >
          {isDone && <Check size={12} strokeWidth={3} />}
        </button>

        <div className="task-content">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
            <div className={`task-text ${isDone ? "done" : ""}`}>{task.text}</div>
            {!isDone && (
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
              {task.subtasks.map(sub => (
                <div className="subtask-item" key={sub.id}>
                  <button className={`subtask-check ${sub.done ? "done" : ""}`} onClick={() => onToggleSubtask(task.id, sub.id)}>
                    {sub.done && <Check size={10} strokeWidth={3} />}
                  </button>
                  <span style={sub.done ? { textDecoration: "line-through", opacity: 0.5 } : {}}>{sub.text}</span>
                </div>
              ))}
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
