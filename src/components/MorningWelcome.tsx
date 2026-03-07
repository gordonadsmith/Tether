import { useMemo } from "react";
import { Brain, ArrowRight, Sparkles, Flame } from "lucide-react";

interface MorningWelcomeProps {
  onBrainDump: () => void;
  onDashboard: () => void;
  streak: number;
  activeTasks: number;
  userName: string;
}

const ADHD_QUOTES = [
  "You don't have to do everything. Just do the next right thing.",
  "Done is better than perfect.",
  "Anything worth doing is worth doing poorly. Just start.",
  "Break it down until it's too easy to fail.",
  "Action creates momentum. Momentum creates motivation.",
  "Your brain is a racecar with bicycle brakes. Let's steer it.",
  "Don't rely on motivation; rely on small, frictionless steps.",
  "Overwhelm is just a lack of clarity. Let's clear the fog.",
  "You are not lazy. You just need a ramp to get started.",
  "If it takes less than two minutes, do it right now.",
  "The hardest part is opening the laptop. You already did that.",
  "Give yourself permission to do a messy first draft.",
  "Half-assing a task is 50% better than not doing it at all.",
  "Out of sight, out of mind. Let's put your goals right in front of you.",
  "Forgive yourself for yesterday. Focus on the next 5 minutes.",
  "You don't need to finish it today. You just need to start.",
  "A 5-minute effort counts. It always counts.",
  "Procrastination is an emotional regulation problem, not a time management one. Be kind to yourself.",
  "What is the absolute smallest step you can take right now?",
  "Don't try to eat the whole elephant. Just take one bite.",
  "Use your hyperfocus as a tool, not a trap.",
  "Routine is hard for us, but rhythm is natural. Find your rhythm today.",
  "You can do hard things. Especially if you make them a little more fun.",
  "A brain dump isn't a to-do list; it's an eviction notice for your anxious thoughts.",
  "Perfectionism is just procrastination in a fancy suit.",
  "Your productivity doesn't determine your worth. But getting things done does feel good.",
  "Let's trick your brain into starting.",
  "You don't need a perfect plan. You need a messy action.",
  "Celebrate the microscopic wins. They build the bridge to the big ones.",
  "Take a breath. You are exactly where you need to be to begin."
];

export const MorningWelcome = ({ onBrainDump, onDashboard, streak, activeTasks, userName }: MorningWelcomeProps) => {
  const h = new Date().getHours();
  const base = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  const greeting = userName ? `${base}, ${userName}` : base;

  // Pick a random quote on component mount
  const quote = useMemo(() => {
    return ADHD_QUOTES[Math.floor(Math.random() * ADHD_QUOTES.length)];
  }, []);

  // Dynamic streak motivation
  const getStreakMessage = (currentStreak: number) => {
    if (currentStreak === 0) return "Every streak starts with a single step. Let's get one today.";
    if (currentStreak === 1) return "You showed up yesterday. Let's keep that momentum going!";
    if (currentStreak < 7) return `${currentStreak}-day streak! You're building a habit.`;
    if (currentStreak < 14) return `${currentStreak} days! Your consistency is incredible right now.`;
    return `${currentStreak} days! You are absolutely unstoppable.`;
  };

  return (
    <div className="morning-overlay">
      <div className="morning-card">
        
        <div className="morning-icon">
          <Sparkles size={28} strokeWidth={2.2} />
        </div>

        <div className="morning-greeting">{greeting}</div>
        <div className="morning-quote">"{quote}"</div>

        {/* Context & Streak Widget */}
        <div className="morning-context-box">
          <div className="morning-streak-text">
            <Flame size={15} style={{ display: "inline", verticalAlign: "text-bottom", marginRight: "4px" }}/>
            {getStreakMessage(streak)}
          </div>
          {activeTasks > 0 && (
            <div className="morning-tasks-text">
              You have {activeTasks} task{activeTasks !== 1 ? "s" : ""} waiting for you.
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="morning-actions">
          <button className="morning-btn-primary" onClick={onBrainDump}>
            <Brain size={18} strokeWidth={2} />
            Start a Brain Dump
            <ArrowRight size={16} style={{ marginLeft: "auto", opacity: 0.6 }} />
          </button>

          <button className="morning-btn-secondary" onClick={onDashboard}>
            I know what I'm doing — go to dashboard
          </button>
        </div>
      </div>
    </div>
  );
};