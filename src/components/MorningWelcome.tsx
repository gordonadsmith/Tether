import { Flame, Brain, ArrowRight, Waves, Sun, Moon, Sunset } from "lucide-react";

interface MorningWelcomeProps {
  streak: number;
  activeTasks: number;
  onStartDump: () => void;
  onSkip: () => void;
}

export const MorningWelcome = ({ streak, activeTasks, onStartDump, onSkip }: MorningWelcomeProps) => {
  const h = new Date().getHours();

  const timeGreeting = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";

  const TimeIcon = h < 12 ? Sun : h < 17 ? Sunset : Moon;

  const encouragement = (() => {
    if (streak >= 7) return "You've been showing up consistently — that takes real strength.";
    if (streak >= 3) return `${streak} days in a row. You're building a rhythm.`;
    if (streak === 1) return "You showed up yesterday. Let's make it two.";
    return "Today is a fresh start. No pressure — just one step at a time.";
  })();

  const carryoverMsg = activeTasks > 0
    ? `You have ${activeTasks} task${activeTasks !== 1 ? "s" : ""} carrying over. That's okay — let's figure out what matters today.`
    : "Your slate is clean. Let's set some intentions for the day.";

  return (
    <div className="morning-overlay">
      <div className="morning-content">
        {/* Ambient wave background */}
        <svg className="morning-wave morning-wave-1" viewBox="0 0 480 60" preserveAspectRatio="none">
          <path d="M0,30 Q80,10 160,30 T320,30 T480,30 L480,60 L0,60 Z" fill="currentColor" />
        </svg>
        <svg className="morning-wave morning-wave-2" viewBox="0 0 480 60" preserveAspectRatio="none">
          <path d="M0,35 Q100,15 200,35 T400,35 T480,25 L480,60 L0,60 Z" fill="currentColor" />
        </svg>

        {/* Top spacer */}
        <div className="morning-spacer" />

        {/* Icon */}
        <div className="morning-icon-wrap">
          <div className="morning-icon">
            <TimeIcon size={28} strokeWidth={1.8} />
          </div>
        </div>

        {/* Greeting */}
        <h1 className="morning-greeting">{timeGreeting}</h1>
        <p className="morning-encourage">{encouragement}</p>

        {/* Streak pill */}
        {streak > 0 && (
          <div className="morning-streak-pill">
            <Flame size={14} strokeWidth={2.2} fill="currentColor" /> {streak} day streak
          </div>
        )}

        {/* Carryover info */}
        <p className="morning-carryover">{carryoverMsg}</p>

        {/* Actions */}
        <div className="morning-actions">
          <button className="morning-btn-primary" onClick={onStartDump}>
            <Brain size={18} strokeWidth={2} />
            <div>
              <div className="morning-btn-title">Start a Brain Dump</div>
              <div className="morning-btn-desc">Clear your head, then pick today's priorities</div>
            </div>
            <ArrowRight size={16} style={{ marginLeft: "auto", opacity: 0.6 }} />
          </button>

          <button className="morning-btn-skip" onClick={onSkip}>
            I know what I'm doing — take me to my dashboard
          </button>
        </div>

        {/* Gentle reminder */}
        <p className="morning-footer">
          Remember: done is better than perfect.
        </p>
      </div>
    </div>
  );
};
