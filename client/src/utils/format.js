// Formats a Mongo ObjectId + createdAt into a readable registry ticket number,
// e.g. "CCR-2026-4F2A9C"
export const formatTicketId = (id, createdAt) => {
  const year = createdAt ? new Date(createdAt).getFullYear() : new Date().getFullYear();
  const shortId = id ? id.slice(-6).toUpperCase() : "000000";
  return `CCR-${year}-${shortId}`;
};

export const formatDate = (date) => {
  if (!date) return "—";
  return new Date(date).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const formatDateTime = (date) => {
  if (!date) return "—";
  return new Date(date).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const formatTime = (date) => {
  if (!date) return "";
  return new Date(date).toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
};
