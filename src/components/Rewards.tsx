import { Star, Plus, Check, Pencil, Trash2 } from "lucide-react";
import type { Reward } from "../types";
import { RIcon } from "./Icons";

interface RewardsProps {
  availablePoints: number;
  totalPoints: number;
  spentPoints: number;
  rewards: Reward[];
  editingId: string | null;
  editCost: number;
  setEditCost: (n: number) => void;
  showForm: boolean;
  setShowForm: (b: boolean) => void;
  newName: string;
  setNewName: (s: string) => void;
  newCost: number;
  setNewCost: (n: number) => void;
  newIcon: string;
  setNewIcon: (s: string) => void;
  claim: (id: string) => void;
  resetClaim: (id: string) => void;
  remove: (id: string) => void;
  startEdit: (r: Reward) => void;
  saveEdit: () => void;
  addCustom: () => void;
}

const ICON_OPTS = ["smartphone", "cookie", "tv", "gamepad", "footprints", "moon", "pizza", "film", "gift", "anchor", "star", "sparkles"];

export const Rewards = ({
  availablePoints, totalPoints, spentPoints, rewards,
  editingId, editCost, setEditCost,
  showForm, setShowForm, newName, setNewName, newCost, setNewCost, newIcon, setNewIcon,
  claim, resetClaim, remove, startEdit, saveEdit, addCustom,
}: RewardsProps) => (
  <div>
    {/* Points Banner */}
    <div className="card" style={{ background: "linear-gradient(135deg, var(--accent-bg), #DCF0FF)", border: "1.5px solid var(--accent)", marginBottom: 20 }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "var(--accent)", textTransform: "uppercase", letterSpacing: 0.5, display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
          <Star size={14} strokeWidth={2.5} /> Available Points
        </div>
        <div style={{ fontSize: 40, fontWeight: 800, color: "var(--accent)", letterSpacing: -1, lineHeight: 1.2, marginTop: 4 }}>{availablePoints}</div>
        <div style={{ fontSize: 12, color: "var(--text-2)", marginTop: 4 }}>{totalPoints} earned · {spentPoints} spent</div>
      </div>
    </div>

    {/* Header */}
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
      <div className="section-title" style={{ margin: 0 }}>Rewards</div>
      <button className="btn btn-primary btn-sm" onClick={() => setShowForm(true)}><Plus size={14} /> Custom</button>
    </div>

    {/* Reward Cards */}
    {rewards.map(r => {
      const isEdit = editingId === r.id;
      return (
        <div className="reward-card" key={r.id}>
          <div className="reward-icon-box"><RIcon name={r.icon} size={22} /></div>
          <div className="reward-info">
            <div className="reward-name">{r.name}</div>
            {isEdit ? (
              <div className="reward-edit-cost">
                <Star size={11} strokeWidth={2.5} color="var(--text-3)" />
                <input type="number" value={editCost} onChange={e => setEditCost(Number(e.target.value))} min={5} step={5} onKeyDown={e => { if (e.key === "Enter") saveEdit(); }} />
                <button onClick={saveEdit}>Save</button>
              </div>
            ) : (
              <div className="reward-cost"><Star size={11} strokeWidth={2.5} /> {r.cost} points</div>
            )}
          </div>
          <div className="reward-actions">
            {r.claimed ? (
              <button className="claim-btn claimed" onClick={() => resetClaim(r.id)}><Check size={13} strokeWidth={2.5} /> Claimed</button>
            ) : availablePoints >= r.cost ? (
              <button className="claim-btn available" onClick={() => claim(r.id)}>Claim</button>
            ) : (
              <button className="claim-btn locked" disabled>{r.cost - availablePoints} more</button>
            )}
            <button className="reward-action-btn" onClick={() => isEdit ? saveEdit() : startEdit(r)} title="Edit cost"><Pencil size={13} /></button>
            <button className="reward-action-btn del" onClick={() => remove(r.id)} title="Remove"><Trash2 size={13} /></button>
          </div>
        </div>
      );
    })}

    {/* Add Custom Modal */}
    {showForm && (
      <div className="modal-overlay" onClick={() => setShowForm(false)}>
        <div className="modal-sheet" onClick={e => e.stopPropagation()}>
          <div className="modal-title">Add Custom Reward</div>
          <div className="form-group"><label className="form-label">Name</label><input value={newName} onChange={e => setNewName(e.target.value)} placeholder="What motivates you?" /></div>
          <div className="form-group"><label className="form-label">Icon</label>
            <div className="icon-picker">
              {ICON_OPTS.map(ico => <button key={ico} className={`icon-pick-btn ${newIcon === ico ? "selected" : ""}`} onClick={() => setNewIcon(ico)}><RIcon name={ico} size={18} /></button>)}
            </div>
          </div>
          <div className="form-group"><label className="form-label">Cost (points)</label><input type="number" value={newCost} onChange={e => setNewCost(Number(e.target.value))} min={5} step={5} /></div>
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowForm(false)}>Cancel</button>
            <button className="btn btn-primary" style={{ flex: 1 }} onClick={addCustom}>Add Reward</button>
          </div>
        </div>
      </div>
    )}
  </div>
);
