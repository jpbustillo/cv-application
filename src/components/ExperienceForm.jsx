import { useState } from "react";
import "../styles/Experience.css";

function ExperienceForm({ entry, onSave, onCancel, onDelete }) {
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
      <label htmlFor="experience-company">Company Name</label>
      <input 
        id="experience-company"
        name="company"
        type="text" 
        placeholder="Enter company name"
        value={draft.company}
        onChange={handleChange}
        required
      />

      <label htmlFor="experience-position">Position Title</label>
      <input 
        id="experience-position"
        name="position"
        type="text"
        placeholder="Enter position title"
        value={draft.position}
        onChange={handleChange}
        required
      />

      <label htmlFor="experience-startDate">Start Date</label>
      <input 
        id="experience-startDate"
        name="startDate"
        type="text"
        placeholder="Enter start date"
        value={draft.startDate}
        onChange={handleChange}
      />

      <label htmlFor="experience-endDate">End Date</label>
      <input 
        id="experience-endDate"
        name="endDate"
        type="text" 
        placeholder="Enter end date"
        value={draft.endDate}
        onChange={handleChange}
      />

      <label htmlFor="experience-location">Location (optional)</label>
      <input 
        id="experience-location"
        name="location"
        type="text"
        placeholder="Enter location"
        value={draft.location}
        onChange={handleChange}
      />

      <label htmlFor="experience-description">Description (optional)</label>
      <textarea
        id="experience-description"
        name="description"
        rows="4"
        placeholder="Enter description"
        value={draft.description}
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

export default ExperienceForm;
