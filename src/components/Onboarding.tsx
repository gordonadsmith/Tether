import { useState } from "react";
import {
  ArrowRight, ArrowLeft, Brain, CalendarDays, Timer, Trophy,
  Star, Check, Sparkles, Target, ListChecks, Clock,
} from "lucide-react";
import type { Goal } from "../types";
import { TetherLogo } from "./Icons";

interface OnboardingProps {
  name: string;
  goals: Goal[];
  onSetName: (name: string) => void;
  onSetGoals: (goals: Goal[]) => void;
  onComplete: () => void;
}

const GOALS: { id: Goal; label: string; desc: string; icon: React.ReactNode }[] = [
  { id: "time-management",  label: "Time Management",  desc: "Structure your day with time blocks", icon: <Clock size={18} strokeWidth={2} /> },
  { id: "productivity",     label: "Productivity",     desc: "Get more done with less overwhelm",  icon: <Target size={18} strokeWidth={2} /> },
  { id: "focus",            label: "Staying Focused",  desc: "Work in bursts with the Pomodoro method", icon: <Timer size={18} strokeWidth={2} /> },
  { id: "organization",     label: "Organization",     desc: "Brain dump and prioritize what matters", icon: <ListChecks size={18} strokeWidth={2} /> },
  { id: "motivation",       label: "Motivation",       desc: "Earn points and rewards as you go",  icon: <Trophy size={18} strokeWidth={2} /> },
  { id: "stress-reduction", label: "Reducing Overwhelm", desc: "Break big tasks into small steps", icon: <Sparkles size={18} strokeWidth={2} /> },
];

const TOUR_SLIDES = [
  {
    icon: <Brain size={32} strokeWidth={1.8} />,
    iconBg: "#F1EEFF",
    iconColor: "#7C5CE6",
    title: "Brain Dump",
    desc: "Feeling overwhelmed? Dump everything on your mind, then pick 1 Big, 3 Medium, and 5 Small tasks to focus on. Getting it out of your head is the first step.",
    tip: "You can brain dump as many times a day as you need.",
  },
  {
    icon: <CalendarDays size={32} strokeWidth={1.8} />,
    iconBg: "var(--accent-bg)",
    iconColor: "var(--accent)",
    title: "Time Blocking",
    desc: "Schedule specific tasks into your day with color-coded blocks. Connect your Google Calendar to see meetings alongside your plan — no double booking.",
    tip: "Tap any unscheduled task to drop it into a time slot.",
  },
  {
    icon: <Timer size={32} strokeWidth={1.8} />,
    iconBg: "var(--accent-bg)",
    iconColor: "var(--accent)",
    title: "Focus Sessions",
    desc: "Pick a task and work in 25-minute Pomodoro bursts with built-in breaks. Not ready for 25 minutes? The \"Just 5 minutes\" button gets you started with zero pressure.",
    tip: "Break tasks into steps right on the focus screen.",
  },
  {
    icon: <Trophy size={32} strokeWidth={1.8} />,
    iconBg: "var(--warning-bg)",
    iconColor: "var(--warning)",
    title: "Points & Rewards",
    desc: "Every task you complete and every Pomodoro you finish earns points. Spend them on rewards you set yourself — a snack, a gaming session, whatever motivates you.",
    tip: "You can create custom rewards and set their point cost.",
  },
];

