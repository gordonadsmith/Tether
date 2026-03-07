/** Ocean-themed CSS for Tether. Injected via <style> tag in App. */
export const styles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
:root{--bg:#F5F9FD;--surface:#FFFFFF;--surface-2:#EDF4FB;--border:#C9D9EA;--text:#1A2B3F;--text-2:#5A7088;--text-3:#8FA3B8;--accent:#0C8CE9;--accent-hover:#0A74C4;--accent-bg:#EBF5FF;--accent-2:#06A5B4;--accent-2-bg:#E8FAFE;--success:#0D9488;--success-bg:#EDFCF9;--warning:#D4870E;--warning-bg:#FFF9EB;--radius:16px;--radius-sm:10px;--radius-xs:6px;--shadow:0 1px 3px rgba(12,44,72,.04),0 4px 14px rgba(12,44,72,.03);--shadow-lg:0 4px 18px rgba(12,44,72,.06),0 12px 36px rgba(12,44,72,.04)}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'DM Sans',sans-serif;background:var(--bg);color:var(--text);-webkit-font-smoothing:antialiased}

/* ── App Shell ── */
.app{max-width:480px;margin:0 auto;min-height:100vh;display:flex;flex-direction:column;background:var(--bg)}
.header{padding:20px 20px 12px;display:flex;align-items:center;justify-content:space-between}
.content{flex:1;padding:0 20px 100px;overflow-y:auto}
.tab-bar{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:480px;display:flex;justify-content:space-around;background:var(--surface);border-top:1px solid var(--border);padding:6px 0;padding-bottom:max(6px,env(safe-area-inset-bottom));z-index:100}
.tab-btn{display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:none;color:var(--text-3);font-family:'DM Sans',sans-serif;font-size:10px;font-weight:500;cursor:pointer;padding:4px 12px;border-radius:12px;transition:all .2s}
.tab-btn.active{color:var(--accent)}
.tab-btn .tab-icon{transition:transform .2s}
.tab-btn.active .tab-icon{transform:scale(1.12)}

/* ── Logo ── */
.tether-logo-text{font-family:'DM Sans',sans-serif;font-size:26px;font-weight:800;letter-spacing:-1px;background:linear-gradient(135deg,#0C8CE9 0%,#0670B8 50%,#06A5B4 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;line-height:1}
.tether-logo-line{position:absolute;left:3px;right:1px;top:48%;height:3px;background:var(--bg);border-radius:2px}
.tether-logo-thread{position:absolute;left:5px;right:3px;top:48%;height:1px;background:linear-gradient(90deg,#0C8CE9,#06A5B4);opacity:.25;transform:translateY(.5px)}

/* ── Header Pills ── */
.header-pills{display:flex;gap:8px;align-items:center}
.pill{display:flex;align-items:center;gap:5px;padding:5px 12px;border-radius:20px;font-weight:600;font-size:13px}
.pill-streak{background:var(--accent-bg);color:var(--accent)}
.pill-points{background:var(--warning-bg);color:var(--warning)}

/* ── Shared ── */
.section-title{font-size:17px;font-weight:700;margin:20px 0 12px;letter-spacing:-.3px}
.card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:16px;margin-bottom:12px;box-shadow:var(--shadow);transition:box-shadow .2s ease}
.card:hover{box-shadow:var(--shadow-lg)}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:20px;display:inline-flex;align-items:center;gap:3px}
.category-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}

/* ── Tasks ── */
.task-card{display:flex;gap:12px;align-items:flex-start}
.task-check{width:22px;height:22px;border-radius:50%;border:2px solid var(--border);cursor:pointer;flex-shrink:0;margin-top:2px;display:flex;align-items:center;justify-content:center;transition:background .2s ease,border-color .2s ease,color .2s ease;background:none;color:white}
.task-check:hover{border-color:var(--success);background:var(--success-bg)}
.task-check.done{background:var(--success);border-color:var(--success)}
.task-check.done:hover{background:var(--warning);border-color:var(--warning)}
.task-content{flex:1;min-width:0}
.task-text{font-size:14px;font-weight:500;line-height:1.4;word-wrap:break-word}
.task-text.done{text-decoration:line-through;color:var(--text-3)}
.task-meta{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap;align-items:center}
.sched-btn-inline{background:none;border:none;cursor:pointer;color:var(--text-3);padding:2px;border-radius:6px;display:flex;align-items:center;justify-content:center;transition:all .15s}
.sched-btn-inline:hover{color:var(--accent);background:var(--accent-bg)}

/* ── Subtasks ── */
.subtask-area{margin-top:10px;padding-top:10px;border-top:1px solid var(--border)}
.subtask-item{display:flex;align-items:center;gap:8px;padding:4px 0;font-size:13px;color:var(--text-2)}
.subtask-check{width:16px;height:16px;border-radius:4px;border:1.5px solid var(--border);cursor:pointer;background:none;display:flex;align-items:center;justify-content:center;color:white;flex-shrink:0;transition:background .15s ease,border-color .15s ease,color .15s ease}
.subtask-check.done{background:var(--success);border-color:var(--success)}
.subtask-input-row{display:flex;gap:6px;margin-top:6px}
.expand-btn{background:none;border:none;color:var(--accent);font-size:12px;font-weight:500;cursor:pointer;font-family:'DM Sans',sans-serif;padding:2px 0;display:inline-flex;align-items:center;gap:4px}
.progress-bar-bg{height:4px;background:var(--border);border-radius:2px;overflow:hidden;margin-top:6px}
.progress-bar-fill{height:100%;border-radius:2px;transition:width .3s}

/* ── Form Elements ── */
input,textarea{font-family:'DM Sans',sans-serif;font-size:14px;border:1.5px solid var(--border);border-radius:var(--radius-sm);padding:10px 14px;background:var(--surface);color:var(--text);width:100%;outline:none;transition:all .2s}
input:focus,textarea:focus{border-color:var(--accent);box-shadow:0 0 0 3px rgba(12,140,233,.08)}
select{font-family:'DM Sans',sans-serif;font-size:14px;border:1.5px solid var(--border);border-radius:var(--radius-sm);padding:10px 14px;background:var(--surface);color:var(--text);width:100%;outline:none;cursor:pointer}
.btn{font-family:'DM Sans',sans-serif;font-weight:600;font-size:14px;border:none;border-radius:var(--radius-sm);padding:10px 20px;cursor:pointer;transition:all .2s;display:inline-flex;align-items:center;gap:6px;justify-content:center}
.btn-primary{background:var(--accent);color:white}
.btn-primary:hover{background:var(--accent-hover);transform:translateY(-1px)}
.btn-secondary{background:var(--surface-2);color:var(--text);border:1px solid var(--border)}
.btn-secondary:hover{background:var(--border)}
.btn-sm{padding:6px 12px;font-size:12px}
.btn-ghost{background:none;color:var(--text-2);border:none;padding:6px 10px;font-size:12px;font-weight:500;cursor:pointer;font-family:'DM Sans',sans-serif;display:inline-flex;align-items:center;gap:4px}
.btn-ghost:hover{color:var(--text)}

/* ── Modal ── */
.modal-overlay{position:fixed;inset:0;background:rgba(12,44,72,.25);display:flex;align-items:flex-end;justify-content:center;z-index:200;animation:fadeIn .15s;backdrop-filter:blur(2px)}
.modal-sheet{background:var(--surface);border-radius:20px 20px 0 0;padding:24px 20px;width:100%;max-width:480px;max-height:80vh;overflow-y:auto;animation:slideUp .25s ease-out}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes slideUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
.modal-title{font-size:18px;font-weight:700;margin-bottom:16px}
.form-group{margin-bottom:14px}
.form-label{font-size:12px;font-weight:600;color:var(--text-2);margin-bottom:6px;display:block}
.form-row{display:flex;gap:10px}

/* ── Empty State ── */
.empty-state{text-align:center;padding:40px 20px;color:var(--text-3)}
.empty-state-icon{margin-bottom:10px;display:flex;justify-content:center}
.empty-state-text{font-size:14px;font-weight:500}

/* ── Pomodoro ── */
.pomo-ring{position:relative;width:240px;height:240px;margin:24px auto}
.pomo-ring>svg.ring-svg{transform:rotate(-90deg)}
.pomo-ring .time-display{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);text-align:center}
.pomo-time{font-family:'JetBrains Mono',monospace;font-size:42px;font-weight:500;letter-spacing:-1px}
.pomo-label{font-size:13px;color:var(--text-2);font-weight:500;margin-top:2px}
.pomo-controls{display:flex;justify-content:center;gap:12px;margin-top:16px}
.pomo-dots{display:flex;justify-content:center;gap:8px;margin-top:16px}
.pomo-dot{width:10px;height:10px;border-radius:50%;background:var(--border);transition:background .2s}
.pomo-dot.filled{background:var(--accent)}

/* ── Focus Steps ── */
.focus-task-card{background:var(--accent-bg);border:1.5px solid var(--accent);border-radius:var(--radius);padding:14px;margin-bottom:16px;text-align:center}
.focus-task-label{font-size:11px;font-weight:600;color:var(--accent);text-transform:uppercase;letter-spacing:.5px;display:flex;align-items:center;justify-content:center;gap:5px}
.focus-task-name{font-size:16px;font-weight:700;margin-top:4px}
.focus-complete-btn{flex:1;font-family:'DM Sans',sans-serif;font-weight:700;font-size:14px;border:2px solid var(--success);border-radius:var(--radius-sm);padding:12px 16px;cursor:pointer;transition:background .2s ease,color .2s ease,border-color .2s ease;display:flex;align-items:center;justify-content:center;gap:8px;background:var(--success-bg);color:var(--success)}
.focus-complete-btn:hover{background:var(--success);color:white;transform:translateY(-1px);box-shadow:0 4px 12px rgba(13,148,136,.2)}
.focus-steps-section{margin-top:24px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:16px}
.focus-steps-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.focus-steps-title{font-size:14px;font-weight:700;display:flex;align-items:center;gap:6px}
.focus-steps-progress{font-size:12px;font-weight:600;color:var(--text-3)}
.focus-steps-progress .done-count{color:var(--success)}

/* ── Time Blocks ── */
.hour-row{display:flex;align-items:flex-start;min-height:48px;border-top:1px solid var(--border);position:relative}
.hour-label{width:50px;font-size:11px;color:var(--text-3);font-weight:500;padding-top:4px;flex-shrink:0;font-family:'JetBrains Mono',monospace}
.hour-content{flex:1;position:relative;min-height:48px}
.block-chip{position:absolute;left:0;right:8px;border-radius:var(--radius-xs);padding:6px 10px;font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:default;display:flex;align-items:center;justify-content:space-between}
.block-chip .remove-block{background:none;border:none;cursor:pointer;opacity:.4;padding:0 2px;display:flex;align-items:center}
.block-chip .remove-block:hover{opacity:1}

/* ── Brain Dump ── */
.dump-item{display:flex;align-items:center;gap:8px;padding:10px 14px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm);margin-bottom:8px}
.dump-item-text{flex:1;font-size:14px}
.priority-btns{display:flex;gap:4px}
.priority-btn{font-size:11px;font-weight:600;padding:4px 10px;border-radius:12px;border:1.5px solid;cursor:pointer;background:white;font-family:'DM Sans',sans-serif;transition:all .15s;display:inline-flex;align-items:center;gap:3px}
.priority-btn:disabled{opacity:.25;cursor:not-allowed}
.priority-btn:not(:disabled):hover{transform:scale(1.05)}
.slots-info{display:flex;gap:10px;margin-bottom:16px;flex-wrap:wrap}
.slot-badge{font-size:12px;font-weight:600;padding:4px 12px;border-radius:20px;display:flex;align-items:center;gap:5px}

