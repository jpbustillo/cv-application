import useDraft from "../hooks/useDraft";
import FormField from "./FormField";
import FormActions from "./FormActions";

function EducationForm({ entry, isNew, onSave, onCancel, onDelete }) {
  const [draft, handleChange] = useDraft(entry);

  function handleSubmit(e) {
    e.preventDefault();
    onSave(draft);
  }

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <FormField
        label="School"
        name="school"
        value={draft.school}
        onChange={handleChange}
        placeholder="Enter school / university"
        required
      />
      <FormField
        label="Degree"
        name="degree"
        value={draft.degree}
        onChange={handleChange}
        placeholder="Enter degree / field of study"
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

      <FormActions
        isNew={isNew}
        onDelete={() => onDelete(draft.id)}
        onCancel={onCancel}
      />
    </form>
  );
}

export default EducationForm;
