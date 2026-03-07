import { useState } from "react";
import type { Reward } from "../types";
import { DEFAULT_REWARDS } from "../constants";
import { uid, sounds } from "../utils";
import { useLocalStorage } from "./useLocalStorage";

export function useRewards(availablePoints: number) {
  const [rewards, setRewards]   = useLocalStorage<Reward[]>("tether:rewards", DEFAULT_REWARDS);
  const [spentPoints, setSpent] = useLocalStorage<number>("tether:spentPoints", 0);

  // Editing state (ephemeral — no need to persist)
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editCost, setEditCost]   = useState(0);

  // New reward form (ephemeral)
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName]   = useState("");
  const [newCost, setNewCost]   = useState(50);
  const [newIcon, setNewIcon]   = useState("gift");

  const claim = (id: string) => {
    const r = rewards.find(x => x.id === id);
    if (!r || r.claimed || availablePoints < r.cost) return;
    
    sounds.reward();
    
    setSpent(s => s + r.cost);
    setRewards(p => p.map(x => x.id === id ? { ...x, claimed: true } : x));
  };

  const resetClaim = (id: string) =>
    setRewards(p => p.map(r => r.id === id ? { ...r, claimed: false } : r));

  const remove = (id: string) =>
    setRewards(p => p.filter(r => r.id !== id));

  const startEdit = (r: Reward) => { setEditingId(r.id); setEditCost(r.cost); };

  const saveEdit = () => {
    if (editingId && editCost >= 5) {
      setRewards(p => p.map(r => r.id === editingId ? { ...r, cost: editCost } : r));
    }
    setEditingId(null);
  };

  const addCustom = () => {
    if (!newName.trim()) return;
    setRewards(p => [...p, {
      id: uid(), name: newName, cost: newCost, icon: newIcon, claimed: false,
    }]);
    setNewName(""); setNewCost(50); setNewIcon("gift"); setShowForm(false);
  };

  return {
    rewards, spentPoints,
    editingId, editCost, setEditCost,
    showForm, setShowForm, newName, setNewName, newCost, setNewCost, newIcon, setNewIcon,
    claim, resetClaim, remove, startEdit, saveEdit, addCustom,
  };
}