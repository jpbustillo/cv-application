export function formatDateRange(startDate, endDate) {
  return [startDate, endDate].filter(Boolean).join(" - ");
}

export function splitLines(text) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}
