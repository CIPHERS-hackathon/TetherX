import { useEffect, useState } from "react";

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
      <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 600, color,
        animation: slaBreached ? "pulse 1.2s infinite" : "none" }}>
        {slaBreached ? "⚠ BREACH" : `${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`}
      </span>
      <div style={{ width: 48, height: 4, background: "var(--border)", borderRadius: 2, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 2, transition: "width 1s linear" }} />
      </div>
    </div>
  );
}

function AuditModal({ trackingId, onClose }) {
  const [log, setLog] = useState([]);
  useEffect(() => {
    fetch(`http://localhost:5000/audit?trackingId=${trackingId}`)
      .then(r => r.json()).then(setLog).catch(() => setLog([]));
  }, [trackingId]);

  const ICONS = { CREATED: "🆕", STATUS_CHANGE: "⇄", SLA_BREACH: "⚠" };

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(44,36,32,0.35)",
      backdropFilter: "blur(6px)", display: "flex", alignItems: "center",
      justifyContent: "center", zIndex: 999, padding: 24
    }}>
      <div style={{
        background: "var(--surface)", borderRadius: 20, width: "100%", maxWidth: 520,
        maxHeight: "80vh", display: "flex", flexDirection: "column",
        boxShadow: "0 12px 40px rgba(100,80,60,0.15), 0 0 0 1px var(--border)"
      }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)",
          display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontFamily: "var(--font-head)", fontSize: 18, fontWeight: 600, color: "var(--text)" }}>
              🔒 Audit Trail
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--amber-deep)", marginTop: 3 }}>
              {trackingId}
            </div>
          </div>
          <button onClick={onClose} style={{
            padding: "6px 12px", borderRadius: 8, border: "1px solid var(--border)",
            background: "var(--surface2)", color: "var(--text-mid)", fontSize: 12,
            fontWeight: 600, cursor: "pointer"
          }}>✕ Close</button>
        </div>
        <div style={{ padding: "20px 24px", overflowY: "auto", flex: 1 }}>
          {log.length === 0
            ? <p style={{ color: "var(--text-dim)", textAlign: "center", fontFamily: "var(--font-mono)", fontSize: 13, padding: "20px 0" }}>No entries.</p>
            : (
              <div style={{ position: "relative", paddingLeft: 24 }}>
                <div style={{ position: "absolute", left: 6, top: 8, bottom: 8, width: 1.5, background: "var(--border)" }} />
                {log.map(entry => (
                  <div key={entry.id} style={{ position: "relative", marginBottom: 12, display: "flex", gap: 12 }}>
                    <div style={{
                      position: "absolute", left: -20, top: 6,
                      width: 9, height: 9, borderRadius: "50%",
                      background: entry.action === "SLA_BREACH" ? "var(--rose-deep)" : "var(--amber)",
                      border: "2px solid var(--surface)", zIndex: 1
                    }} />
                    <div style={{
                      background: entry.action === "SLA_BREACH" ? "var(--rose-soft)" : "var(--surface2)",
                      border: `1px solid ${entry.action === "SLA_BREACH" ? "var(--rose)" : "var(--border)"}`,
                      borderRadius: 8, padding: "10px 14px", flex: 1, fontSize: 13
                    }}>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ fontWeight: 600, color: "var(--text)" }}>
                          {ICONS[entry.action] || "◆"} {entry.action.replace(/_/g, " ")}
                          {entry.from && entry.to && entry.from !== entry.to &&
                            <span style={{ color: "var(--text-dim)", fontWeight: 400 }}> · {entry.from} → {entry.to}</span>}
                        </span>
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)" }}>
                          {new Date(entry.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <div style={{ fontSize: 11, color: "var(--amber-deep)", fontFamily: "var(--font-mono)", marginTop: 3 }}>
                        {entry.actor}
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

const ALLOWED = {
  Submitted: ["Assigned"], Assigned: ["In Review"],
  "In Review": ["Approved", "Rejected"], Approved: ["Completed"],
  Rejected: [], Completed: [],
};

function Orthopedics({ updateStatus }) {
  const [orthoRequests, setOrthoRequests] = useState([]);
  const [auditTarget, setAuditTarget] = useState(null);

  const fetchOrthoRequests = () => {
    fetch("http://localhost:5000/requests/department/Orthopedics")
      .then(res => res.json())
      .then(data => setOrthoRequests(data))
      .catch(() => {});
  };

  useEffect(() => {
    fetchOrthoRequests();
    const i = setInterval(fetchOrthoRequests, 8000);
    return () => clearInterval(i);
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    await updateStatus(id, newStatus, "Orthopedics");
    fetchOrthoRequests();
  };

  const active = orthoRequests.filter(r => !["Completed","Rejected"].includes(r.status)).length;

  return (
    <div style={{
      background: "var(--surface)", borderRadius: 20, padding: 24,
      border: "1px solid var(--border)", boxShadow: "0 1px 3px rgba(100,80,60,0.08)"
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22 }}>🦴</span>
          <span style={{ fontFamily: "var(--font-head)", fontSize: 20, fontWeight: 600, color: "var(--text)" }}>
            Orthopedics
          </span>
        </div>
        <span style={{
          background: "var(--amber-soft)", color: "var(--amber-deep)",
          border: "1px solid var(--amber)", borderRadius: 20,
          padding: "3px 12px", fontFamily: "var(--font-mono)",
          fontSize: 11, fontWeight: 700
        }}>
          {active} Active
        </span>
      </div>

      {orthoRequests.length === 0 ? (
        <div style={{ padding: 48, textAlign: "center" }}>
          <div style={{ fontSize: 40, marginBottom: 10, opacity: 0.4 }}>📭</div>
          <div style={{ fontSize: 14, color: "var(--text-dim)", fontStyle: "italic" }}>
            No orthopedics requests yet.
          </div>
        </div>
      ) : (
        <table className="request-table">
          <thead>
            <tr>
              {["Tracking ID","Patient","Type","Status","SLA","Update","Audit"].map(h =>
                <th key={h}>{h}</th>
              )}
            </tr>
          </thead>
          <tbody>
            {orthoRequests.map(req => (
              <tr key={req.id} className={req.slaBreached ? "row-breached" : ""}>
                <td>
                  <span style={{
                    fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 600,
                    color: "var(--amber-deep)", background: "var(--amber-soft)",
                    padding: "3px 8px", borderRadius: 6
                  }}>
                    {req.trackingId || `REQ-${req.id}`}
                  </span>
                </td>
                <td style={{ fontWeight: 600, color: "var(--text)" }}>{req.patientName}</td>
                <td style={{ color: "var(--text-mid)" }}>{req.requestType}</td>
                <td>
                  <span className={`status ${(req.status||"").toLowerCase().replace(" ","-")}`}>
                    {req.status}
                  </span>
                </td>
                <td><SLATimer createdAt={req.createdAt} slaBreached={req.slaBreached} /></td>
                <td>
                  {(ALLOWED[req.status] || []).length > 0 ? (
                    <select
                      defaultValue=""
                      onChange={e => { if (e.target.value) handleStatusChange(req.id, e.target.value); }}
                    >
                      <option value="" disabled>Change</option>
                      {ALLOWED[req.status].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  ) : (
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)" }}>—</span>
                  )}
                </td>
                <td>
                  <button className="btn-audit" onClick={() => setAuditTarget(req.trackingId || `REQ-${req.id}`)}>
                    🔒 Log
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {auditTarget && <AuditModal trackingId={auditTarget} onClose={() => setAuditTarget(null)} />}
    </div>
  );
}

export default Orthopedics;