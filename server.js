const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let requests = [];

// Auto department assignment
function assignDepartment(requestType) {
  const type = requestType.toLowerCase();
  if (type.includes("cardio")) return "Cardiology";
  if (type.includes("ortho")) return "Orthopedics";
  return "General Medicine";
}

// Allowed status transitions
const allowedTransitions = {
  Submitted: ["Assigned"],
  Assigned: ["In Review"],
  "In Review": ["Approved", "Rejected"],
  Approved: ["Completed"],
  Rejected: [],
  Completed: [],
};

// GET requests by department
app.get("/requests/department/:dept", (req, res) => {
  const dept = req.params.dept;
  const filtered = requests.filter((r) => r.department === dept);
  res.json(filtered);
});

// GET all requests
app.get("/requests", (req, res) => {
  // Ensure every request has a trackingId even if created before this fix
  const result = requests.map((r, i) => ({
    ...r,
    trackingId: r.trackingId || `REQ-${new Date(r.createdAt).getFullYear()}-${String(i + 1).padStart(4, "0")}`,
  }));
  res.json(result);
});

// GET single request
app.get("/requests/:id", (req, res) => {
  const request = requests.find((r) => r.id == req.params.id);
  if (!request) return res.status(404).json({ message: "Not found" });
  res.json(request);
});

// CREATE REQUEST
app.post("/requests", (req, res) => {
  console.log("Incoming body:", req.body);
  const { patientName, requestType, department, priority, createdBy } = req.body;

  if (!patientName || !requestType) {
    return res.status(400).json({ message: "Missing data" });
  }

  const now = new Date();

  const newRequest = {
    id: Date.now(),
    trackingId: `REQ-${new Date().getFullYear()}-${String(requests.length + 1).padStart(4, "0")}`,
    patientName,
    requestType,
    department: department || assignDepartment(requestType),
    priority: priority || "Medium",
    status: "Assigned",
    createdAt: now,
    assignedAt: now,      // ← KEY FIX: set assignedAt so doc timer works immediately
    updatedAt: now,
    updatedBy: createdBy || "Reception",
    history: [
      {
        status: "Assigned",
        note: "Request created and assigned",
        timestamp: now,
        actor: createdBy || "Reception",
      },
    ],
  };

  requests.push(newRequest);
  res.status(201).json(newRequest);
});

// UPDATE STATUS
app.put("/requests/:id/status", (req, res) => {
  console.log("PUT HIT");
  console.log("Params:", req.params);
  console.log("Body:", req.body);

  const requestId = req.params.id;
  const { newStatus, updatedBy, department } = req.body;

  const request = requests.find((r) => r.id == requestId);
  if (!request) {
    return res.status(404).json({ message: "Request not found" });
  }

  // Department authorization
  if (request.department !== department) {
    return res.status(403).json({ message: "Unauthorized department" });
  }

  // Status transition check
  const transitions = allowedTransitions[request.status];
  if (!transitions) {
    return res.status(400).json({ message: "Unknown current status" });
  }
  if (!transitions.includes(newStatus)) {
    return res.status(400).json({ message: `Invalid transition: ${request.status} → ${newStatus}` });
  }

  // SLA delay check (1 minute)
  const diffInMinutes = (new Date() - new Date(request.createdAt)) / (1000 * 60);
  if (diffInMinutes > 1) {
    request.isDelayed = true;
  }

  // If doctor is first responding (moving out of Assigned), record responseAt
  if (request.status === "Assigned" && newStatus === "In Review") {
    request.responseAt = new Date();
    const responseTimeMs = new Date() - new Date(request.assignedAt);
    request.responseTimeMs = responseTimeMs;
    console.log(`Doctor responded in ${Math.round(responseTimeMs / 1000)}s for ${request.trackingId}`);
  }

  request.history.push({
    from: request.status,
    to: newStatus,
    updatedBy,
    timestamp: new Date(),
    actor: updatedBy,
  });

  request.status = newStatus;
  request.updatedAt = new Date();
  request.updatedBy = updatedBy;

  res.json(request);
});

// AUDIT LOG
app.get("/audit", (req, res) => {
  const { trackingId } = req.query;
  const request = requests.find((r) => r.trackingId === trackingId);
  if (!request) return res.status(404).json({ message: "Not found" });

  const log = request.history.map((entry, i) => ({
    id: i,
    action: i === 0 ? "CREATED" : entry.from === entry.to ? "STATUS_CHANGE" : "STATUS_CHANGE",
    from: entry.from || null,
    to: entry.to || entry.status || null,
    actor: entry.updatedBy || entry.actor || "System",
    timestamp: entry.timestamp,
    meta: { department: request.department },
  }));

  // Inject SLA_BREACH entry if request was delayed
  if (request.isDelayed) {
    log.push({
      id: log.length,
      action: "SLA_BREACH",
      from: null,
      to: null,
      actor: "System",
      timestamp: new Date(new Date(request.createdAt).getTime() + 60000),
      meta: { department: request.department },
    });
    log.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  }

  res.json(log);
});


app.get("/escalations", (req, res) => {
  const breached = requests.filter(r => r.isDelayed && !["Completed","Rejected"].includes(r.status));
  res.json(breached.map(r => ({
    id: r.id,
    message: `${r.patientName} (${r.trackingId}) — SLA breached in ${r.department}`,
    timestamp: r.updatedAt,
    acknowledged: false,
  })));
});

app.put("/escalations/:id/ack", (req, res) => {
  res.json({ acknowledged: true });
});

// DASHBOARD stats
app.get("/dashboard", (req, res) => {
  const depts = ["Cardiology", "Orthopedics", "General Medicine"];
  const stats = depts.map(dept => ({
    department: dept,
    active:    requests.filter(r => r.department === dept && !["Completed","Rejected"].includes(r.status)).length,
    completed: requests.filter(r => r.department === dept && r.status === "Completed").length,
    breached:  requests.filter(r => r.department === dept && r.isDelayed).length,
  }));
  res.json({ stats });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});