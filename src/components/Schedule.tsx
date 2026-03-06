import { useState } from "react";
import {
  Plus, X, Clock, CalendarDays, ListChecks,
  RefreshCw, LogOut, Loader2, CalendarCheck,
} from "lucide-react";
import type { Task, TimeBlock, CalendarEvent } from "../types";
import { CATEGORIES } from "../constants";
import { uid } from "../utils";
import { PIco } from "./Icons";

interface ScheduleProps {
  activeTasks: Task[];
  tasks: Task[];
  timeBlocks: TimeBlock[];
  setTimeBlocks: React.Dispatch<React.SetStateAction<TimeBlock[]>>;
  unscheduledTasks: Task[];
  sortedBlocks: TimeBlock[];
  // Google Calendar
  calendarEvents: CalendarEvent[];
  allDayEvents: CalendarEvent[];
  calConnected: boolean;
  calLoading: boolean;
  calError: string | null;
  calAvailable: boolean;
  calConnect: () => void;
  calDisconnect: () => void;
  calRefresh: () => void;
  calMissingConfig: boolean;
}

const GCAL_COLOR = "#4285F4";
const GCAL_BG = "#E8F0FE";

export const Schedule = ({
  activeTasks, tasks, timeBlocks, setTimeBlocks, unscheduledTasks, sortedBlocks,
  calendarEvents, allDayEvents, calConnected, calLoading, calError, calAvailable,
  calConnect, calDisconnect, calRefresh, calMissingConfig,
}: ScheduleProps) => {
  const [showForm, setShowForm]       = useState(false);
  const [label, setLabel]             = useState("");
  const [startTime, setStartTime]     = useState("09:00");
  const [duration, setDuration]       = useState(30);
  const [category, setCategory]       = useState("work");
  const [linkedTaskId, setLinkedTask] = useState("");

  const hours = Array.from({ length: 16 }, (_, i) => i + 6);

  const openBlank = () => {
    setLinkedTask(""); setLabel(""); setCategory("work"); setDuration(30);
    setShowForm(true);
  };

  const openFromTask = (task: Task) => {
    setLinkedTask(task.id);
    setLabel(task.text);
    setCategory(task.category);
    setDuration(task.priority === "big" ? 60 : task.priority === "medium" ? 45 : 25);
    setShowForm(true);
  };

  const addBlock = () => {
    const parts = startTime.split(":");
    const h = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10);
    setTimeBlocks(prev => [...prev, {
      id: uid(), taskId: linkedTaskId || undefined,
      label: label || "Untitled Block",
      startHour: h, startMin: m, durationMin: duration, category,
    }]);
    setShowForm(false); setLabel(""); setLinkedTask("");
  };

  const removeBlock = (id: string) => setTimeBlocks(p => p.filter(b => b.id !== id));

  const linkedTask = linkedTaskId ? tasks.find(t => t.id === linkedTaskId) : null;

  return (
    <div>
      {/* Header Row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <div className="section-title" style={{ margin: 0 }}>Today's Schedule</div>
        <div style={{ display: "flex", gap: 6 }}>
          {calConnected && (
            <button className="btn btn-sm btn-secondary" onClick={calRefresh} disabled={calLoading} title="Refresh calendar">
              {calLoading ? <Loader2 size={13} className="gcal-spin" /> : <RefreshCw size={13} />}
            </button>
          )}
          <button className="btn btn-primary btn-sm" onClick={openBlank}><Plus size={14} /> Block</button>
        </div>
      </div>

      {/* Google Calendar Connect Banner */}
      {calAvailable && !calConnected && (
        <button className="gcal-connect-btn" onClick={calConnect}>
          <CalendarCheck size={16} strokeWidth={2} />
          <div>
            <div className="gcal-connect-title">Connect Google Calendar</div>
            <div className="gcal-connect-desc">See today's events alongside your time blocks</div>
          </div>
        </button>
      )}

      {/* Missing config hint — only shows when GIS script loaded but no client ID */}
      {calMissingConfig && (
        <div style={{ padding: "10px 14px", background: "var(--warning-bg)", borderRadius: 10, marginBottom: 12, fontSize: 12, color: "var(--warning)", lineHeight: 1.5 }}>
          <strong>Google Calendar setup needed:</strong> Create a <code style={{ fontSize: 11 }}>.env</code> file with your <code style={{ fontSize: 11 }}>VITE_GOOGLE_CLIENT_ID</code> and restart the dev server. See the README for step-by-step instructions.
        </div>
      )}

      {/* Connected indicator */}
      {calConnected && (
        <div className="gcal-connected-bar">
          <CalendarCheck size={13} color={GCAL_COLOR} />
          <span>Google Calendar synced</span>
          <button className="btn-ghost" onClick={calDisconnect} style={{ marginLeft: "auto", fontSize: 11 }}>
            <LogOut size={12} /> Disconnect
          </button>
        </div>
      )}

      {/* Calendar error */}
      {calError && <div className="gcal-error">{calError}</div>}

      {/* All-day Events Banner */}
      {allDayEvents.length > 0 && (
        <div className="gcal-allday-bar">
          <span className="gcal-allday-label">All Day</span>
          {allDayEvents.map(ev => (
            <span key={ev.id} className="gcal-allday-chip" style={{ borderColor: ev.color || GCAL_COLOR }}>
              {ev.title}
            </span>
          ))}
        </div>
      )}

      {/* Unscheduled Tasks Tray */}
      {unscheduledTasks.length > 0 && (
        <div className="unsched-tray">
          <div className="unsched-header">
            <div className="unsched-title">
              <ListChecks size={14} strokeWidth={2.2} /> Unscheduled Tasks
              <span className="unsched-count">{unscheduledTasks.length}</span>
            </div>
          </div>
          <div className="unsched-scroll">
            {unscheduledTasks.map(task => {
              const cat = CATEGORIES[task.category] || CATEGORIES.work;
              return (
                <div key={task.id} className="unsched-card" onClick={() => openFromTask(task)}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <PIco p={task.priority} size={14} />
                    <div className="unsched-card-text">{task.text}</div>
                  </div>
                  <div style={{ display: "flex", gap: 4 }}>
                    <span className="badge" style={{ background: cat.bg, color: cat.color, fontSize: 10, padding: "1px 6px" }}>{cat.label}</span>
                  </div>
                  <div className="unsched-card-action"><Clock size={12} /> Tap to schedule</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Category Legend + GCal indicator */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
        {calConnected && (
          <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: GCAL_COLOR, fontWeight: 600 }}>
            <span className="category-dot" style={{ background: GCAL_COLOR }} />GCal
          </span>
        )}
        {Object.entries(CATEGORIES).map(([key, cat]) => (
          <span key={key} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "var(--text-2)" }}>
            <span className="category-dot" style={{ background: cat.color }} />{cat.label}
          </span>
        ))}
      </div>

      {/* Hour Grid */}
      <div style={{ background: "var(--surface)", borderRadius: "var(--radius)", border: "1px solid var(--border)", padding: "0 12px" }}>
        {hours.map(hour => {
          const blocksHere = sortedBlocks.filter(b => {
            const s = b.startHour * 60 + b.startMin;
            return s < (hour + 1) * 60 && s + b.durationMin > hour * 60;
          });
          const calHere = calendarEvents.filter(ev => {
            const s = ev.startHour * 60 + ev.startMin;
            return s < (hour + 1) * 60 && s + ev.durationMin > hour * 60;
          });

          return (
            <div className="hour-row" key={hour}>
              <div className="hour-label">
                {hour === 0 ? "12 AM" : hour < 12 ? `${hour} AM` : hour === 12 ? "12 PM" : `${hour - 12} PM`}
              </div>
              <div className="hour-content">
                {/* Tether blocks — left side when GCal connected */}
                {blocksHere.map(block => {
                  const cat = CATEGORIES[block.category] || CATEGORIES.work;
                  const bsm = block.startHour * 60 + block.startMin;
                  const top = Math.max(0, bsm - hour * 60);
                  if (block.startHour !== hour && !(block.startHour < hour && bsm + block.durationMin > hour * 60)) return null;
                  return (
                    <div key={block.id} className="block-chip" style={{
                      top: top * (48 / 60),
                      height: Math.max(24, (block.durationMin * 48) / 60),
                      background: cat.bg, color: cat.color,
                      borderLeft: `3px solid ${cat.color}`,
                      right: calConnected ? "45%" : "8px",
                    }}>
                      <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{block.label}</span>
                      <button className="remove-block" onClick={() => removeBlock(block.id)} style={{ color: cat.color }}><X size={13} /></button>
                    </div>
                  );
                })}

                {/* Google Calendar events — right side */}
                {calHere.map(ev => {
                  const esm = ev.startHour * 60 + ev.startMin;
                  const top = Math.max(0, esm - hour * 60);
                  if (ev.startHour !== hour && !(ev.startHour < hour && esm + ev.durationMin > hour * 60)) return null;
                  const evColor = ev.color || GCAL_COLOR;
                  return (
                    <div key={ev.id} className="block-chip gcal-event-chip" style={{
                      top: top * (48 / 60),
                      height: Math.max(24, (ev.durationMin * 48) / 60),
                      background: GCAL_BG,
                      color: evColor,
                      borderLeft: `3px solid ${evColor}`,
                      left: "58%",
                      right: "0",
                    }}>
                      <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{ev.title}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Block Form Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-sheet" onClick={e => e.stopPropagation()}>
            <div className="modal-title">{linkedTaskId ? "Schedule Task" : "New Time Block"}</div>

            {linkedTask && (
              <div style={{ background: (CATEGORIES[linkedTask.category] || CATEGORIES.work).bg, border: `1.5px solid ${(CATEGORIES[linkedTask.category] || CATEGORIES.work).color}30`, borderRadius: 12, padding: "10px 14px", marginBottom: 14, display: "flex", alignItems: "center", gap: 10 }}>
                <PIco p={linkedTask.priority} size={16} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{linkedTask.text}</div>
                  <div style={{ fontSize: 11, color: (CATEGORIES[linkedTask.category] || CATEGORIES.work).color, fontWeight: 500, marginTop: 2 }}>
                    {(CATEGORIES[linkedTask.category] || CATEGORIES.work).label}
                  </div>
                </div>
                <button className="btn-ghost" onClick={() => { setLinkedTask(""); setLabel(""); setCategory("work"); }} style={{ padding: 4 }}><X size={14} /></button>
              </div>
            )}

            {!linkedTaskId && (
              <>
                <div className="form-group"><label className="form-label">Label</label><input value={label} onChange={e => setLabel(e.target.value)} placeholder="What are you doing?" /></div>
                <div className="form-group"><label className="form-label">Link to Task (optional)</label>
                  <select value={linkedTaskId} onChange={e => {
                    setLinkedTask(e.target.value);
                    const t = tasks.find(x => x.id === e.target.value);
                    if (t) { setLabel(t.text); setCategory(t.category); setDuration(t.priority === "big" ? 60 : t.priority === "medium" ? 45 : 25); }
                  }}>
                    <option value="">None</option>
                    {activeTasks.map(t => <option key={t.id} value={t.id}>{t.text}</option>)}
                  </select>
                </div>
              </>
            )}

            <div className="form-row">
              <div className="form-group" style={{ flex: 1 }}><label className="form-label">Start Time</label><input type="time" value={startTime} onChange={e => setStartTime(e.target.value)} /></div>
              <div className="form-group" style={{ flex: 1 }}><label className="form-label">Duration</label>
                <select value={duration} onChange={e => setDuration(Number(e.target.value))}>{[15, 25, 30, 45, 60, 90, 120].map(d => <option key={d} value={d}>{d} min</option>)}</select>
              </div>
            </div>

            {!linkedTaskId && (
              <div className="form-group"><label className="form-label">Category</label>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {Object.entries(CATEGORIES).map(([key, cat]) => (
                    <button key={key} className="btn btn-sm" style={{ background: category === key ? cat.color : cat.bg, color: category === key ? "white" : cat.color, border: `1.5px solid ${cat.color}` }} onClick={() => setCategory(key)}>{cat.label}</button>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowForm(false)}>Cancel</button>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={addBlock}><CalendarDays size={14} /> {linkedTaskId ? "Schedule" : "Add Block"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
