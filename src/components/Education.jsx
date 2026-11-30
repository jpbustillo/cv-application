import { useState } from "react";
import EducationForm from "./EducationForm";
import "../styles/Education.css";

function createEmptyEducation() {
  return {
    id: crypto.randomUUID(),
    school: "",
    degree: "",
    startDate: "",
    endDate: "",
    location: "",
    hidden: false,
  };
}

function Education({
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
    <section className="education">
      <h2>
        <button type="button" onClick={onToggle} aria-expanded={isOpen}>
          Education
        </button>
      </h2>

      {isOpen &&
        (editingEntry ? (
          <EducationForm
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
                  <span>{entry.school}</span>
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
              onClick={() => setEditingEntry(createEmptyEducation())}
            >
              + Education
            </button>
          </>
        ))}
    </section>
  );
}

export default Education;
