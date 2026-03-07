import { Flame, Trophy } from "lucide-react";

interface DailyRingProps {
  tasksCompleted: number;
  taskGoal: number;
  pomosCompleted: number;
  pomoGoal: number;
  dumpsCompleted: number;
  dumpGoal: number;
  streak: number;
  longestStreak: number;
  isActiveToday: boolean;
}

export const DailyRing = ({
  tasksCompleted, taskGoal,
  pomosCompleted, pomoGoal,
  dumpsCompleted, dumpGoal,
  streak, longestStreak, isActiveToday,
}: DailyRingProps) => {
  const taskPct = Math.min(tasksCompleted / Math.max(taskGoal, 1), 1);
  const pomoPct = Math.min(pomosCompleted / Math.max(pomoGoal, 1), 1);
  const dumpPct = Math.min(dumpsCompleted / Math.max(dumpGoal, 1), 1);
  const overallPct = Math.round(((taskPct * 0.5) + (pomoPct * 0.3) + (dumpPct * 0.2)) * 100);

  const size = 160;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;

  const outerR = radius;
  const midR = radius - 14;
  const innerR = radius - 28;
  const outerC = 2 * Math.PI * outerR;
  const midC = 2 * Math.PI * midR;
  const innerC = 2 * Math.PI * innerR;

  const motivationalText = (() => {
    if (overallPct === 0) return "Let's get started!";
    if (overallPct < 25) return "Great start, keep going!";
    if (overallPct < 50) return "You're building momentum!";
    if (overallPct < 75) return "Over halfway — crushing it!";
    if (overallPct < 100) return "Almost there, push through!";
    return "You did it! Amazing day!";
  })();

  return (
    <div className="daily-ring-card">
      <div className="daily-ring-layout">
        {/* Ring */}
        <div className="daily-ring-svg-wrap">
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: "rotate(-90deg)" }}>
            {/* Track rings */}
            <circle cx={size / 2} cy={size / 2} r={outerR} fill="none" stroke="var(--border)" strokeWidth={strokeWidth} opacity={0.4} />
            <circle cx={size / 2} cy={size / 2} r={midR} fill="none" stroke="var(--border)" strokeWidth={strokeWidth - 2} opacity={0.3} />
            <circle cx={size / 2} cy={size / 2} r={innerR} fill="none" stroke="var(--border)" strokeWidth={strokeWidth - 4} opacity={0.2} />

            {/* Progress arcs */}
            <circle cx={size / 2} cy={size / 2} r={outerR} fill="none"
              stroke="var(--accent)" strokeWidth={strokeWidth} strokeLinecap="round"
              strokeDasharray={outerC} strokeDashoffset={outerC - (outerC * taskPct)}
              className="daily-ring-arc" />
            <circle cx={size / 2} cy={size / 2} r={midR} fill="none"
              stroke="var(--success)" strokeWidth={strokeWidth - 2} strokeLinecap="round"
              strokeDasharray={midC} strokeDashoffset={midC - (midC * pomoPct)}
              className="daily-ring-arc" />
            <circle cx={size / 2} cy={size / 2} r={innerR} fill="none"
              stroke="var(--warning)" strokeWidth={strokeWidth - 4} strokeLinecap="round"
              strokeDasharray={innerC} strokeDashoffset={innerC - (innerC * dumpPct)}
              className="daily-ring-arc" />
          </svg>

          {/* Center content */}
          <div className="daily-ring-center">
            <div className="daily-ring-pct">{overallPct}%</div>
            <div className="daily-ring-label">today</div>
          </div>
        </div>

        {/* Stats + Streak */}
        <div className="daily-ring-details">
          <div className="daily-ring-legend">
            <div className="ring-legend-item">
              <span className="ring-legend-dot" style={{ background: "var(--accent)" }} />
              <span className="ring-legend-text">Tasks</span>
              <span className="ring-legend-value">{tasksCompleted}/{taskGoal}</span>
            </div>
            <div className="ring-legend-item">
              <span className="ring-legend-dot" style={{ background: "var(--success)" }} />
              <span className="ring-legend-text">Pomos</span>
              <span className="ring-legend-value">{pomosCompleted}/{pomoGoal}</span>
            </div>
            <div className="ring-legend-item">
              <span className="ring-legend-dot" style={{ background: "var(--warning)" }} />
              <span className="ring-legend-text">Brain Dump</span>
              <span className="ring-legend-value">{dumpsCompleted >= dumpGoal ? "✓" : `${dumpsCompleted}/${dumpGoal}`}</span>
            </div>
          </div>

          {/* Streak */}
          <div className="daily-streak-box">
            <div className="daily-streak-flame">
              <Flame
                size={20} strokeWidth={2.2}
                color={streak > 0 ? "var(--accent)" : "var(--text-3)"}
                fill={streak > 0 ? "var(--accent)" : "none"}
                style={{ opacity: streak > 0 ? 1 : 0.4 }}
              />
            </div>
            <div>
              <div className="daily-streak-count">
                {streak > 0 ? `${streak} day${streak !== 1 ? "s" : ""}` : "No streak"}
              </div>
              <div className="daily-streak-sub">
                {streak > 0
                  ? (isActiveToday ? "Streak alive today!" : "Complete a task to keep it!")
                  : "Complete a task to start"}
              </div>
            </div>
            {longestStreak > 0 && (
              <div className="daily-streak-best">
                <Trophy size={11} strokeWidth={2.5} /> {longestStreak}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="daily-ring-motivation">{motivationalText}</div>
    </div>
  );
};
