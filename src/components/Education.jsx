import { useState } from "react";
import AccordionSection from "./AccordionSection";
import EntryList from "./EntryList";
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
    <AccordionSection title="Education" isOpen={isOpen} onToggle={onToggle}>
      {editingEntry ? (
        <EducationForm
          entry={editingEntry}
          onSave={handleSave}
          onCancel={() => setEditingEntry(null)}
          onDelete={handleDelete}
        />
      ) : (
        <>
          <EntryList
            entries={entries}
            getLabel={(entry) => entry.school}
            onEdit={setEditingEntry}
            onToggleHidden={onToggleHidden}
          />
          <button
            type="button"
            onClick={() => setEditingEntry(createEmptyEducation)}
          >
            + Education
          </button>
        </>
      )}
    </AccordionSection>
  );
}

export default Education;
