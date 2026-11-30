import { useState } from "react";
import ExperienceForm from "./ExperienceForm";
import "../styles/Experience.css";

function createEmptyExperience() {
  return {
    id: crypto.randomUUID(),
    company: "",
    position: "",
    startDate: "",
    endDate: "",
    location: "",
    description: "",
    hidden: false,
  };
}

function Experience({
  entries,
  onSave,
  onDelete,
  onToggleHidden,
  isOpen,
  onToggle,
}) {
  const [editingEntry, setEditingEntry] = useState(null);

  function handleSave(entry) {
    onSave(entry);
    setEditingEntry(null);
  }

  function handleDelete(id) {
    onDelete(id);
    setEditingEntry(null);
  }

  return (
    <section className="experience">
      <h2>
        <button type="button" onClick={onToggle} aria-expanded={isOpen}>
          Experience
        </button>
      </h2>

      {isOpen &&
        (editingEntry ? (
          <ExperienceForm
            entry={editingEntry}
            onSave={handleSave}
            onCancel={() => setEditingEntry(null)}
            onDelete={handleDelete}
          />
        ) : (
          <>
            <ul>
              {entries.map((entry) => (
                <li key={entry.id}>
                  <span>{entry.company}</span>
                  <button type="button" onClick={() => setEditingEntry(entry)}>
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleHidden(entry.id)}
                  >
                    {entry.hidden ? "Show" : "Hide"}
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setEditingEntry(createEmptyExperience())}
            >
              + Experience
            </button>
          </>
        ))}
    </section>
  );
}

export default Experience;
