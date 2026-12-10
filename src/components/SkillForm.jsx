import useDraft from "../hooks/useDraft";
import FormField from "./FormField";
import FormActions from "./FormActions";

function SkillForm({ entry, isNew, onSave, onCancel, onDelete }) {
  const [draft, handleChange] = useDraft(entry);

  function handleSubmit(e) {
    e.preventDefault();
    onSave(draft);
  }

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <FormField
        label="Category"
        name="label"
        value={draft.label}
        onChange={handleChange}
        placeholder="e.g. Technical, Language, Interests"
        required
      />
      <FormField
        label="Details"
        name="value"
        value={draft.value}
        onChange={handleChange}
        placeholder="e.g. Microsoft Excel, Canva, Google Workspace"
        required
      />

      <FormActions
        isNew={isNew}
        onDelete={() => onDelete(draft.id)}
        onCancel={onCancel}
      />
    </form>
  );
}

export default SkillForm;
