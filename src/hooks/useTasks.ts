import type { Task, Priority, TaskStatus } from "../types";
import { PRI } from "../constants";
import { uid } from "../utils";
import { useLocalStorage } from "./useLocalStorage";

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tether:tasks", []);
  const [totalPoints, setTotalPoints] = useLocalStorage<number>("tether:totalPoints", 0);

  const activeTasks = tasks.filter(t => t.status !== "done");
  const doneTasks   = tasks.filter(t => t.status === "done");

  const addTask = (text: string, priority: Priority, category = "work") => {
    setTasks(prev => [...prev, {
      id: uid(), text, priority,
      status: "todo" as TaskStatus,
      subtasks: [], category,
      points: PRI[priority].points,
      createdAt: Date.now(),
      pomodorosCompleted: 0,
      pomodorosEstimate: priority === "big" ? 4 : priority === "medium" ? 2 : 1,
    }]);
  };

  const completeTask = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id && t.status !== "done") {
        setTotalPoints(p => p + t.points);
        return { ...t, status: "done" as TaskStatus };
      }
      return t;
    }));
  };

  const uncompleteTask = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id && t.status === "done") {
        setTotalPoints(p => Math.max(0, p - t.points));
        return { ...t, status: "todo" as TaskStatus };
      }
      return t;
    }));
  };

  const addSubtask = (taskId: string, text: string) => {
    if (!text.trim()) return;
    setTasks(prev => prev.map(t =>
      t.id === taskId
        ? { ...t, subtasks: [...t.subtasks, { id: uid(), text, done: false }] }
        : t
    ));
  };

  const toggleSubtask = (taskId: string, subId: string) => {
    setTasks(prev => prev.map(t =>
      t.id === taskId
        ? { ...t, subtasks: t.subtasks.map(s => s.id === subId ? { ...s, done: !s.done } : s) }
        : t
    ));
  };

  const incrementPomodoro = (taskId: string) => {
    setTasks(prev => prev.map(t =>
      t.id === taskId
        ? { ...t, pomodorosCompleted: t.pomodorosCompleted + 1 }
        : t
    ));
    setTotalPoints(p => p + 10);
  };

  return {
    tasks, activeTasks, doneTasks, totalPoints,
    addTask, completeTask, uncompleteTask,
    addSubtask, toggleSubtask, incrementPomodoro,
  };
}