/* ── Rewards ── */
.reward-card{display:flex;align-items:center;gap:12px;padding:14px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);margin-bottom:10px;box-shadow:var(--shadow)}
.reward-icon-box{width:44px;height:44px;display:flex;align-items:center;justify-content:center;background:var(--surface-2);border-radius:12px;flex-shrink:0;color:var(--text-2)}
.reward-info{flex:1;min-width:0}
.reward-name{font-size:14px;font-weight:600}
.reward-cost{font-size:12px;color:var(--text-2);display:flex;align-items:center;gap:3px}
.claim-btn{font-family:'DM Sans',sans-serif;font-weight:600;font-size:12px;padding:6px 14px;border-radius:20px;border:none;cursor:pointer;transition:all .2s;flex-shrink:0;display:inline-flex;align-items:center;gap:4px}
.claim-btn.available{background:var(--success);color:white}
.claim-btn.available:hover{background:#0B7E74}
.claim-btn.claimed{background:var(--success-bg);color:var(--success)}
.claim-btn.locked{background:var(--surface-2);color:var(--text-3);cursor:not-allowed}
.reward-actions{display:flex;gap:4px;flex-shrink:0;align-items:center}
.reward-action-btn{width:28px;height:28px;border-radius:8px;border:none;background:none;cursor:pointer;display:flex;align-items:center;justify-content:center;color:var(--text-3);transition:all .15s}
.reward-action-btn:hover{background:var(--surface-2);color:var(--text-2)}
.reward-action-btn.del:hover{background:#FEE2E2;color:#E04A4A}
.reward-edit-cost{display:flex;align-items:center;gap:6px;margin-top:4px}
.reward-edit-cost input{width:70px;padding:4px 8px;font-size:12px;border-radius:6px;text-align:center}
.reward-edit-cost button{font-family:'DM Sans',sans-serif;font-size:11px;font-weight:600;padding:4px 10px;border-radius:6px;border:none;cursor:pointer;background:var(--accent);color:white}
.icon-picker{display:flex;gap:6px;flex-wrap:wrap}
.icon-pick-btn{width:40px;height:40px;border-radius:10px;border:1.5px solid var(--border);background:var(--surface);cursor:pointer;display:flex;align-items:center;justify-content:center;color:var(--text-2);transition:all .15s}
.icon-pick-btn.selected{border-color:var(--accent);background:var(--accent-bg);color:var(--accent)}

/* ── Dashboard Enhanced ── */
.welcome-card{background:linear-gradient(155deg,#EBF5FF 0%,#E0F2FE 35%,#E8FAFE 70%,#EDFCF9 100%);border:1.5px solid #B8D9F0;border-radius:var(--radius);padding:24px 20px;margin-bottom:16px;text-align:center;position:relative;overflow:hidden}
.welcome-card::before{content:'';position:absolute;top:-40px;right:-40px;width:120px;height:120px;background:radial-gradient(circle,rgba(12,140,233,.07),transparent 70%);border-radius:50%}
.welcome-card::after{content:'';position:absolute;bottom:-30px;left:-30px;width:100px;height:100px;background:radial-gradient(circle,rgba(6,165,180,.06),transparent 70%);border-radius:50%}
.welcome-greeting{font-size:20px;font-weight:800;letter-spacing:-.4px;color:var(--text);margin-bottom:4px;position:relative}
.welcome-sub{font-size:13px;color:var(--text-2);font-weight:400;line-height:1.5;position:relative}
.quick-add-bar{display:flex;gap:8px;margin-bottom:16px;align-items:stretch}
.quick-add-input-wrap{flex:1;position:relative;display:flex;align-items:center}
.quick-add-input-wrap input{padding-right:42px;border-radius:14px;height:46px}
.quick-add-send{position:absolute;right:6px;width:34px;height:34px;border-radius:10px;border:none;background:var(--accent);color:white;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s;opacity:.35}
.quick-add-send.has-text{opacity:1}
.quick-add-send.has-text:hover{background:var(--accent-hover);transform:scale(1.05)}
.quick-opt-btn{width:46px;height:46px;border-radius:14px;border:1.5px solid var(--border);background:var(--surface);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .15s;flex-shrink:0}
.quick-opt-btn:hover{border-color:var(--accent)}
.quick-dropdown{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;padding:10px 12px;background:var(--surface);border:1px solid var(--border);border-radius:12px;animation:fadeIn .12s;align-items:center}
.quick-dropdown-label{font-size:11px;font-weight:600;color:var(--text-3);margin-right:4px}
.quick-chip{font-size:11px;font-weight:600;padding:5px 12px;border-radius:20px;border:1.5px solid;cursor:pointer;background:white;font-family:'DM Sans',sans-serif;transition:all .15s;display:inline-flex;align-items:center;gap:3px}
.quick-chip:hover{transform:scale(1.04)}
.action-cards{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px}
.action-card{background:var(--surface);border:1.5px solid var(--border);border-radius:var(--radius);padding:16px 14px;cursor:pointer;transition:all .2s;display:flex;flex-direction:column;gap:8px;text-align:left}
.action-card:hover{border-color:var(--accent);box-shadow:var(--shadow-lg);transform:translateY(-2px)}
.action-card-icon{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center}
.action-card-title{font-size:13px;font-weight:700;letter-spacing:-.2px}
.action-card-desc{font-size:11px;color:var(--text-2);line-height:1.4}
.action-card-arrow{display:flex;align-items:center;gap:3px;font-size:11px;font-weight:600;margin-top:auto}
.stats-row{display:flex;gap:8px;margin-bottom:16px}
.stat-mini{flex:1;background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:10px;display:flex;align-items:center;gap:8px}
.stat-mini-value{font-size:18px;font-weight:800;letter-spacing:-.3px}
.stat-mini-label{font-size:10px;color:var(--text-3);font-weight:500}

/* ── Unscheduled Tray ── */
.unsched-tray{margin-bottom:16px}
.unsched-header{display:flex;align-items:center;margin-bottom:8px}
.unsched-title{font-size:13px;font-weight:600;color:var(--text-2);display:flex;align-items:center;gap:5px}
.unsched-count{background:var(--accent-bg);color:var(--accent);font-size:11px;font-weight:700;padding:1px 7px;border-radius:10px}
.unsched-scroll{display:flex;gap:8px;overflow-x:auto;padding-bottom:6px;-webkit-overflow-scrolling:touch}
.unsched-scroll::-webkit-scrollbar{display:none}
.unsched-card{flex-shrink:0;width:180px;background:var(--surface);border:1.5px solid var(--border);border-radius:12px;padding:12px;cursor:pointer;transition:all .2s;display:flex;flex-direction:column;gap:8px}
.unsched-card:hover{border-color:var(--accent);box-shadow:var(--shadow-lg);transform:translateY(-1px)}
.unsched-card-text{font-size:13px;font-weight:500;line-height:1.3;flex:1;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.unsched-card-action{display:flex;align-items:center;gap:4px;font-size:11px;font-weight:600;color:var(--accent);margin-top:auto}

@media(min-width:768px){.app{border-left:1px solid var(--border);border-right:1px solid var(--border)}}

/* ── Daily Progress Ring ── */
.daily-ring-card{
  background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);
  padding:18px 16px 14px;margin-bottom:16px;box-shadow:var(--shadow)
}
.daily-ring-layout{display:flex;align-items:center;gap:16px}
.daily-ring-svg-wrap{position:relative;flex-shrink:0;width:160px;height:160px}
.daily-ring-center{
  position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);text-align:center
}
.daily-ring-pct{font-size:28px;font-weight:800;letter-spacing:-1px;color:var(--text);line-height:1}
.daily-ring-label{font-size:11px;color:var(--text-3);font-weight:500;margin-top:2px}
.daily-ring-arc{
  transition:stroke-dashoffset 0.8s cubic-bezier(0.34,1.56,0.64,1);
}
.daily-ring-details{flex:1;min-width:0}
.daily-ring-legend{display:flex;flex-direction:column;gap:8px;margin-bottom:12px}
.ring-legend-item{display:flex;align-items:center;gap:6px;font-size:12px}
.ring-legend-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.ring-legend-text{color:var(--text-2);font-weight:500;flex:1}
.ring-legend-value{font-weight:700;font-size:13px;color:var(--text);font-family:'JetBrains Mono',monospace}

.daily-streak-box{
  display:flex;align-items:center;gap:8px;padding:8px 10px;
  background:linear-gradient(135deg,var(--accent-bg),#E0F2FE);
  border-radius:10px;border:1px solid rgba(12,140,233,0.1)
}
.daily-streak-flame{flex-shrink:0;display:flex;align-items:center}
.daily-streak-count{font-size:13px;font-weight:700;color:var(--text);line-height:1.2}
.daily-streak-sub{font-size:10px;color:var(--text-2);font-weight:400;margin-top:1px}
.daily-streak-best{
  margin-left:auto;flex-shrink:0;display:flex;align-items:center;gap:3px;
  font-size:11px;font-weight:700;color:var(--warning);
  background:var(--warning-bg);padding:2px 8px;border-radius:8px
}

.daily-ring-motivation{
  text-align:center;font-size:12px;font-weight:500;color:var(--text-2);
  margin-top:10px;padding-top:10px;border-top:1px solid var(--border)
}

/* ── "Just 5 Minutes" Button ── */
.just5-btn{
  width:100%;display:flex;align-items:center;gap:12px;padding:14px 16px;
  background:linear-gradient(135deg,#EDFCF9,#E0FAF5);
  border:1.5px solid rgba(13,148,136,0.2);border-radius:var(--radius);
  cursor:pointer;transition:all .2s;margin-bottom:16px;
  font-family:'DM Sans',sans-serif;text-align:left;color:var(--text)
}
.just5-btn:hover{
  border-color:var(--success);box-shadow:0 4px 16px rgba(13,148,136,0.1);
  transform:translateY(-1px)
}
.just5-icon{
  width:40px;height:40px;border-radius:12px;background:var(--success);
  display:flex;align-items:center;justify-content:center;color:white;flex-shrink:0
}
.just5-title{font-size:14px;font-weight:700;color:var(--success)}
.just5-desc{font-size:11px;color:var(--text-2);margin-top:1px}
.just5-task{font-size:11px;color:var(--text-3);margin-top:3px;font-style:italic}

/* ── 5-Min Completion Modal ── */
.fivemin-modal{
  background:var(--surface);border-radius:24px 24px 0 0;padding:32px 24px 28px;
  width:100%;max-width:480px;text-align:center;animation:slideUp .3s cubic-bezier(0.34,1.2,0.64,1)
}
.fivemin-celebration{
  display:flex;justify-content:center;margin-bottom:16px
}
.fivemin-sparkle{
  width:64px;height:64px;border-radius:50%;
  background:linear-gradient(135deg,var(--accent-bg),#E0F2FE);
  display:flex;align-items:center;justify-content:center;
  color:var(--accent);animation:fiveMinPop .5s cubic-bezier(0.34,1.56,0.64,1)
}
@keyframes fiveMinPop{
  0%{transform:scale(0) rotate(-20deg);opacity:0}
  60%{transform:scale(1.2) rotate(5deg);opacity:1}
  100%{transform:scale(1) rotate(0deg);opacity:1}
}
.fivemin-title{
  font-size:22px;font-weight:800;letter-spacing:-.5px;color:var(--text);margin-bottom:6px
}
.fivemin-message{
  font-size:14px;color:var(--text-2);line-height:1.5;margin-bottom:24px;
  max-width:300px;margin-left:auto;margin-right:auto
}
.fivemin-continue{
  width:100%;padding:14px 20px;border-radius:var(--radius-sm);border:none;
  background:var(--accent);color:white;font-family:'DM Sans',sans-serif;
  font-size:15px;font-weight:700;cursor:pointer;display:flex;align-items:center;
  justify-content:center;gap:8px;transition:all .2s;margin-bottom:10px
}
.fivemin-continue:hover{background:var(--accent-hover);transform:translateY(-1px)}
.fivemin-done{
  width:100%;padding:10px 20px;border-radius:var(--radius-sm);
  border:1.5px solid var(--border);background:transparent;color:var(--text-2);
  font-family:'DM Sans',sans-serif;font-size:13px;font-weight:500;
  cursor:pointer;transition:all .2s
}
.fivemin-done:hover{border-color:var(--text-3);color:var(--text)}

.fivemin-tasklist{
  display:flex;flex-direction:column;gap:6px;max-height:240px;overflow-y:auto;
  margin-bottom:4px;padding:2px 0
}
.fivemin-task-option{
  display:flex;align-items:center;gap:10px;padding:12px 14px;
  background:var(--surface-2);border:1.5px solid var(--border);border-radius:12px;
  cursor:pointer;transition:all .2s;font-family:'DM Sans',sans-serif;
  text-align:left;color:var(--text)
}
.fivemin-task-option:hover{
  border-color:var(--accent);background:var(--accent-bg);transform:translateY(-1px);
  box-shadow:0 2px 8px rgba(12,140,233,.08)
}

/* ── Onboarding ── */
.onboard-overlay{
  position:fixed;inset:0;z-index:400;
  background:linear-gradient(180deg,#EBF5FF 0%,var(--bg) 100%);
  display:flex;align-items:center;justify-content:center;padding:20px;
  animation:morningFadeIn .4s ease-out
}
.onboard-container{width:100%;max-width:420px;display:flex;flex-direction:column;align-items:center}
.onboard-dots{display:flex;gap:6px;margin-bottom:24px}
.onboard-dot{width:8px;height:8px;border-radius:50%;background:var(--border);transition:all .3s}
.onboard-dot.filled{background:var(--accent);opacity:0.4}
.onboard-dot.active{background:var(--accent);opacity:1;width:20px;border-radius:4px}
.onboard-step{
  background:var(--surface);border-radius:24px;padding:36px 28px 28px;
  box-shadow:0 8px 40px rgba(12,44,72,0.08);text-align:center;width:100%;
  animation:morningSlideUp .4s cubic-bezier(0.34,1.2,0.64,1) both
}
.onboard-welcome{padding-top:48px}
.onboard-logo-wrap{display:flex;justify-content:center;margin-bottom:20px;transform:scale(1.3)}
.onboard-hero-text{font-size:20px;font-weight:800;letter-spacing:-.5px;color:var(--text);margin-bottom:8px;line-height:1.3}
.onboard-sub-text{font-size:14px;color:var(--text-2);line-height:1.6;max-width:320px;margin:0 auto 28px}
.onboard-step-icon{
  width:56px;height:56px;border-radius:50%;display:flex;align-items:center;
  justify-content:center;margin:0 auto 16px;
  animation:morningIconPop .4s .1s cubic-bezier(0.34,1.56,0.64,1) both
}
.onboard-title{font-size:20px;font-weight:800;letter-spacing:-.4px;color:var(--text);margin-bottom:6px}
.onboard-desc{font-size:14px;color:var(--text-2);line-height:1.6;max-width:320px;margin:0 auto 20px}
.onboard-name-input{
  width:100%;max-width:280px;text-align:center;font-size:18px;font-weight:600;
  padding:14px 20px;border-radius:16px;border:2px solid var(--border);
  background:var(--surface-2);margin:0 auto;display:block;transition:all .2s
}
.onboard-name-input:focus{border-color:var(--accent);background:var(--surface);box-shadow:0 0 0 4px rgba(12,140,233,0.08)}
.onboard-goals{display:flex;flex-direction:column;gap:8px;text-align:left}
.onboard-goal{
  display:flex;align-items:center;gap:12px;padding:12px 14px;
  background:var(--surface-2);border:1.5px solid var(--border);border-radius:14px;
  cursor:pointer;transition:all .2s;font-family:'DM Sans',sans-serif;color:var(--text)
}
.onboard-goal:hover{border-color:var(--accent);background:var(--accent-bg)}
.onboard-goal.selected{border-color:var(--accent);background:var(--accent-bg)}
.onboard-goal-icon{
  width:36px;height:36px;border-radius:10px;background:var(--surface);
  display:flex;align-items:center;justify-content:center;color:var(--accent);flex-shrink:0
}
.onboard-goal.selected .onboard-goal-icon{background:var(--accent);color:white}
.onboard-goal-info{flex:1}
.onboard-goal-label{font-size:13px;font-weight:700}
.onboard-goal-desc{font-size:11px;color:var(--text-2);margin-top:1px}
.onboard-goal-check{
  width:24px;height:24px;border-radius:50%;background:var(--accent);color:white;
  display:flex;align-items:center;justify-content:center;flex-shrink:0;
  animation:morningIconPop .25s cubic-bezier(0.34,1.56,0.64,1)
}
.onboard-tour-badge{
  font-size:11px;font-weight:600;color:var(--accent);background:var(--accent-bg);
  padding:4px 12px;border-radius:20px;display:inline-block;margin-bottom:12px
}
.onboard-tip{
  display:flex;align-items:center;gap:6px;padding:10px 14px;
  background:var(--warning-bg);border-radius:10px;font-size:12px;
  color:var(--warning);font-weight:500;text-align:left
}
.onboard-complete-icon{
  width:64px;height:64px;border-radius:50%;background:var(--success-bg);color:var(--success);
  display:flex;align-items:center;justify-content:center;margin:0 auto 16px;
  animation:morningIconPop .4s .1s cubic-bezier(0.34,1.56,0.64,1) both
}
.onboard-nav{display:flex;justify-content:space-between;align-items:center;width:100%;margin-top:20px;gap:12px}
.onboard-btn-primary{
  padding:12px 24px;border-radius:var(--radius-sm);border:none;
  background:var(--accent);color:white;font-family:'DM Sans',sans-serif;
  font-size:15px;font-weight:700;cursor:pointer;display:flex;align-items:center;
  gap:8px;transition:all .2s;margin-left:auto
}
.onboard-btn-primary:hover{background:var(--accent-hover);transform:translateY(-1px)}
.onboard-btn-final{
  width:100%;justify-content:center;padding:14px 24px;margin-left:0;
  background:linear-gradient(135deg,var(--accent),var(--accent-hover));
  box-shadow:0 4px 16px rgba(12,140,233,.2)
}
.onboard-btn-ghost{
  padding:10px 16px;border:none;background:none;color:var(--text-2);
  font-family:'DM Sans',sans-serif;font-size:13px;font-weight:500;
  cursor:pointer;display:flex;align-items:center;gap:4px;transition:color .2s
}
.onboard-btn-ghost:hover{color:var(--text)}

/* ── Morning Welcome Overlay ── */
.morning-overlay{
  position:fixed;inset:0;z-index:300;
  background:linear-gradient(170deg,#EBF5FF 0%,#E0F2FE 25%,#F5F9FD 50%,#E8FAFE 75%,#EDFCF9 100%);
  display:flex;align-items:center;justify-content:center;
  animation:morningFadeIn .6s ease-out
}
@keyframes morningFadeIn{
  from{opacity:0} to{opacity:1}
}
.morning-content{
  width:100%;max-width:420px;padding:24px 28px;text-align:center;
  position:relative;overflow:hidden;
  animation:morningSlideUp .7s cubic-bezier(0.34,1.2,0.64,1)
}
@keyframes morningSlideUp{
  from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)}
}
.morning-wave{
  position:fixed;bottom:0;left:0;right:0;height:60px;color:var(--accent);pointer-events:none
}
.morning-wave-1{opacity:.04;animation:morningWaveDrift 8s ease-in-out infinite alternate}
.morning-wave-2{opacity:.03;animation:morningWaveDrift 10s ease-in-out infinite alternate-reverse;height:50px}
@keyframes morningWaveDrift{
  from{transform:translateX(-10px)} to{transform:translateX(10px)}
}

.morning-spacer{height:20px}

.morning-icon-wrap{display:flex;justify-content:center;margin-bottom:20px}
.morning-icon{
  width:64px;height:64px;border-radius:50%;
  background:linear-gradient(135deg,rgba(12,140,233,.08),rgba(6,165,180,.08));
  display:flex;align-items:center;justify-content:center;color:var(--accent);
  animation:morningIconFloat 3s ease-in-out infinite alternate
}
@keyframes morningIconFloat{
  from{transform:translateY(0)} to{transform:translateY(-6px)}
}

.morning-greeting{
  font-family:'DM Sans',sans-serif;font-size:28px;font-weight:800;
  letter-spacing:-.8px;color:var(--text);margin-bottom:8px;line-height:1.1
}
.morning-encourage{
  font-size:14px;color:var(--text-2);line-height:1.5;margin-bottom:16px;
  max-width:320px;margin-left:auto;margin-right:auto
}

.morning-streak-pill{
  display:inline-flex;align-items:center;gap:5px;
  padding:5px 14px;border-radius:20px;
  background:var(--accent-bg);color:var(--accent);
  font-size:13px;font-weight:600;margin-bottom:16px
}

.morning-carryover{
  font-size:13px;color:var(--text-3);line-height:1.5;margin-bottom:28px;
  max-width:300px;margin-left:auto;margin-right:auto
}

.morning-actions{
  display:flex;flex-direction:column;gap:10px;margin-bottom:24px;
  max-width:360px;margin-left:auto;margin-right:auto
}
.morning-btn-primary{
  display:flex;align-items:center;gap:12px;padding:16px 18px;
  background:var(--surface);border:1.5px solid var(--border);border-radius:var(--radius);
  cursor:pointer;font-family:'DM Sans',sans-serif;text-align:left;
  color:var(--text);transition:all .2s;box-shadow:var(--shadow)
}
.morning-btn-primary:hover{
  border-color:var(--accent);box-shadow:var(--shadow-lg);transform:translateY(-2px)
}
.morning-btn-title{font-size:14px;font-weight:700;color:var(--accent)}
.morning-btn-desc{font-size:11px;color:var(--text-2);margin-top:2px}

.morning-btn-skip{
  background:none;border:none;padding:10px;cursor:pointer;
  font-family:'DM Sans',sans-serif;font-size:13px;font-weight:500;
  color:var(--text-3);transition:color .2s
}
.morning-btn-skip:hover{color:var(--text-2)}

.morning-footer{
  font-size:11px;color:var(--text-3);font-style:italic;opacity:.7
}

/* ── Post Brain Dump Completion Modal ── */
.dump-done-modal{
  background:var(--surface);border-radius:24px 24px 0 0;padding:32px 24px 28px;
  width:100%;max-width:480px;text-align:center;animation:slideUp .3s cubic-bezier(0.34,1.2,0.64,1)
}
.dump-done-icon{
  display:flex;justify-content:center;margin-bottom:14px;
  color:var(--success);animation:fiveMinPop .5s cubic-bezier(0.34,1.56,0.64,1)
}
.dump-done-title{
  font-size:20px;font-weight:800;letter-spacing:-.4px;color:var(--text);margin-bottom:6px
}
.dump-done-message{
  font-size:13px;color:var(--text-2);line-height:1.6;margin-bottom:24px;
  max-width:300px;margin-left:auto;margin-right:auto
}
.dump-done-focus{
  width:100%;padding:14px 18px;border-radius:var(--radius-sm);border:none;
  background:var(--accent);color:white;font-family:'DM Sans',sans-serif;
  font-size:15px;font-weight:700;cursor:pointer;display:flex;align-items:center;
  gap:10px;transition:all .2s;margin-bottom:10px
}
.dump-done-focus:hover{background:var(--accent-hover);transform:translateY(-1px)}
.dump-done-skip{
  width:100%;padding:10px 20px;border-radius:var(--radius-sm);
  border:none;background:transparent;color:var(--text-3);
  font-family:'DM Sans',sans-serif;font-size:13px;font-weight:500;cursor:pointer;
  transition:color .2s
}
.dump-done-skip:hover{color:var(--text-2)}

/* ── Google Calendar Integration ── */
.gcal-connect-btn{
  width:100%;display:flex;align-items:center;gap:12px;padding:14px 16px;
  background:linear-gradient(135deg,#E8F0FE,#F0F6FF);border:1.5px solid #B8D4F0;
  border-radius:var(--radius);cursor:pointer;transition:all .2s;margin-bottom:14px;
  font-family:'DM Sans',sans-serif;text-align:left;color:var(--text)
}
.gcal-connect-btn:hover{border-color:#4285F4;box-shadow:var(--shadow-lg);transform:translateY(-1px)}
.gcal-connect-title{font-size:13px;font-weight:700;color:#1A73E8}
.gcal-connect-desc{font-size:11px;color:var(--text-2);margin-top:1px}

.gcal-connected-bar{
  display:flex;align-items:center;gap:6px;padding:8px 12px;
  background:#E8F0FE;border-radius:10px;font-size:12px;font-weight:500;
  color:#1A73E8;margin-bottom:12px
}

.gcal-error{
  padding:8px 12px;background:#FEE2E2;border-radius:10px;
  font-size:12px;color:#DC2626;margin-bottom:12px
}

.gcal-allday-bar{
  display:flex;align-items:center;gap:8px;padding:8px 12px;
  background:var(--surface);border:1px solid var(--border);
  border-radius:10px;margin-bottom:12px;overflow-x:auto;flex-wrap:nowrap
}
.gcal-allday-label{
  font-size:10px;font-weight:700;color:var(--text-3);
  text-transform:uppercase;letter-spacing:.5px;flex-shrink:0
}
.gcal-allday-chip{
  font-size:11px;font-weight:600;padding:3px 10px;border-radius:8px;
  background:#E8F0FE;color:#1A73E8;border-left:3px solid;
  white-space:nowrap;flex-shrink:0
}

.gcal-event-chip{font-size:11px !important;opacity:.85}
.gcal-event-chip:hover{opacity:1}

@keyframes gcalSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
.gcal-spin{animation:gcalSpin 1s linear infinite}

/* ═══════════════════════════════════════════════════════════════════════
   MICRO-ANIMATIONS — gentle dopamine hits
   ═══════════════════════════════════════════════════════════════════════ */

/* ── 1. Subtask / Step check bounce ──
   Checkbox scales up with a soft overshoot, text sweeps to strikethrough */

@keyframes checkBounce {
  0%   { transform: scale(1); }
  35%  { transform: scale(1.35); }
  55%  { transform: scale(0.9); }
  70%  { transform: scale(1.1); }
  100% { transform: scale(1); }
}

@keyframes checkFadeIn {
  0%   { opacity: 0; transform: scale(0.3) rotate(-45deg); }
  50%  { opacity: 1; transform: scale(1.15) rotate(0deg); }
  100% { opacity: 1; transform: scale(1) rotate(0deg); }
}

.subtask-check.anim-pop {
  animation: checkBounce 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.subtask-check.anim-pop svg {
  animation: checkFadeIn 0.3s ease-out;
}

@keyframes strikeReveal {
  from { text-decoration-color: transparent; }
  to   { text-decoration-color: currentColor; }
}

.subtask-text-done {
  text-decoration: line-through;
  opacity: 0.5;
  animation: strikeReveal 0.4s ease-out;
  transition: opacity 0.3s ease;
}

/* ── 2. Task complete — card celebrates ──
   The whole card does a scale bump + green border glow.
   The checkbox gets a satisfying pop with a ripple ring. */

@keyframes taskCardCelebrate {
  0%   { transform: scale(1); border-color: var(--border); box-shadow: var(--shadow); }
  15%  { transform: scale(1.02); border-color: var(--success); box-shadow: 0 0 0 4px rgba(13,148,136,0.15), 0 4px 18px rgba(13,148,136,0.1); }
  40%  { transform: scale(0.99); }
  60%  { transform: scale(1.005); border-color: var(--success); box-shadow: 0 0 0 2px rgba(13,148,136,0.08); }
  100% { transform: scale(1); border-color: var(--border); box-shadow: var(--shadow); }
}

@keyframes taskCheckPop {
  0%   { transform: scale(1); box-shadow: 0 0 0 0 rgba(13,148,136,0.5); }
  30%  { transform: scale(1.4); box-shadow: 0 0 0 6px rgba(13,148,136,0.15); }
  50%  { transform: scale(0.9); box-shadow: 0 0 0 10px rgba(13,148,136,0); }
  70%  { transform: scale(1.1); }
  100% { transform: scale(1); box-shadow: 0 0 0 0 transparent; }
}

@keyframes taskCheckDraw {
  0%   { transform: scale(0) rotate(-45deg); opacity: 0; }
  50%  { transform: scale(1.3) rotate(5deg); opacity: 1; }
  100% { transform: scale(1) rotate(0deg); opacity: 1; }
}

.card.anim-glow {
  animation: taskCardCelebrate 0.7s cubic-bezier(0.34, 1.2, 0.64, 1) !important;
}

.task-check.anim-complete {
  animation: taskCheckPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.task-check.anim-complete svg {
  animation: taskCheckDraw 0.35s 0.1s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}

/* ── 3. Points earned — pill bounce + number pop ──
   The points pill in the header does a satisfying little jump */

@keyframes pointsBounce {
  0%   { transform: scale(1); }
  20%  { transform: scale(1.15) translateY(-2px); }
  40%  { transform: scale(0.95); }
  60%  { transform: scale(1.08) translateY(-1px); }
  80%  { transform: scale(0.98); }
  100% { transform: scale(1); }
}

@keyframes pointsShine {
  0%   { background-position: -100% 0; }
  100% { background-position: 200% 0; }
}

.pill-points.anim-earned {
  animation: pointsBounce 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.pill-points.anim-earned::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%);
  background-size: 200% 100%;
  animation: pointsShine 0.6s ease-out;
  pointer-events: none;
}

.pill-points { position: relative; overflow: hidden; }

/* ── 4. Focus complete — celebratory button pulse ── */

@keyframes completePulse {
  0%   { box-shadow: 0 0 0 0 rgba(13,148,136,0.3); }
  50%  { box-shadow: 0 0 0 10px rgba(13,148,136,0); }
  100% { box-shadow: 0 0 0 0 rgba(13,148,136,0); }
}

.focus-complete-btn.anim-done {
  animation: completePulse 0.6s ease-out, pointsBounce 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
  background: var(--success);
  color: white;
}

/* ── Smooth transitions for interactive elements ── */
/* IMPORTANT: only transition specific properties, NOT transform or box-shadow
   — those are controlled by the animations and must not be overridden */
.task-check { transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease; }
.subtask-check { transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease; }
.progress-bar-fill { transition: width 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); }

/* Whole-row flash when a step is checked */
@keyframes rowFlash {
  0%   { background: transparent; }
  25%  { background: rgba(13,148,136,0.08); }
  100% { background: transparent; }
}
.subtask-item.anim-row-flash {
  animation: rowFlash 0.5s ease-out;
  border-radius: 6px;
}
`;