export const Onboarding = ({ name, goals, onSetName, onSetGoals, onComplete }: OnboardingProps) => {
  const [step, setStep] = useState(0);
  const [localName, setLocalName] = useState(name);
  const [localGoals, setLocalGoals] = useState<Set<Goal>>(new Set(goals));

  // Steps: 0=welcome, 1=name, 2=goals, 3-6=tour slides, 7=done
  const totalSteps = 8;
  const tourIndex = step - 3; // Which tour slide we're on

  const next = () => {
    if (step === 1) onSetName(localName.trim());
    if (step === 2) onSetGoals(Array.from(localGoals));
    if (step === totalSteps - 1) {
      onComplete();
      return;
    }
    setStep(s => s + 1);
  };

  const back = () => setStep(s => Math.max(0, s - 1));

  const toggleGoal = (id: Goal) => {
    setLocalGoals(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const canNext = (() => {
    if (step === 1) return localName.trim().length > 0;
    if (step === 2) return localGoals.size > 0;
    return true;
  })();

  return (
    <div className="onboard-overlay">
      <div className="onboard-container">
        {/* Progress dots */}
        {step > 0 && step < totalSteps - 1 && (
          <div className="onboard-dots">
            {Array.from({ length: totalSteps - 2 }).map((_, i) => (
              <div key={i} className={`onboard-dot ${i < step ? "filled" : ""} ${i === step - 1 ? "active" : ""}`} />
            ))}
          </div>
        )}

        {/* Step 0: Welcome */}
        {step === 0 && (
          <div className="onboard-step onboard-welcome">
            <div className="onboard-logo-wrap">
              <TetherLogo />
            </div>
            <div className="onboard-hero-text">Stay tethered to what matters</div>
            <div className="onboard-sub-text">
              A calming productivity companion designed for how your brain actually works.
              Let's set things up in under a minute.
            </div>
            <button className="onboard-btn-primary" onClick={next}>
              Get Started <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* Step 1: Name */}
        {step === 1 && (
          <div className="onboard-step">
            <div className="onboard-step-icon" style={{ background: "var(--accent-bg)", color: "var(--accent)" }}>
              <Sparkles size={24} strokeWidth={2} />
            </div>
            <div className="onboard-title">What should we call you?</div>
            <div className="onboard-desc">We'll use this to personalize your experience.</div>
            <input
              className="onboard-name-input"
              placeholder="Your first name"
              value={localName}
              onChange={e => setLocalName(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && canNext) next(); }}
              autoFocus
            />
          </div>
        )}

        {/* Step 2: Goals */}
        {step === 2 && (
          <div className="onboard-step">
            <div className="onboard-step-icon" style={{ background: "#F1EEFF", color: "#7C5CE6" }}>
              <Target size={24} strokeWidth={2} />
            </div>
            <div className="onboard-title">What do you need help with?</div>
            <div className="onboard-desc">Pick as many as apply — we'll tailor the experience.</div>
            <div className="onboard-goals">
              {GOALS.map(g => {
                const selected = localGoals.has(g.id);
                return (
                  <button key={g.id} className={`onboard-goal ${selected ? "selected" : ""}`} onClick={() => toggleGoal(g.id)}>
                    <div className="onboard-goal-icon">{g.icon}</div>
                    <div className="onboard-goal-info">
                      <div className="onboard-goal-label">{g.label}</div>
                      <div className="onboard-goal-desc">{g.desc}</div>
                    </div>
                    {selected && <div className="onboard-goal-check"><Check size={14} strokeWidth={3} /></div>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Steps 3–6: Feature Tour */}
        {step >= 3 && step <= 6 && (
          <div className="onboard-step">
            <div className="onboard-tour-badge">Feature Tour · {tourIndex + 1} of {TOUR_SLIDES.length}</div>
            <div className="onboard-step-icon" style={{ background: TOUR_SLIDES[tourIndex].iconBg, color: TOUR_SLIDES[tourIndex].iconColor }}>
              {TOUR_SLIDES[tourIndex].icon}
            </div>
            <div className="onboard-title">{TOUR_SLIDES[tourIndex].title}</div>
            <div className="onboard-desc">{TOUR_SLIDES[tourIndex].desc}</div>
            <div className="onboard-tip">
              <Star size={12} strokeWidth={2.5} color="var(--warning)" />
              <span>{TOUR_SLIDES[tourIndex].tip}</span>
            </div>
          </div>
        )}

        {/* Step 7: Complete */}
        {step === totalSteps - 1 && (
          <div className="onboard-step onboard-complete">
            <div className="onboard-complete-icon">
              <Check size={32} strokeWidth={2.5} />
            </div>
            <div className="onboard-title">You're all set{localName.trim() ? `, ${localName.trim()}` : ""}!</div>
            <div className="onboard-desc">
              Your space is ready. Remember — you don't have to do everything.
              Just start with one small thing, and the rest will follow.
            </div>
          </div>
        )}

        {/* Navigation */}
        {step > 0 && (
          <div className="onboard-nav">
            {step > 1 && step < totalSteps - 1 && (
              <button className="onboard-btn-ghost" onClick={back}>
                <ArrowLeft size={14} /> Back
              </button>
            )}
            {step === 1 && <div />}
            <button
              className={step === totalSteps - 1 ? "onboard-btn-primary onboard-btn-final" : "onboard-btn-primary"}
              onClick={next}
              disabled={!canNext}
              style={!canNext ? { opacity: 0.4, cursor: "not-allowed" } : {}}
            >
              {step === totalSteps - 1
                ? <><Sparkles size={16} /> Let's go!</>
                : step === totalSteps - 2
                  ? <>Finish <Check size={16} /></>
                  : <>Next <ArrowRight size={16} /></>
              }
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
