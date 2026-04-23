const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Mock student database
const students = {
  "13701032024": {
    name: "Suhani Wadhwa",
    enrollment: "13701032024",
    branch: "IT2",
    sem: 4,
    proxyFlag: false,
    attendance: {
      attended: 5,
      total: 12,
      oldClassAttendance: 2,
    },
    assignments: [
      { id: 1, title: "Assignment 1", deadline: "27-Feb / 28-Feb", submittedOn: "20-03-2026", status: "submitted" },
      { id: 2, title: "Assignment 2", deadline: "19-March / 20-March", submittedOn: "20-03-2026", status: "submitted" },
      { id: 3, title: "Assignment 3", deadline: "30-April", submittedOn: null, status: "pending" },
    ],
    marks: {
      midTerm: { obtained: 30, total: 30 },
      endSem: { obtained: null, total: 60 },
      practical: { obtained: null, total: 15 },
      cap: { obtained: null, total: 10 },
    },
  },
};

// GET student dashboard data
app.get("/api/student/:enrollment", (req, res) => {
  const student = students[req.params.enrollment];
  if (!student) return res.status(404).json({ error: "Student not found" });
  res.json(student);
});

// POST feedback
app.post("/api/feedback", (req, res) => {
  const { enrollment, message } = req.body;
  if (!message || message.trim() === "") return res.status(400).json({ error: "Message is required" });
  console.log(`Feedback from ${enrollment}: ${message}`);
  res.json({ success: true, message: "Feedback submitted successfully" });
});

// Health check
app.get("/health", (req, res) => res.json({ status: "ok", time: new Date().toISOString() }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
