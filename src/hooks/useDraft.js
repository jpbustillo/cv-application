import { useState } from "react";

function useDraft(initialEntry) {
  const [draft, setDraft] = useState(initialEntry);

  function setField(name, value) {
    setDraft((prev) => ({ ...prev, [name]: value }))
  }

  function handleChange(e) {
    setField(e.target.name, e.target.value);
  }

  return [draft, handleChange, setField];
}

export default useDraft;
