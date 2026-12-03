import { useState } from "react";

function useDraft(initialEntry) {
  const [draft, setDraft] = useState(initialEntry);

  function handleChange(e) {
    const { name, value } = e.target;
    setDraft((prev) => ({ ...prev, [name]: value }));
  }

  return [draft, handleChange];
}

export default useDraft;
