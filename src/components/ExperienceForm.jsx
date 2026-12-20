import useDraft from "../hooks/useDraft";
import BulletEditor from "./BulletEditor";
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
  const [draft, handleChange, setField] = useDraft(entry);

  function handleSubmit(e) {
    e.preventDefault();
    onSave({
      ...draft,
      bullets: draft.bullets.filter((bullet) => bullet.text.trim()),
    });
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
      <BulletEditor
        label="Description"
        tag="optional"
        bullets={draft.bullets}
        onChange={(bullets) => setField("bullets", bullets)}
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
