import { Brain, ArrowRight, Sparkles } from "lucide-react";

interface MorningWelcomeProps {
  onBrainDump: () => void;
  onDashboard: () => void;
  streak: number;
  activeTasks: number;
  userName: string;
}

export const MorningWelcome = ({ onBrainDump, onDashboard, streak, activeTasks, userName }: MorningWelcomeProps) => {
  const h = new Date().getHours();
  const base = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  const greeting = userName ? `${base}, ${userName}` : base;

  const messages = [
    "Take a breath. You don't have to do everything — just the next thing.",
    "Today is a fresh page. Let's see what matters most.",
    "You showed up. That already counts for something.",
    "No rush. Let's ease into it together.",
    "Small steps are still steps. Let's find yours.",
  ];
  const msg = messages[new Date().getDate() % messages.length];

  return (
    <div className="morning-overlay">
      <div className="morning-card">
        {/* Decorative wave background */}
        <svg className="morning-wave-bg" viewBox="0 0 400 80" preserveAspectRatio="none">
          <path d="M0,40 Q50,15 100,40 T200,40 T300,40 T400,40 L400,80 L0,80 Z" fill="var(--accent)" opacity="0.05" />
          <path d="M0,50 Q70,25 140,50 T280,50 T400,50 L400,80 L0,80 Z" fill="var(--accent)" opacity="0.03" />
        </svg>

        {/* Icon */}
        <div className="morning-icon">
          <Sparkles size={28} strokeWidth={1.8} />
        </div>

        <div className="morning-greeting">{greeting}</div>
        <div className="morning-message">{msg}</div>

        {/* Context */}
        {(streak > 0 || activeTasks > 0) && (
          <div className="morning-context">
            {streak > 0 && <span>{streak}-day streak going strong</span>}
            {streak > 0 && activeTasks > 0 && <span> · </span>}
            {activeTasks > 0 && <span>{activeTasks} task{activeTasks !== 1 ? "s" : ""} waiting</span>}
          </div>
        )}

        {/* Actions */}
        <div className="morning-actions">
          <button className="morning-btn-primary" onClick={onBrainDump}>
            <Brain size={18} strokeWidth={2} />
            <div style={{ flex: 1, textAlign: "left" }}>
              <div className="morning-btn-title">Start a Brain Dump</div>
              <div className="morning-btn-sub">Clear your head, then prioritize</div>
            </div>
            <ArrowRight size={16} />
          </button>

          <button className="morning-btn-secondary" onClick={onDashboard}>
            I know what I'm doing — go to dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
