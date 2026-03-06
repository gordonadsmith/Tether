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
.card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:16px;margin-bottom:12px;box-shadow:var(--shadow);transition:all .2s}
.card:hover{box-shadow:var(--shadow-lg)}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:20px;display:inline-flex;align-items:center;gap:3px}
.category-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}

/* ── Tasks ── */
.task-card{display:flex;gap:12px;align-items:flex-start}
.task-check{width:22px;height:22px;border-radius:50%;border:2px solid var(--border);cursor:pointer;flex-shrink:0;margin-top:2px;display:flex;align-items:center;justify-content:center;transition:all .2s;background:none;color:white}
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
.subtask-check{width:16px;height:16px;border-radius:4px;border:1.5px solid var(--border);cursor:pointer;background:none;display:flex;align-items:center;justify-content:center;color:white;flex-shrink:0;transition:all .15s}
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
.focus-complete-btn{flex:1;font-family:'DM Sans',sans-serif;font-weight:700;font-size:14px;border:2px solid var(--success);border-radius:var(--radius-sm);padding:12px 16px;cursor:pointer;transition:all .2s;display:flex;align-items:center;justify-content:center;gap:8px;background:var(--success-bg);color:var(--success)}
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
`;
