// API client for frontend to communicate with backend

const API_BASE = window.location.hostname === "localhost"
  ? "http://localhost:4000"
  : "/api";

async function getStudentData(enrollment) {
  const res = await fetch(`${API_BASE}/api/student/${enrollment}`);
  if (!res.ok) throw new Error("Student not found");
  return res.json();
}

async function submitFeedback(enrollment, message) {
  const res = await fetch(`${API_BASE}/api/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ enrollment, message }),
  });
  if (!res.ok) throw new Error("Failed to submit feedback");
  return res.json();
}

async function healthCheck() {
  const res = await fetch(`${API_BASE}/health`);
  return res.json();
}
