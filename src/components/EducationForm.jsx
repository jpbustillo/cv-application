import { useState } from "react";
import "../styles/Education.css";

function EducationForm({ entry, onSave, onCancel, onDelete }) {
  const [draft, setDraft] = useState(entry);

  function handleChange(e) {
    const { name, value } = e.target;
    setDraft((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave(draft);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="education-school">School</label>
      <input
        id="education-school"
        name="school"
        type="text"
        placeholder="Enter school / university"
        value={draft.school}
        onChange={handleChange}
        required
      />

      <label htmlFor="education-degree">Degree</label>
      <input
        id="education-degree"
        name="degree"
        type="text"
        placeholder="Enter degree / field of study"
        value={draft.degree}
        onChange={handleChange}
        required
      />

      <label htmlFor="education-startDate">Start Date</label>
      <input
        id="education-startDate"
        name="startDate"
        type="text"
        placeholder="Enter start date"
        value={draft.startDate}
        onChange={handleChange}
      />

      <label htmlFor="education-endDate">End Date</label>
      <input
        id="education-endDate"
        name="endDate"
        type="text"
        placeholder="Enter end date"
        value={draft.endDate}
        onChange={handleChange}
      />

      <label htmlFor="education-location">Location (optional)</label>
      <input
        id="education-location"
        name="location"
        type="text"
        placeholder="Enter location"
        value={draft.location}
        onChange={handleChange}
      />

      <button type="button" onClick={() => onDelete(draft.id)}>
        Delete
      </button>
      <button type="button" onClick={onCancel}>
        Cancel
      </button>
      <button type="submit">Save</button>
    </form>
  );
}

export default EducationForm;
