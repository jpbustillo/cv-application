export function upsertEntry(list, entry) {
  const exists = list.some((item) => item.id === entry.id);
  return exists
    ? list.map((item) => (item.id === entry.id ? entry : item))
    : [...list, entry];
}

export function insertEntryAfter(list, afterId, entry) {
  const index = list.findIndex((item) => item.id === afterId);
  if (index === -1) return [...list, entry];
  return [...list.slice(0, index + 1), entry, ...list.slice(index + 1)];
}

export function removeEntry(list, id) {
  return list.filter((item) => item.id !== id);
}

export function moveItem(items, index, direction) {
  const target = index + direction;
  if (target < 0 || target >= items.length) return items;

  const next = [...items];
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

export function toggleEntryHidden(list, id) {
  return list.map((item) =>
    item.id === id ? { ...item, hidden: !item.hidden } : item,
  );
}

export function getVisibleEntries(entries) {
  return entries.filter((entry) => !entry.hidden);
}
