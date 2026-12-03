import { useState } from "react";
import { upsertEntry, removeEntry, toggleEntryHidden } from "../utils/entries";

function useEntries() {
  const [entries, setEntries] = useState([]);

  function save(entry) {
    setEntries((prev) => upsertEntry(prev, entry));
  }

  function remove(id) {
    setEntries((prev) => removeEntry(prev, id));
  }

  function toggleHidden(id) {
    setEntries((prev) => toggleEntryHidden(prev, id));
  }

  return { entries, save, remove, toggleHidden };
}

export default useEntries;
