// Utility functions shared across the app

function calculateAttendancePercentage(attended, total) {
  if (total === 0) return 0;
  return ((attended / total) * 100).toFixed(1);
}

function formatDate(dateStr) {
  if (!dateStr) return null;
  return new Date(dateStr).toLocaleDateString("en-IN");
}

function validateFeedback(message) {
  const words = message.trim().split(/\s+/);
  if (words.length > 50) return { valid: false, error: "Max 50 words allowed" };
  return { valid: true };
}

module.exports = { calculateAttendancePercentage, formatDate, validateFeedback };
