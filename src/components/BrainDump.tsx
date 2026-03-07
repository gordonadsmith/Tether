import { useState } from "react";
import { Plus, X, Target, Flame, Zap, Sparkles, Timer, ArrowRight, CheckCircle2 } from "lucide-react";
import type { Priority } from "../types";
import { PRI } from "../constants";

interface BrainDumpProps {
  addTask: (text: string, priority: Priority, category?: string) => void;
  onDumpComplete: () => void;
  onStartFocus: () => void;
  onGoHome: () => void;
}

export const BrainDump = ({ addTask, onDumpComplete, onStartFocus, onGoHome }: BrainDumpProps) => {
  const [dumpText, setDumpText]       = useState("");
  const [items, setItems]             = useState<string[]>([]);
  const [prioritizing, setPrioritizing] = useState(false);
  const [bigCount, setBigCount]       = useState(0);
  const [medCount, setMedCount]       = useState(0);
  const [smallCount, setSmallCount]   = useState(0);
  const [showComplete, setShowComplete] = useState(false);
  const [tasksAdded, setTasksAdded]   = useState(0);

  const addItem = () => {
    if (!dumpText.trim()) return;
    setItems(p => [...p, dumpText.trim()]);
    setDumpText("");
  };

  const assignPri = (index: number, priority: Priority) => {
    if (priority === "big" && bigCount >= 1) return;
    if (priority === "medium" && medCount >= 3) return;
    if (priority === "small" && smallCount >= 5) return;
    addTask(items[index], priority);
    setItems(p => p.filter((_, i) => i !== index));
    setTasksAdded(c => c + 1);
    if (priority === "big") setBigCount(c => c + 1);
    if (priority === "medium") setMedCount(c => c + 1);
    if (priority === "small") setSmallCount(c => c + 1);
  };

  const finish = () => {
    const remaining = items.length;
    items.forEach(item => addTask(item, "unset"));
    setItems([]);
    setPrioritizing(false);
    const total = tasksAdded + remaining;
    setTasksAdded(total);
    setBigCount(0); setMedCount(0); setSmallCount(0);
    // Record the brain dump and show the prompt
    onDumpComplete();
    setShowComplete(true);
  };

  const handleStartFocus = () => {
    setShowComplete(false);
    setTasksAdded(0);
    onStartFocus();
  };

  const handleGoHome = () => {
    setShowComplete(false);
    setTasksAdded(0);
    onGoHome();
  };

  return (
    <div>
      <p style={{ fontSize: 14, color: "var(--text-2)", marginBottom: 16, lineHeight: 1.5 }}>
        Clear your mind! Write down everything, then pick{" "}
        <strong style={{ color: PRI.big.color }}>1 Big</strong>,{" "}
        <strong style={{ color: PRI.medium.color }}>3 Medium</strong>, and{" "}
        <strong style={{ color: PRI.small.color }}>5 Small</strong> tasks to focus on.
      </p>

      {!prioritizing ? (
        <>
          <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            <input placeholder="What's on your mind?" value={dumpText}
              onChange={e => setDumpText(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") addItem(); }} />
            <button className="btn btn-primary" onClick={addItem}><Plus size={16} /></button>
          </div>

          {items.map((item, i) => (
            <div className="dump-item" key={i}>
              <span className="dump-item-text">{item}</span>
              <button className="btn-ghost" onClick={() => setItems(p => p.filter((_, idx) => idx !== i))}><X size={14} /></button>
            </div>
          ))}

          {items.length > 0 && (
            <button className="btn btn-primary" style={{ width: "100%", marginTop: 12 }} onClick={() => setPrioritizing(true)}>
              <Target size={16} /> Prioritize ({items.length} items)
            </button>
          )}
        </>
      ) : (
        <>
          <div className="slots-info">
            <span className="slot-badge" style={{ background: PRI.big.color + "18", color: PRI.big.color }}><Flame size={13} /> Big: {bigCount}/1</span>
            <span className="slot-badge" style={{ background: PRI.medium.color + "18", color: PRI.medium.color }}><Zap size={13} /> Med: {medCount}/3</span>
            <span className="slot-badge" style={{ background: PRI.small.color + "18", color: PRI.small.color }}><Sparkles size={13} /> Small: {smallCount}/5</span>
          </div>

          {items.map((item, i) => (
            <div className="dump-item" key={i}>
              <span className="dump-item-text">{item}</span>
              <div className="priority-btns">
                <button className="priority-btn" style={{ borderColor: PRI.big.color, color: PRI.big.color }} disabled={bigCount >= 1} onClick={() => assignPri(i, "big")}><Flame size={11} /> B</button>
                <button className="priority-btn" style={{ borderColor: PRI.medium.color, color: PRI.medium.color }} disabled={medCount >= 3} onClick={() => assignPri(i, "medium")}><Zap size={11} /> M</button>
                <button className="priority-btn" style={{ borderColor: PRI.small.color, color: PRI.small.color }} disabled={smallCount >= 5} onClick={() => assignPri(i, "small")}><Sparkles size={11} /> S</button>
              </div>
            </div>
          ))}

          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => { setPrioritizing(false); setBigCount(0); setMedCount(0); setSmallCount(0); }}>Back</button>
            <button className="btn btn-primary" style={{ flex: 1 }} onClick={finish}>Done — add rest as unset</button>
          </div>
        </>
      )}

      {/* Post-Dump Completion Prompt */}
      {showComplete && (
        <div className="modal-overlay" onClick={handleGoHome}>
          <div className="dump-done-modal" onClick={e => e.stopPropagation()}>
            <div className="dump-done-icon">
              <CheckCircle2 size={28} strokeWidth={1.8} />
            </div>
            <div className="dump-done-title">Your mind is clear</div>
            <div className="dump-done-message">
              {tasksAdded} task{tasksAdded !== 1 ? "s" : ""} organized and ready to go.
              The hardest part — deciding what to do — is done.
              Now let's turn one of those into progress.
            </div>
            <button className="dump-done-focus" onClick={handleStartFocus}>
              <Timer size={17} strokeWidth={2.2} />
              Start a focus session
              <ArrowRight size={14} style={{ marginLeft: "auto", opacity: 0.5 }} />
            </button>
            <button className="dump-done-skip" onClick={handleGoHome}>
              I'll come back to it — go to dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
