// Formats an ISO date string ("2026-06-20") into a readable label
// ("Jun 20, 2026"). Falls back gracefully for invalid input.
export function formatDate(dateString) {
  if (!dateString) return "Unknown date";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
