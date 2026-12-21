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
  const target = index + direction; // direction is -1 (up) or +1 (down)
  if (target < 0 || target >= items.length) return items; //out of range: nothing to do

  const next = [...items]; // copy: never mutate state directly
  [next[index], next[target]] = [next[target], next[index]]; // swap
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
