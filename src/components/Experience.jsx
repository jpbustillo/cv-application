import { useState } from "react";
import AccordionSection from "./AccordionSection";
import EntryList from "./EntryList";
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
    <AccordionSection title="Experience" isOpen={isOpen} onToggle={onToggle}>
      {editingEntry ? (
        <ExperienceForm
          entry={editingEntry}
          onSave={handleSave}
          onCancel={() => setEditingEntry(null)}
          onDelete={handleDelete}
        />
      ) : (
        <>
          <EntryList
            entries={entries}
            getLabel={(entry) => entry.company}
            onEdit={setEditingEntry}
            onToggleHidden={onToggleHidden}
          />
          <button
            type="button"
            onClick={() => setEditingEntry(createEmptyExperience)}
          >
            + Experience
          </button>
        </>
      )}
    </AccordionSection>
  );
}

export default Experience;
