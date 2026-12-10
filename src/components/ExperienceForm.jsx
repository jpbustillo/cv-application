import useDraft from "../hooks/useDraft";
import FormField from "./FormField";
import FormActions from "./FormActions";

const DEFAULT_LABELS = {
  company: "Company Name",
  position: "Position Title",
};

function ExperienceForm({
  entry,
  isNew,
  onSave,
  onCancel,
  onDelete,
  labels = DEFAULT_LABELS,
}) {
  const [draft, handleChange] = useDraft(entry);

  function handleSubmit(e) {
    e.preventDefault();
    onSave(draft);
  }

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <FormField
        label={labels.company}
        name="company"
        value={draft.company}
        onChange={handleChange}
        placeholder={`Enter ${labels.company.toLowerCase()}`}
        required
      />
      <FormField
        label={labels.position}
        name="position"
        value={draft.position}
        onChange={handleChange}
        placeholder={`Enter ${labels.position.toLowerCase()}`}
        required
      />
      <div className="form-row">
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
      </div>
      <FormField
        label="Location"
        tag="optional"
        name="location"
        value={draft.location}
        onChange={handleChange}
        placeholder="Enter location"
      />
      <FormField
        label="Description"
        tag="optional"
        name="description"
        value={draft.description}
        onChange={handleChange}
        placeholder="Enter one bullet point per line"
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
