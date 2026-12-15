export function formatDateRange(startDate, endDate) {
  return [startDate, endDate].filter(Boolean).join(" - ");
}

export function splitLines(text) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export function formatLinkHref(link) {
  return /^https?:\/\//i.test(link) ? link : `https://${link}`;
}

export function formatLinkText(link) {
  return link.replace(/^https?:\/\//i, "").replace(/\/$/, "");
}
