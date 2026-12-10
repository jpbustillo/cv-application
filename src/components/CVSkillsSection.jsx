import { getVisibleEntries } from "../utils/entries";

function CVSkillsSection({ entries }) {
  const visibleEntries = getVisibleEntries(entries);
  if (visibleEntries.length === 0) return null;

  return (
    <section className="cv-section">
      <h2>Skills & Interests</h2>
      {visibleEntries.map((entry) => (
        <p key={entry.id} className="cv-skill">
          <strong>{entry.label}:</strong> {entry.value}
        </p>
      ))}
    </section>
  );
}

export default CVSkillsSection;
