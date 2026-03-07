export type Priority = "big" | "medium" | "small" | "unset";
export type TaskStatus = "todo" | "in-progress" | "done";
export type Tab = "dashboard" | "braindump" | "timeblock" | "focus" | "rewards";

export interface SubTask {
  id: string;
  text: string;
  done: boolean;
}

export interface Task {
  id: string;
  text: string;
  priority: Priority;
  status: TaskStatus;
  subtasks: SubTask[];
  category: string;
  points: number;
  createdAt: number;
  pomodorosCompleted: number;
  pomodorosEstimate: number;
}

export interface TimeBlock {
  id: string;
  taskId?: string;
  label: string;
  startHour: number;
  startMin: number;
  durationMin: number;
  category: string;
}

export interface Reward {
  id: string;
  name: string;
  cost: number;
  icon: string;
  claimed: boolean;
}

export interface CalendarEvent {
  id: string;
  title: string;
  startHour: number;
  startMin: number;
  durationMin: number;
  color?: string;
  isAllDay: boolean;
}

export type Goal =
  | "time-management"
  | "productivity"
  | "focus"
  | "organization"
  | "motivation"
  | "stress-reduction";

export interface UserProfile {
  name: string;
  goals: Goal[];
  onboardingComplete: boolean;
}
