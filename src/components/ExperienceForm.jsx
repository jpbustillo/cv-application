import useDraft from "../hooks/useDraft";
import FormField from "./FormField";
import FormActions from "./FormActions";
import "../styles/Experience.css";

function ExperienceForm({ entry, isNew, onSave, onCancel, onDelete }) {
  const [draft, handleChange] = useDraft(entry);

  function handleSubmit(e) {
    e.preventDefault();
    onSave(draft);
  }

  return (
    <form onSubmit={handleSubmit}>
      <FormField
        label="Company name"
        name="company"
        value={draft.company}
        onChange={handleChange}
        placeholder="Enter company name"
        required
      />
      <FormField
        label="Position Title"
        name="position"
        value={draft.position}
        onChange={handleChange}
        placeholder="Enter position title"
        required
      />
      <FormField
        label="Start Date"
        name="startDate"
        value={draft.startDate}
        onChange={handleChange}
        placeholder="Enter start date"
      />
      <FormField
        label="End Date"
        name="endDate"
        value={draft.endDate}
        onChange={handleChange}
        placeholder="Enter end date"
      />
      <FormField
        label="Location (optional)"
        name="location"
        value={draft.location}
        onChange={handleChange}
        placeholder="Enter location"
      />
      <FormField
        label="Desription (optional)"
        name="description"
        value={draft.description}
        onChange={handleChange}
        placeholder="Enter description"
        multiline
      />

      <FormActions
        isNew={isNew}
        onDelete={() => onDelete(draft.id)}
        onCancel={onCancel}
      />
    </form>
  );
}

export default ExperienceForm;
