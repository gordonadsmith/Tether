import type { Priority, Reward } from "./types";

export const CATEGORIES: Record<string, { color: string; bg: string; label: string }> = {
  work:     { color: "#0C8CE9", bg: "#EBF5FF", label: "Work" },
  personal: { color: "#7C5CE6", bg: "#F1EEFF", label: "Personal" },
  health:   { color: "#0D9488", bg: "#EDFCF9", label: "Health" },
  creative: { color: "#D66BA0", bg: "#FDF0F6", label: "Creative" },
  errands:  { color: "#D4870E", bg: "#FFF9EB", label: "Errands" },
  fun:      { color: "#06A5B4", bg: "#E8FAFE", label: "Fun" },
  break:    { color: "#8FA3B8", bg: "#F1F5F9", label: "Break" },
};

export const PRI: Record<Priority, { label: string; points: number; color: string }> = {
  big:    { label: "Big",    points: 50, color: "#E04A4A" },
  medium: { label: "Medium", points: 25, color: "#D4870E" },
  small:  { label: "Small",  points: 10, color: "#0D9488" },
  unset:  { label: "Unset",  points: 5,  color: "#8FA3B8" },
};

export const DEFAULT_REWARDS: Reward[] = [
  { id: "r1", name: "15min Social Media", cost: 30,  icon: "smartphone", claimed: false },
  { id: "r2", name: "Snack Break",        cost: 20,  icon: "cookie",     claimed: false },
  { id: "r3", name: "Watch an Episode",   cost: 80,  icon: "tv",         claimed: false },
  { id: "r4", name: "Gaming Session",     cost: 100, icon: "gamepad",    claimed: false },
  { id: "r5", name: "Take a Walk",        cost: 15,  icon: "footprints", claimed: false },
  { id: "r6", name: "Nap Time",           cost: 40,  icon: "moon",       claimed: false },
  { id: "r7", name: "Order Takeout",      cost: 150, icon: "pizza",      claimed: false },
  { id: "r8", name: "Movie Night",        cost: 120, icon: "film",       claimed: false },
];

export const POMO_WORK  = 25 * 60;
export const POMO_SHORT = 5 * 60;
export const POMO_LONG  = 15 * 60;
