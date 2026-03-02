import { useEffect, useState, useRef } from "react";
import Cardiology from "./Cardiology";
import Orthopedics from "./Orthopedics";

// ─── Global Styles Injected ───────────────────────────────────────────────────
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Fraunces:ital,wght@0,300;0,600;0,700;1,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:         #f5f0eb;
    --surface:    #fdfaf7;
    --surface2:   #f0ebe4;
    --border:     #e8e0d5;
    --border2:    #d8cfc4;
    --text:       #2c2420;
    --text-mid:   #6b5e54;
    --text-dim:   #9c8f86;

    --rose:       #e8a0a0;
    --rose-soft:  #fce8e8;
    --rose-deep:  #c97070;
    --sky:        #8db8d8;
    --sky-soft:   #e0eff8;
    --sky-deep:   #5a90b8;
    --mint:       #8ec4a8;
    --mint-soft:  #ddf0e6;
    --mint-deep:  #4d9e72;
    --amber:      #e0b96e;
    --amber-soft: #fdf0d0;
    --amber-deep: #c08830;
    --lavender:   #b0a0d0;
    --lav-soft:   #ede8f8;
    --lav-deep:   #7a68b0;

    --font-head: 'Fraunces', serif;
    --font-body: 'DM Sans', sans-serif;
    --font-mono: 'SF Mono', 'Fira Code', monospace;

    --shadow-sm: 0 1px 3px rgba(100,80,60,0.08);
    --shadow:    0 4px 16px rgba(100,80,60,0.10);
    --shadow-lg: 0 12px 40px rgba(100,80,60,0.15);

    --radius-sm: 8px;
    --radius:    14px;
    --radius-lg: 20px;
  }

  body {
    font-family: var(--font-body);
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
  }

  /* ── Background pattern ── */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image:
      radial-gradient(circle at 15% 20%, rgba(232,160,160,0.12) 0%, transparent 50%),
      radial-gradient(circle at 85% 10%, rgba(141,184,216,0.12) 0%, transparent 45%),
      radial-gradient(circle at 50% 80%, rgba(142,196,168,0.10) 0%, transparent 50%),
      radial-gradient(circle at 90% 70%, rgba(176,160,208,0.10) 0%, transparent 40%);
    pointer-events: none;
    z-index: 0;
  }

  #root { position: relative; z-index: 1; }

  /* ── Role Select Screen ── */
  .role-container {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
  }

  .role-card {
    background: var(--surface);
    border-radius: 28px;
    padding: 48px 44px;
    max-width: 520px;
    width: 100%;
    box-shadow: var(--shadow-lg), 0 0 0 1px var(--border);
    text-align: center;
  }

  .role-card-logo {
    font-size: 44px;
    margin-bottom: 12px;
    display: block;
  }

  .role-title {
    font-family: var(--font-head);
    font-size: 32px;
    font-weight: 600;
    color: var(--text);
    line-height: 1.2;
    margin-bottom: 8px;
  }

  .role-subtitle {
    font-size: 14px;
    color: var(--text-dim);
    font-weight: 400;
    margin-bottom: 36px;
  }

  .role-buttons {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-bottom: 20px;
  }

  .role-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 20px 16px;
    border-radius: var(--radius);
    border: 1.5px solid var(--border);
    background: var(--surface);
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: var(--shadow-sm);
  }
  .role-btn:hover { transform: translateY(-2px); box-shadow: var(--shadow); }

  .role-btn.reception   { border-color: var(--sky);      } .role-btn.reception:hover   { background: var(--sky-soft); }
  .role-btn.cardiology  { border-color: var(--rose);     } .role-btn.cardiology:hover  { background: var(--rose-soft); }
  .role-btn.orthopedics { border-color: var(--amber);    } .role-btn.orthopedics:hover { background: var(--amber-soft); }
  .role-btn.supervisor  { border-color: var(--lavender); } .role-btn.supervisor:hover  { background: var(--lav-soft); }

  .role-btn-icon  { font-size: 26px; }
  .role-btn-label { font-family: var(--font-head); font-size: 15px; font-weight: 600; color: var(--text); }
  .role-btn-desc  { font-size: 11px; color: var(--text-dim); text-align: center; }

  .role-track-btn {
    width: 100%;
    padding: 12px;
    border-radius: var(--radius);
    border: 1.5px dashed var(--border2);
    background: transparent;
    color: var(--text-mid);
    font-family: var(--font-body);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
  }
  .role-track-btn:hover { background: var(--surface2); border-color: var(--sky); color: var(--sky-deep); }

  /* ── Dashboard Layout ── */
  .dashboard { min-height: 100vh; display: flex; flex-direction: column; }

  .topbar {
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    padding: 0 28px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: sticky;
    top: 0;
    z-index: 100;
    box-shadow: var(--shadow-sm);
  }

  .topbar h1 {
    font-family: var(--font-head);
    font-size: 18px;
    font-weight: 600;
    color: var(--text);
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .topbar-logo { font-size: 22px; }
  .topbar-actions { display: flex; align-items: center; gap: 8px; }

  .topbar-btn {
    padding: 7px 14px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--text-mid);
    font-family: var(--font-body);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.15s;
  }
  .topbar-btn:hover { background: var(--surface2); color: var(--text); }

  .topbar-role-badge {
    padding: 4px 12px;
    border-radius: 20px;
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.8px;
    text-transform: uppercase;
  }

  .logout-btn {
    padding: 7px 14px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--rose);
    background: var(--rose-soft);
    color: var(--rose-deep);
    font-family: var(--font-body);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.15s;
  }
  .logout-btn:hover { background: var(--rose); color: #fff; }

  .content { padding: 28px; flex: 1; }
  .main-panel { max-width: 1400px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px; }

  /* ── Panels ── */
  .panel {
    background: var(--surface);
    border-radius: var(--radius-lg);
    padding: 24px;
    border: 1px solid var(--border);
    box-shadow: var(--shadow-sm);
  }

  .panel h2 {
    font-family: var(--font-head);
    font-size: 17px;
    font-weight: 600;
    color: var(--text);
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  /* ── KPIs ── */
  .kpi-container { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }

  .kpi-card {
    background: var(--surface);
    border-radius: var(--radius);
    padding: 20px;
    border: 1px solid var(--border);
    box-shadow: var(--shadow-sm);
    position: relative;
    overflow: hidden;
    transition: transform 0.2s;
  }
  .kpi-card:hover { transform: translateY(-2px); box-shadow: var(--shadow); }
  .kpi-card::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 3px;
    background: var(--kpi-color);
    opacity: 0.6;
    border-radius: 0 0 var(--radius) var(--radius);
  }
  .kpi-card h3 { font-size: 11px; font-weight: 600; color: var(--text-dim); text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 8px; font-family: var(--font-mono); }
  .kpi-card p  { font-family: var(--font-head); font-size: 34px; font-weight: 700; color: var(--kpi-color); line-height: 1; }

  /* ── Form ── */
  .form { display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px; align-items: end; }
  .form-field { display: flex; flex-direction: column; gap: 6px; }
  .form-label { font-size: 11px; font-weight: 600; color: var(--text-mid); text-transform: uppercase; letter-spacing: 0.5px; font-family: var(--font-mono); }

  input, select {
    padding: 10px 14px;
    border-radius: var(--radius-sm);
    border: 1.5px solid var(--border);
    background: var(--surface);
    color: var(--text);
    font-family: var(--font-body);
    font-size: 13px;
    transition: all 0.15s;
    outline: none;
  }
  input:focus, select:focus { border-color: var(--sky); box-shadow: 0 0 0 3px var(--sky-soft); }
  input::placeholder { color: var(--text-dim); }

  button[type="submit"] {
    padding: 10px 20px;
    border-radius: var(--radius-sm);
    border: none;
    background: var(--text);
    color: var(--surface);
    font-family: var(--font-body);
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    white-space: nowrap;
  }
  button[type="submit"]:hover { background: var(--sky-deep); transform: translateY(-1px); }

  /* ── Table ── */
  .request-table { width: 100%; border-collapse: collapse; font-size: 13px; }
  .request-table thead th {
    padding: 8px 12px;
    text-align: left;
    font-size: 10px;
    font-weight: 700;
    color: var(--text-dim);
    text-transform: uppercase;
    letter-spacing: 0.6px;
    font-family: var(--font-mono);
    border-bottom: 1.5px solid var(--border);
    background: var(--surface2);
  }
  .request-table thead th:first-child { border-radius: var(--radius-sm) 0 0 0; }
  .request-table thead th:last-child  { border-radius: 0 var(--radius-sm) 0 0; }
  .request-table tbody tr {
    border-bottom: 1px solid var(--border);
    transition: background 0.15s;
  }
  .request-table tbody tr:hover { background: var(--surface2); }
  .request-table tbody tr.row-breached { background: rgba(232,160,160,0.12); }
  .request-table tbody tr.row-breached:hover { background: rgba(232,160,160,0.2); }
  .request-table td { padding: 11px 12px; color: var(--text-mid); vertical-align: middle; }

  table select {
    padding: 5px 8px;
    font-size: 12px;
    border-radius: 6px;
    border-color: var(--border);
  }

  /* ── Status badges ── */
  .status {
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    font-family: var(--font-mono);
    white-space: nowrap;
  }
  .status.assigned    { background: var(--lav-soft);   color: var(--lav-deep); }
  .status.in-review   { background: var(--amber-soft); color: var(--amber-deep); }
  .status.approved    { background: var(--mint-soft);  color: var(--mint-deep); }
  .status.rejected    { background: var(--rose-soft);  color: var(--rose-deep); }
  .status.completed   { background: var(--surface2);   color: var(--text-dim); }

  /* ── Priority badges ── */
  .priority {
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    font-family: var(--font-mono);
  }
  .priority.low      { background: var(--mint-soft);   color: var(--mint-deep); }
  .priority.medium   { background: var(--amber-soft);  color: var(--amber-deep); }
  .priority.high     { background: var(--rose-soft);   color: var(--rose-deep); }
  .priority.critical { background: var(--rose-deep);   color: #fff; }

  /* ── Tracking ID ── */
  .tracking-id {
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 600;
    color: var(--sky-deep);
    background: var(--sky-soft);
    padding: 3px 8px;
    border-radius: 6px;
    white-space: nowrap;
  }

  /* ── Search input ── */
  .search-input {
    padding: 9px 14px;
    border-radius: var(--radius-sm);
    border: 1.5px solid var(--border);
    background: var(--surface2);
    font-size: 13px;
    width: 280px;
  }

  /* ── Empty state ── */
  .empty-state { padding: 48px; text-align: center; }
  .empty-state-icon { font-size: 40px; margin-bottom: 10px; opacity: 0.5; }
  .empty-state-text { font-size: 14px; color: var(--text-dim); font-style: italic; }

  /* ── SLA Timer ── */
  .sla-breach-pulse { animation: pulse 1.5s ease-in-out infinite; }
  @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }

  /* ── Doc Late Alert Banner ── */
  .doc-late-banner {
    background: linear-gradient(135deg, #fff8f0 0%, #fce8e8 100%);
    border: 1.5px solid var(--rose);
    border-left: 4px solid var(--rose-deep);
    border-radius: var(--radius);
    padding: 14px 18px;
    margin-bottom: 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    animation: slideIn 0.3s ease;
  }
  @keyframes slideIn { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }

  .doc-late-item {
    background: #fff;
    border-radius: var(--radius-sm);
    padding: 10px 14px;
    border: 1px solid rgba(201,112,112,0.25);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }

  .doc-late-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    background: var(--rose-deep);
    color: #fff;
    font-size: 10px;
    font-weight: 700;
    font-family: var(--font-mono);
    padding: 2px 8px;
    border-radius: 20px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    animation: pulse 1.5s ease-in-out infinite;
  }

  .row-doc-late { background: rgba(253,230,220,0.5) !important; }
  .row-doc-late:hover { background: rgba(253,230,220,0.8) !important; }

  /* ── Toast Notifications ── */
  .toast-container {
    position: fixed;
    top: 72px;
    right: 20px;
    z-index: 9999;
    display: flex;
    flex-direction: column;
    gap: 10px;
    pointer-events: none;
  }

  .toast {
    pointer-events: all;
    min-width: 320px;
    max-width: 400px;
    background: #fff;
    border-radius: var(--radius);
    box-shadow: var(--shadow-lg), 0 0 0 1px rgba(201,112,112,0.2);
    border-left: 4px solid var(--rose-deep);
    padding: 14px 16px;
    display: flex;
    gap: 12px;
    align-items: flex-start;
    animation: toastIn 0.35s cubic-bezier(0.34,1.56,0.64,1);
    transition: opacity 0.3s, transform 0.3s;
  }
  .toast.leaving {
    opacity: 0;
    transform: translateX(30px);
  }
  @keyframes toastIn {
    from { opacity: 0; transform: translateX(40px) scale(0.95); }
    to   { opacity: 1; transform: translateX(0)    scale(1);    }
  }

  .toast-icon {
    font-size: 22px;
    flex-shrink: 0;
    margin-top: 1px;
  }

  .toast-body { flex: 1; }
  .toast-title {
    font-family: var(--font-head);
    font-size: 14px;
    font-weight: 600;
    color: var(--rose-deep);
    margin-bottom: 3px;
  }
  .toast-msg {
    font-size: 12px;
    color: var(--text-mid);
    line-height: 1.4;
  }
  .toast-time {
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-dim);
    margin-top: 5px;
  }
  .toast-close {
    background: none;
    border: none;
    color: var(--text-dim);
    cursor: pointer;
    font-size: 14px;
    padding: 0 2px;
    line-height: 1;
    flex-shrink: 0;
    transition: color 0.15s;
  }
  .toast-close:hover { color: var(--rose-deep); }

  .toast-progress {
    position: absolute;
    bottom: 0; left: 0;
    height: 3px;
    background: var(--rose);
    border-radius: 0 0 0 var(--radius);
    animation: toastProgress 6s linear forwards;
  }
  @keyframes toastProgress { from { width: 100%; } to { width: 0%; } }

  /* ── Audit Button ── */
  .btn-audit {
    padding: 5px 10px;
    border-radius: 6px;
    border: 1px solid var(--sky);
    background: var(--sky-soft);
    color: var(--sky-deep);
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s;
  }
  .btn-audit:hover { background: var(--sky); color: #fff; }

  /* ── Modal ── */
  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(44,36,32,0.35);
    backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 999;
    padding: 24px;
  }

  .modal {
    background: var(--surface);
    border-radius: var(--radius-lg);
    width: 100%;
    max-width: 560px;
    max-height: 80vh;
    display: flex;
    flex-direction: column;
    box-shadow: var(--shadow-lg), 0 0 0 1px var(--border);
  }

  .modal-header {
    padding: 20px 24px;
    border-bottom: 1px solid var(--border);
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-shrink: 0;
  }

  .modal-title    { font-family: var(--font-head); font-size: 18px; font-weight: 600; color: var(--text); }
  .modal-subtitle { font-size: 12px; color: var(--text-dim); font-family: var(--font-mono); margin-top: 3px; }
  .modal-body     { padding: 20px 24px; overflow-y: auto; flex: 1; }

  .modal-close {
    padding: 6px 12px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border);
    background: var(--surface2);
    color: var(--text-mid);
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s;
  }
  .modal-close:hover { background: var(--rose-soft); color: var(--rose-deep); border-color: var(--rose); }

  /* ── Audit Trail ── */
  .audit-line { position: relative; padding-left: 24px; }
  .audit-line::before { content: ''; position: absolute; left: 6px; top: 8px; bottom: 8px; width: 1.5px; background: var(--border); }
  .audit-entry { position: relative; margin-bottom: 12px; display: flex; align-items: flex-start; gap: 12px; }
  .audit-dot {
    position: absolute;
    left: -20px; top: 6px;
    width: 9px; height: 9px;
    border-radius: 50%;
    background: var(--sky);
    border: 2px solid var(--surface);
    flex-shrink: 0;
    z-index: 1;
  }
  .audit-dot.breach { background: var(--rose-deep); }

  .audit-card {
    background: var(--surface2);
    border-radius: var(--radius-sm);
    padding: 10px 14px;
    border: 1px solid var(--border);
    flex: 1;
    font-size: 13px;
  }
  .audit-card.breach { background: var(--rose-soft); border-color: var(--rose); }
  .audit-action { font-weight: 600; color: var(--text); }
  .audit-meta   { font-size: 11px; color: var(--text-dim); margin-top: 3px; font-family: var(--font-mono); }
  .audit-time   { font-family: var(--font-mono); font-size: 11px; color: var(--text-dim); }

  /* ── Analytics bars ── */
  .analytics-bar-track { background: var(--surface2); border-radius: 3px; height: 6px; overflow: hidden; border: 1px solid var(--border); }
  .analytics-bar-fill  { height: 100%; border-radius: 3px; transition: width 0.4s ease; }

  /* ── Tracker input ── */
  .tracker-input { flex: 1; padding: 10px 14px; border-radius: var(--radius-sm); border: 1.5px solid var(--border); background: var(--surface2); font-size: 13px; font-family: var(--font-body); color: var(--text); outline: none; }
  .tracker-input:focus { border-color: var(--sky); box-shadow: 0 0 0 3px var(--sky-soft); }

  /* ── Notification dropdown ── */
  .notif-dropdown {
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    background: var(--surface);
    border-radius: var(--radius);
    border: 1px solid var(--border);
    width: 300px;
    box-shadow: var(--shadow-lg);
    z-index: 200;
    overflow: hidden;
  }
  .notif-item { padding: 10px 14px; border-bottom: 1px solid var(--border); transition: background 0.15s; }
  .notif-item:hover { background: var(--surface2); }
  .notif-item.unread { background: var(--sky-soft); }
  .notif-item.unread:hover { background: rgba(141,184,216,0.3); }

  /* ── Supervisor ── */
  .escalation-banner {
    background: var(--rose-soft);
    border: 1.5px solid var(--rose);
    border-radius: var(--radius);
    padding: 16px 20px;
    margin-bottom: 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .escalation-item {
    background: #fff;
    border-radius: var(--radius-sm);
    padding: 10px 14px;
    border: 1px solid rgba(232,160,160,0.4);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .btn-ack {
    padding: 5px 12px;
    border-radius: 6px;
    border: none;
    background: var(--rose-deep);
    color: #fff;
    font-size: 11px;
    font-weight: 700;
    cursor: pointer;
    font-family: var(--font-mono);
    transition: all 0.15s;
  }
  .btn-ack:hover { background: var(--text); }

  .dept-load-card {
    background: var(--surface2);
    border-radius: var(--radius-sm);
    padding: 12px 14px;
    margin-bottom: 10px;
    border: 1px solid var(--border);
    transition: all 0.2s;
  }
  .dept-load-card.bottleneck { background: var(--rose-soft); border-color: var(--rose); }

  .load-bar-track { background: var(--border); border-radius: 3px; height: 5px; overflow: hidden; margin-top: 8px; }
  .load-bar-fill  { height: 100%; border-radius: 3px; transition: width 0.4s ease; }
`;

// ─── Style Injector ───────────────────────────────────────────────────────────
function StyleTag() {
  useEffect(() => {
    const tag = document.createElement("style");
    tag.innerHTML = STYLES;
    document.head.appendChild(tag);
    return () => document.head.removeChild(tag);
  }, []);
  return null;
}

// ─── SLA Countdown ────────────────────────────────────────────────────────────
function SLATimer({ createdAt, slaBreached, slaMs = 120000 }) {
  const [remaining, setRemaining] = useState(0);
  useEffect(() => {
    const tick = () => setRemaining(Math.max(0, slaMs - (Date.now() - new Date(createdAt).getTime())));
    tick();
    const i = setInterval(tick, 1000);
    return () => clearInterval(i);
  }, [createdAt, slaMs]);

  const pct  = (remaining / slaMs) * 100;
  const mins = Math.floor(remaining / 60000);
  const secs = Math.floor((remaining % 60000) / 1000);
  const color = slaBreached ? "#c97070" : pct > 50 ? "#4d9e72" : pct > 20 ? "#c08830" : "#c97070";

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
      <span className={slaBreached ? "sla-breach-pulse" : ""}
        style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 600, color }}>
        {slaBreached ? "⚠ BREACH" : `${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`}
      </span>
      <div style={{ width: 48, height: 4, background: "var(--border)", borderRadius: 2, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 2, transition: "width 1s linear" }} />
      </div>
    </div>
  );
}

// ─── Doc Response Timer (1 min alert) ────────────────────────────────────────
const DOC_RESPONSE_MS = 60000; // 1 minute

function DocResponseTimer({ createdAt, assignedAt, responded }) {
  // Use assignedAt if backend sends it, otherwise fall back to createdAt
  const startTime = assignedAt || createdAt;
  const [elapsed, setElapsed] = useState(() =>
    startTime ? Date.now() - new Date(startTime).getTime() : 0
  );

  useEffect(() => {
    if (responded || !startTime) return;
    const tick = () => setElapsed(Date.now() - new Date(startTime).getTime());
    tick();
    const i = setInterval(tick, 1000);
    return () => clearInterval(i);
  }, [startTime, responded]);

  if (!startTime) return <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)" }}>—</span>;

  if (responded) return (
    <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#4d9e72", fontWeight: 600 }}>✓ Responded</span>
  );

  const over  = elapsed >= DOC_RESPONSE_MS;
  const pct   = Math.min((elapsed / DOC_RESPONSE_MS) * 100, 100);
  const remain = Math.max(0, DOC_RESPONSE_MS - elapsed);
  const mins  = Math.floor(remain / 60000);
  const secs  = Math.floor((remain % 60000) / 1000);
  const color = over ? "#c97070" : pct > 70 ? "#c08830" : "#5a90b8";

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
      <span className={over ? "sla-breach-pulse" : ""}
        style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 600, color }}>
        {over ? "🩺 DOC LATE" : `🩺 ${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`}
      </span>
      <div style={{ width: 48, height: 4, background: "var(--border)", borderRadius: 2, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 2, transition: "width 1s linear" }} />
      </div>
    </div>
  );
}

// ─── Audit Modal ──────────────────────────────────────────────────────────────
function AuditModal({ trackingId, onClose }) {
  const [log, setLog] = useState([]);
  useEffect(() => {
    fetch(`http://localhost:5000/audit?trackingId=${trackingId}`).then(r => r.json()).then(setLog);
  }, [trackingId]);
  const ICONS = { CREATED: "🆕", STATUS_CHANGE: "⇄", SLA_BREACH: "⚠" };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-header">
          <div>
            <div className="modal-title">🔒 Audit Trail</div>
            <div className="modal-subtitle">{trackingId}</div>
          </div>
          <button className="modal-close" onClick={onClose}>✕ Close</button>
        </div>
        <div className="modal-body">
          {log.length === 0
            ? <p style={{ color: "var(--text-dim)", textAlign: "center", padding: "24px 0", fontFamily: "var(--font-mono)", fontSize: 13 }}>No entries found.</p>
            : (
              <div className="audit-line">
                {log.map(entry => (
                  <div key={entry.id} className="audit-entry">
                    <div className={`audit-dot ${entry.action === "SLA_BREACH" ? "breach" : ""}`} />
                    <div className={`audit-card ${entry.action === "SLA_BREACH" ? "breach" : ""}`}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <span className="audit-action">
                          {ICONS[entry.action] || "◆"} {entry.action.replace(/_/g, " ")}
                          {entry.from && entry.to && entry.from !== entry.to && (
                            <span style={{ color: "var(--text-dim)", fontWeight: 400 }}> · {entry.from} → {entry.to}</span>
                          )}
                        </span>
                        <span className="audit-time">{new Date(entry.timestamp).toLocaleString()}</span>
                      </div>
                      <div className="audit-meta">
                        <span style={{ color: "var(--sky-deep)", fontWeight: 600 }}>{entry.actor}</span>
                        {entry.meta?.department && <span style={{ color: "var(--text-dim)" }}> · {entry.meta.department}</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
        </div>
      </div>
    </div>
  );
}

// ─── Analytics Modal ──────────────────────────────────────────────────────────
function AnalyticsModal({ requests, onClose }) {
  const statuses = ["Assigned", "In Review", "Approved", "Rejected", "Completed"];
  const depts    = ["Cardiology", "Orthopedics", "General Medicine"];
  const maxS = Math.max(...statuses.map(s => requests.filter(r => r.status === s).length), 1);
  const maxD = Math.max(...depts.map(d => requests.filter(r => r.department === d).length), 1);

  const S_COLORS = { Assigned: "#b0a0d0", "In Review": "#e0b96e", Approved: "#8ec4a8", Rejected: "#e8a0a0", Completed: "#c0b0a8" };
  const D_COLORS = { Cardiology: "#e8a0a0", Orthopedics: "#e0b96e", "General Medicine": "#8ec4a8" };

  const kpis = [
    { label: "Total",     value: requests.length, color: "var(--sky-deep)" },
    { label: "Active",    value: requests.filter(r => !["Completed","Rejected"].includes(r.status)).length, color: "var(--amber-deep)" },
    { label: "Completed", value: requests.filter(r => r.status === "Completed").length, color: "var(--mint-deep)" },
    { label: "Breached",  value: requests.filter(r => r.slaBreached).length, color: "var(--rose-deep)" },
  ];

  return (
    <div className="modal-backdrop">
      <div className="modal" style={{ maxWidth: 620 }}>
        <div className="modal-header">
          <div className="modal-title">📊 Analytics</div>
          <button className="modal-close" onClick={onClose}>✕ Close</button>
        </div>
        <div className="modal-body">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 24 }}>
            {kpis.map(k => (
              <div key={k.label} style={{ background: "var(--surface2)", borderRadius: 12, padding: "16px", border: "1px solid var(--border)", textAlign: "center", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: k.color, opacity: 0.7 }} />
                <div style={{ fontFamily: "var(--font-head)", fontSize: 30, fontWeight: 700, color: k.color }}>{k.value}</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: 0.5, marginTop: 4 }}>{k.label}</div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 22 }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 700, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 12 }}>By Status</div>
            {statuses.map(s => {
              const count = requests.filter(r => r.status === s).length;
              return (
                <div key={s} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                    <span style={{ color: "var(--text)", fontFamily: "var(--font-mono)" }}>{s}</span>
                    <span style={{ fontWeight: 700, color: S_COLORS[s] }}>{count}</span>
                  </div>
                  <div className="analytics-bar-track">
                    <div className="analytics-bar-fill" style={{ width: `${(count / maxS) * 100}%`, background: S_COLORS[s] }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 700, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 12 }}>By Department</div>
            {depts.map(d => {
              const count    = requests.filter(r => r.department === d).length;
              const breached = requests.filter(r => r.department === d && r.slaBreached).length;
              return (
                <div key={d} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                    <span style={{ color: "var(--text)", fontFamily: "var(--font-mono)" }}>{d}</span>
                    <span style={{ fontWeight: 700, color: D_COLORS[d] }}>
                      {count} {breached > 0 && <span style={{ color: "#c97070", fontSize: 10 }}>({breached} ⚠)</span>}
                    </span>
                  </div>
                  <div className="analytics-bar-track">
                    <div className="analytics-bar-fill" style={{ width: `${(count / maxD) * 100}%`, background: D_COLORS[d] }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Patient Tracker Modal ────────────────────────────────────────────────────
function PatientTrackerModal({ onClose }) {
  const [trackingId, setTrackingId] = useState("");
  const [result, setResult]         = useState(null);
  const [error, setError]           = useState("");
  const [loading, setLoading]       = useState(false);

  const lookup = async (e) => {
    e?.preventDefault();
    if (!trackingId.trim()) return;
    setLoading(true); setError(""); setResult(null);
    const r = await fetch(`http://localhost:5000/requests/track/${trackingId.trim().toUpperCase()}`).catch(() => null);
    if (!r || !r.ok) { setError("Tracking ID not found. Please check and try again."); setLoading(false); return; }
    setResult(await r.json());
    setLoading(false);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal" style={{ maxWidth: 480 }}>
        <div className="modal-header">
          <div className="modal-title">🔍 Track Your Request</div>
          <button className="modal-close" onClick={onClose}>✕ Close</button>
        </div>
        <div className="modal-body">
          <form onSubmit={lookup} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            <input className="tracker-input" value={trackingId} onChange={e => setTrackingId(e.target.value)} placeholder="Enter tracking ID (e.g. REQ-2026-0001)" />
            <button type="submit" disabled={loading} style={{ padding: "10px 18px", background: "var(--sky-deep)", border: "none", borderRadius: 8, color: "#fff", fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 600, cursor: "pointer", flexShrink: 0 }}>
              {loading ? "…" : "Track"}
            </button>
          </form>

          {error && (
            <div style={{ background: "var(--rose-soft)", border: "1px solid var(--rose)", borderRadius: 8, padding: "10px 14px", color: "var(--rose-deep)", fontSize: 13, fontWeight: 600, marginBottom: 14 }}>
              {error}
            </div>
          )}

          {result && (
            <div>
              <div style={{ background: "var(--surface2)", borderRadius: 12, padding: 16, border: "1px solid var(--border)", marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                  <span className="tracking-id" style={{ fontSize: 15 }}>{result.trackingId}</span>
                  <span className={`status ${(result.status || "").toLowerCase().replace(" ", "-")}`}>{result.status}</span>
                </div>
                <div style={{ fontSize: 14, color: "var(--text)", fontWeight: 600, marginBottom: 4 }}>{result.patientName}</div>
                <div style={{ fontSize: 12, color: "var(--text-dim)" }}>{result.requestType} · {result.department}</div>
                {result.slaBreached && (
                  <div className="sla-breach-pulse" style={{ marginTop: 10, background: "var(--rose-soft)", border: "1px solid var(--rose)", borderRadius: 6, padding: "6px 10px", color: "var(--rose-deep)", fontSize: 12, fontWeight: 700 }}>
                    ⚠ SLA Breached — Request is delayed
                  </div>
                )}
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 700, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 10 }}>Timeline</div>
              <div className="audit-line">
                {(result.history || []).map((h, i) => (
                  <div key={i} className="audit-entry">
                    <div className="audit-dot" />
                    <div className="audit-card">
                      <div className="audit-action">{h.note || (h.to ? `${h.from} → ${h.to}` : h.status)}</div>
                      <div className="audit-meta">
                        <span className="audit-time">{new Date(h.timestamp).toLocaleString()}</span>
                        {(h.actor || h.updatedBy) && <span style={{ marginLeft: 6 }}>· {h.actor || h.updatedBy}</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Notification Bell ────────────────────────────────────────────────────────
function NotificationBell({ notifications, onClear }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();
  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const unread = notifications.filter(n => !n.read).length;

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button className="topbar-btn" onClick={() => setOpen(o => !o)} style={{ position: "relative" }}>
        🔔
        {unread > 0 && (
          <span style={{ position: "absolute", top: -4, right: -4, background: "var(--rose-deep)", color: "#fff", borderRadius: "50%", width: 17, height: 17, fontSize: 9, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {unread}
          </span>
        )}
      </button>
      {open && (
        <div className="notif-dropdown">
          <div style={{ padding: "10px 14px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: "var(--font-head)", fontSize: 14, fontWeight: 600, color: "var(--text)" }}>Notifications</span>
            <button onClick={onClear} style={{ background: "none", border: "none", color: "var(--sky-deep)", fontSize: 11, cursor: "pointer", fontWeight: 600 }}>Clear all</button>
          </div>
          <div style={{ maxHeight: 280, overflowY: "auto" }}>
            {notifications.length === 0
              ? <div style={{ padding: "20px", textAlign: "center", color: "var(--text-dim)", fontSize: 12, fontFamily: "var(--font-mono)" }}>No notifications</div>
              : notifications.map((n, i) => (
                  <div key={i} className={`notif-item ${!n.read ? "unread" : ""}`}>
                    <div style={{ fontSize: 12, color: "var(--text)", fontWeight: n.read ? 400 : 600 }}>{n.message}</div>
                    <div style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginTop: 2 }}>{new Date(n.timestamp).toLocaleTimeString()}</div>
                  </div>
                ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Toast System ─────────────────────────────────────────────────────────────
function ToastContainer({ toasts, onDismiss }) {
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.leaving ? "leaving" : ""}`} style={{ position: "relative", overflow: "hidden" }}>
          <div className="toast-icon">🩺</div>
          <div className="toast-body">
            <div className="toast-title">Doctor Response Overdue</div>
            <div className="toast-msg">{t.message}</div>
            <div className="toast-time">{new Date(t.timestamp).toLocaleTimeString()}</div>
          </div>
          <button className="toast-close" onClick={() => onDismiss(t.id)}>✕</button>
          <div className="toast-progress" />
        </div>
      ))}
    </div>
  );
}

// ─── Supervisor View ──────────────────────────────────────────────────────────
function useDocLateAlerts(requests, onToast) {
  const [docLateIds, setDocLateIds] = useState(new Set());
  const [ackedIds,   setAckedIds]   = useState(new Set());
  const firedToastsRef = useRef(new Set());
  const onToastRef = useRef(onToast);
  useEffect(() => { onToastRef.current = onToast; }, [onToast]);

  useEffect(() => {
    const tick = () => {
      const now = Date.now();
      const late = new Set();
      requests.forEach(req => {
        // Skip already resolved
        if (["Completed", "Rejected", "Approved"].includes(req.status)) return;
        // Use assignedAt if backend sends it, createdAt as fallback
        const startTime = req.assignedAt || req.createdAt;
        if (!startTime) return;
        const elapsed = now - new Date(startTime).getTime();
        if (elapsed >= DOC_RESPONSE_MS) {
          late.add(req.id);
          // Toast fires exactly once per request
          if (!firedToastsRef.current.has(req.id)) {
            firedToastsRef.current.add(req.id);
            onToastRef.current?.(`${req.patientName} (${req.trackingId || req.id}) — ${req.department} has been waiting over 1 min with no doctor response`);
          }
        }
      });
      setDocLateIds(late);
    };
    tick();
    const i = setInterval(tick, 3000);
    return () => clearInterval(i);
  }, [requests]);

  const ackDoc = (id) => setAckedIds(p => new Set([...p, id]));
  const activeAlerts = requests.filter(r => docLateIds.has(r.id) && !ackedIds.has(r.id));
  return { activeAlerts, ackDoc, docLateIds };
}

function SupervisorView({ requests, onToast }) {
  const [escalations, setEscalations] = useState([]);
  const [dashboard,   setDashboard]   = useState({ stats: [] });
  const { activeAlerts, ackDoc, docLateIds } = useDocLateAlerts(requests, onToast);

  const fetchData = () => {
    fetch("http://localhost:5000/escalations").then(r => r.json()).then(setEscalations).catch(() => {});
    fetch("http://localhost:5000/dashboard").then(r => r.json()).then(setDashboard).catch(() => {});
  };
  useEffect(() => { fetchData(); const i = setInterval(fetchData, 8000); return () => clearInterval(i); }, []);

  const ack = async (id) => { await fetch(`http://localhost:5000/escalations/${id}/ack`, { method: "PUT" }); fetchData(); };
  const unacked = escalations.filter(e => !e.acknowledged);
  const maxLoad = Math.max(...dashboard.stats.map(s => s.active), 1);
  const D_COLORS = { Cardiology: "#e8a0a0", Orthopedics: "#e0b96e", "General Medicine": "#8ec4a8" };

  return (
    <div>

      {/* ── Doctor Late Alerts ── */}
      {activeAlerts.length > 0 && (
        <div className="doc-late-banner">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 22 }}>🩺</span>
            <div>
              <span style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 15, color: "var(--rose-deep)" }}>
                Doctor Response Overdue — {activeAlerts.length} patient{activeAlerts.length > 1 ? "s" : ""} waiting
              </span>
              <div style={{ fontSize: 11, color: "var(--text-dim)", marginTop: 2, fontFamily: "var(--font-mono)" }}>
                No doctor response within 1 minute of assignment
              </div>
            </div>
          </div>
          {activeAlerts.map(req => (
            <div key={req.id} className="doc-late-item">
              <div style={{ display: "flex", align: "center", gap: 10, flexWrap: "wrap" }}>
                <span className="tracking-id">{req.trackingId}</span>
                <span style={{ fontWeight: 600, fontSize: 13, color: "var(--text)" }}>{req.patientName}</span>
                <span style={{ fontSize: 12, color: "var(--text-dim)" }}>{req.department} · {req.requestType}</span>
                <span className="doc-late-badge">🕐 No Response</span>
              </div>
              <button className="btn-ack" onClick={() => ackDoc(req.id)} style={{ flexShrink: 0 }}>ACK</button>
            </div>
          ))}
        </div>
      )}

      {/* ── Existing SLA escalations ── */}
      {unacked.length > 0 && (
        <div className="escalation-banner">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20 }}>🚨</span>
            <span style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 15, color: "var(--rose-deep)" }}>
              {unacked.length} Active SLA Escalation{unacked.length > 1 ? "s" : ""}
            </span>
          </div>
          {unacked.map(e => (
            <div key={e.id} className="escalation-item">
              <div>
                <div style={{ color: "var(--rose-deep)", fontWeight: 700, fontSize: 13 }}>{e.message}</div>
                <div style={{ color: "var(--text-dim)", fontSize: 11, fontFamily: "var(--font-mono)", marginTop: 2 }}>{new Date(e.timestamp).toLocaleString()}</div>
              </div>
              <button className="btn-ack" onClick={() => ack(e.id)}>ACK</button>
            </div>
          ))}
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 20 }}>
        <div className="panel">
          <h2>🏥 Department Load</h2>
          {dashboard.stats.map(s => {
            const bottleneck = s.active === maxLoad && maxLoad > 0 && s.active > 0;
            return (
              <div key={s.department} className={`dept-load-card ${bottleneck ? "bottleneck" : ""}`}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontWeight: 600, fontSize: 13, color: "var(--text)" }}>{s.department}</span>
                    {bottleneck && <span style={{ background: "var(--rose-soft)", color: "var(--rose-deep)", fontSize: 9, fontWeight: 800, padding: "1px 6px", borderRadius: 8, fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>BOTTLENECK</span>}
                    {s.breached > 0 && <span style={{ color: "var(--rose-deep)", fontSize: 10, fontFamily: "var(--font-mono)" }}>⚠ {s.breached}</span>}
                  </div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)" }}>
                    <span style={{ color: D_COLORS[s.department] || "var(--sky-deep)", fontWeight: 700 }}>{s.active}</span> · <span style={{ color: "var(--mint-deep)" }}>{s.completed}</span>
                  </div>
                </div>
                <div className="load-bar-track">
                  <div className="load-bar-fill" style={{ width: `${maxLoad > 0 ? (s.active / maxLoad) * 100 : 0}%`, background: bottleneck ? "var(--rose-deep)" : D_COLORS[s.department] || "var(--sky)" }} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="panel">
          <h2>📋 All Active Requests</h2>
          <table className="request-table">
            <thead>
              <tr>{["Tracking ID","Patient","Type","Dept","Status","SLA","Doc Timer"].map(h => <th key={h}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {requests.filter(r => !["Completed","Rejected"].includes(r.status)).map(req => {
                const docLate = docLateIds.has(req.id);
                const responded = req.status !== "Assigned";
                return (
                  <tr key={req.id} className={docLate && !responded ? "row-doc-late" : req.slaBreached ? "row-breached" : ""}>
                    <td><span className="tracking-id">{req.trackingId || `REQ-${req.id}`}</span></td>
                    <td style={{ fontWeight: 600, color: "var(--text)" }}>{req.patientName}</td>
                    <td>{req.requestType}</td>
                    <td>{req.department}</td>
                    <td><span className={`status ${(req.status||"").toLowerCase().replace(" ","-")}`}>{req.status}</span></td>
                    <td><SLATimer createdAt={req.createdAt} slaBreached={req.slaBreached} /></td>
                    <td>
                      <DocResponseTimer
                        assignedAt={req.assignedAt}
                        createdAt={req.createdAt}
                        responded={responded}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════════════════
function App() {
  const [role, setRole]           = useState(null);
  const [requests, setRequests]   = useState([]);
  const [patientName, setPatientName] = useState("");
  const [requestType, setRequestType] = useState("");
  const [department, setDepartment]   = useState("");
  const [priority, setPriority]       = useState("Medium");
  const [search, setSearch]           = useState("");
  const [notifications, setNotifications] = useState([]);
  const [toasts, setToasts]               = useState([]);
  const [auditTarget, setAuditTarget]     = useState(null);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showTracker, setShowTracker]     = useState(false);
  const prevRef = useRef([]);

  const addNotif = msg => setNotifications(p => [{ message: msg, timestamp: new Date(), read: false }, ...p].slice(0, 30));

  const addToast = (message) => {
    const id = Date.now() + Math.random();
    setToasts(p => [...p, { id, message, timestamp: new Date() }]);
    // Also add to notification bell
    addNotif(`🩺 Doc late: ${message}`);
    // Auto-dismiss after 6s
    setTimeout(() => {
      setToasts(p => p.map(t => t.id === id ? { ...t, leaving: true } : t));
      setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 350);
    }, 6000);
  };

  const dismissToast = (id) => {
    setToasts(p => p.map(t => t.id === id ? { ...t, leaving: true } : t));
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 350);
  };

  const fetchRequests = () => {
    fetch("http://localhost:5000/requests").then(r => r.json()).then(data => {
      const prev = prevRef.current;
      if (prev.length > 0) {
        data.forEach(req => {
          const p = prev.find(x => x.id === req.id);
          if (!p) addNotif(`🆕 ${req.trackingId} — ${req.patientName}`);
          else if (p.status !== req.status) addNotif(`⇄ ${req.trackingId}: ${p.status} → ${req.status}`);
          else if (!p.slaBreached && req.slaBreached) addNotif(`⚠ SLA Breach: ${req.trackingId}`);
        });
      }
      prevRef.current = data;
      setRequests(data);
    });
  };

  useEffect(() => {
    if (role === "reception" || role === "supervisor") {
      fetchRequests();
      const i = setInterval(fetchRequests, 8000);
      return () => clearInterval(i);
    }
  }, [role]);

  const createRequest = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:5000/requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ patientName, requestType, department, priority, createdBy: "Reception" }),
    });
    setPatientName(""); setRequestType(""); setDepartment(""); setPriority("Medium");
    fetchRequests();
  };

  const updateStatus = async (id, newStatus, dept) => {
    await fetch(`http://localhost:5000/requests/${id}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ newStatus, updatedBy: role, department: dept }),
    });
    fetchRequests();
  };

  const predictedDept = requestType.toLowerCase().includes("cardio") ? "Cardiology"
    : requestType.toLowerCase().includes("ortho") ? "Orthopedics"
    : requestType ? "General Medicine" : null;

  const filtered = requests.filter(req => {
    const q = search.toLowerCase();
    return !q || req.patientName?.toLowerCase().includes(q) || req.trackingId?.toLowerCase().includes(q) || req.requestType?.toLowerCase().includes(q) || req.status?.toLowerCase().includes(q);
  });

  const ROLE_META = {
    reception:   { color: "var(--sky-deep)",   bg: "var(--sky-soft)",   badge: "RECEPTION"   },
    cardiology:  { color: "var(--rose-deep)",   bg: "var(--rose-soft)",  badge: "CARDIOLOGY"  },
    orthopedics: { color: "var(--amber-deep)",  bg: "var(--amber-soft)", badge: "ORTHOPEDICS" },
    supervisor:  { color: "var(--lav-deep)",    bg: "var(--lav-soft)",   badge: "SUPERVISOR"  },
  };

  // ── Role Select ──
  if (!role) {
    return (
      <>
        <StyleTag />
        <div className="role-container">
          <div className="role-card">
            <span className="role-card-logo">🏥</span>
            <h1 className="role-title">Hospital Workflow<br />System</h1>
            <p className="role-subtitle">Real-time inter-department request management</p>
            <div className="role-buttons">
              {[
                { id: "reception",   cls: "reception",   icon: "🏥", label: "Reception",   desc: "Create & monitor all requests" },
                { id: "cardiology",  cls: "cardiology",  icon: "❤️", label: "Cardiology",  desc: "Manage cardiac department queue" },
                { id: "orthopedics", cls: "orthopedics", icon: "🦴", label: "Orthopedics", desc: "Manage ortho department queue" },
                { id: "supervisor",  cls: "supervisor",  icon: "📋", label: "Supervisor",  desc: "Live ops view + SLA escalations" },
              ].map(r => (
                <button key={r.id} className={`role-btn ${r.cls}`} onClick={() => setRole(r.id)}>
                  <span className="role-btn-icon">{r.icon}</span>
                  <span className="role-btn-label">{r.label}</span>
                  <span className="role-btn-desc">{r.desc}</span>
                </button>
              ))}
            </div>
            <button className="role-track-btn" onClick={() => setShowTracker(true)}>🔍 Track my request by ID</button>
          </div>
          {showTracker && <PatientTrackerModal onClose={() => setShowTracker(false)} />}
          <ToastContainer toasts={toasts} onDismiss={dismissToast} />
        </div>
      </>
    );
  }

  const meta = ROLE_META[role] || ROLE_META.reception;

  return (
    <>
      <StyleTag />
      <div className="dashboard">
        <header className="topbar">
          <h1>
            <span className="topbar-logo">🏥</span>
            Hospital Workflow System
          </h1>
          <div className="topbar-actions">
            <span className="topbar-role-badge" style={{ background: meta.bg, color: meta.color }}>{meta.badge}</span>
            <button className="topbar-btn" onClick={() => setShowTracker(true)}>🔍 Track</button>
            {(role === "reception" || role === "supervisor") && (
              <button className="topbar-btn" onClick={() => setShowAnalytics(true)}>📊 Analytics</button>
            )}
            <NotificationBell notifications={notifications} onClear={() => setNotifications([])} />
            <button className="logout-btn" onClick={() => setRole(null)}>← Switch Role</button>
          </div>
        </header>

        <div className="content">
          <main className="main-panel">

            {/* ── RECEPTION ── */}
            {role === "reception" && (
              <>
                <div className="panel">
                  <h2>✦ Create New Request</h2>
                  <form className="form" onSubmit={createRequest}>
                    <div className="form-field">
                      <label className="form-label">Patient Name</label>
                      <input placeholder="Full name" value={patientName} onChange={e => setPatientName(e.target.value)} required />
                    </div>
                    <div className="form-field">
                      <label className="form-label">
                        Request Type {predictedDept && <span style={{ color: "var(--sky-deep)", fontStyle: "normal" }}>→ {predictedDept}</span>}
                      </label>
                      <input placeholder="e.g. Cardio checkup" value={requestType} onChange={e => setRequestType(e.target.value)} required />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Department</label>
                      <select value={department} onChange={e => setDepartment(e.target.value)} required>
                        <option value="" disabled>Select department</option>
                        <option value="Cardiology">Cardiology</option>
                        <option value="Orthopedics">Orthopedics</option>
                      </select>
                    </div>
                    <div className="form-field">
                      <label className="form-label">&nbsp;</label>
                      <button type="submit">Create →</button>
                    </div>
                  </form>
                </div>

                <div className="kpi-container">
                  {[
                    { label: "Total Requests", value: requests.length,                                                                       color: "var(--sky-deep)"   },
                    { label: "In Progress",    value: requests.filter(r => ["Assigned","In Review"].includes(r.status)).length,               color: "var(--amber-deep)" },
                    { label: "Completed",      value: requests.filter(r => r.status === "Completed").length,                                  color: "var(--mint-deep)"  },
                    { label: "SLA Breached",   value: requests.filter(r => r.slaBreached).length,                                             color: "var(--rose-deep)"  },
                  ].map(k => (
                    <div key={k.label} className="kpi-card" style={{ "--kpi-color": k.color }}>
                      <h3>{k.label}</h3>
                      <p>{k.value}</p>
                    </div>
                  ))}
                </div>

                <div className="panel">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                    <h2 style={{ margin: 0 }}>Active Requests</h2>
                    <input className="search-input" placeholder="🔍  Search patient, ID, status…" value={search} onChange={e => setSearch(e.target.value)} />
                  </div>
                  {filtered.length === 0 ? (
                    <div className="empty-state">
                      <div className="empty-state-icon">📭</div>
                      <div className="empty-state-text">{search ? `No results for "${search}"` : "No requests yet"}</div>
                    </div>
                  ) : (
                    <table className="request-table">
                      <thead>
                        <tr>
                          {["Tracking ID","Patient","Type","Department","Status","SLA","Doc Timer","Update","Updated By","Audit"].map(h => <th key={h}>{h}</th>)}
                        </tr>
                      </thead>
                      <tbody>
                        {filtered.map(req => (
                          <tr key={req.id} className={req.slaBreached ? "row-breached" : ""}>
                            <td><span className="tracking-id">{req.trackingId || `REQ-${req.id}`}</span></td>
                            <td style={{ fontWeight: 600, color: "var(--text)" }}>{req.patientName}</td>
                            <td>{req.requestType}</td>
                            <td>{req.department}</td>
                            <td><span className={`status ${(req.status||"").toLowerCase().replace(" ","-")}`}>{req.status}</span></td>
                            <td><SLATimer createdAt={req.createdAt} slaBreached={req.slaBreached} /></td>
                            <td><DocResponseTimer assignedAt={req.assignedAt} createdAt={req.createdAt} responded={req.status !== "Assigned"} /></td>
                            <td>
                              <select onChange={e => updateStatus(req.id, e.target.value, req.department)} defaultValue="">
                                <option value="" disabled>Change</option>
                                {["Assigned","In Review","Approved","Rejected","Completed"].map(s => <option key={s} value={s}>{s}</option>)}
                              </select>
                            </td>
                            <td style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: 11 }}>{req.updatedBy}</td>
                            <td><button className="btn-audit" onClick={() => setAuditTarget(req.trackingId)}>🔒 Log</button></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </>
            )}

            {role === "supervisor"  && <SupervisorView requests={requests} onToast={addToast} />}

            {role === "cardiology"  && <Cardiology updateStatus={updateStatus} />}
            {role === "orthopedics" && <Orthopedics updateStatus={updateStatus} />}
          </main>
        </div>

        {auditTarget   && <AuditModal trackingId={auditTarget} onClose={() => setAuditTarget(null)} />}
        {showAnalytics && <AnalyticsModal requests={requests} onClose={() => setShowAnalytics(false)} />}
        {showTracker   && <PatientTrackerModal onClose={() => setShowTracker(false)} />}
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </div>
    </>
  );
}

export default App;