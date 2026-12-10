import { useState } from "react";
import AccordionSection from "./AccordionSection";
import EntryList from "./EntryList";
import "../styles/buttons.css";

function EntrySection({
  title,
  tag,
  addLabel = title,
  icon,
  entries,
  getLabel,
  createEmptyEntry,
  FormComponent,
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
    <AccordionSection
      title={title}
      tag={tag}
      icon={icon}
      isOpen={isOpen}
      onToggle={onToggle}
    >
      {editingEntry ? (
        <FormComponent
          entry={editingEntry}
          isNew={!entries.some((item) => item.id === editingEntry.id)}
          onSave={handleSave}
          onCancel={() => setEditingEntry(null)}
          onDelete={handleDelete}
        />
      ) : (
        <>
          <EntryList
            entries={entries}
            getLabel={getLabel}
            onEdit={setEditingEntry}
            onToggleHidden={onToggleHidden}
          />
          <button
            className="btn btn-pill"
            type="button"
            onClick={() => setEditingEntry(createEmptyEntry())}
          >
            + {addLabel}
          </button>
        </>
      )}
    </AccordionSection>
  );
}

export default EntrySection;
