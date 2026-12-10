import CVEntry from "./CVEntry";
import { getVisibleEntries } from "../utils/entries";
import { formatDateRange } from "../utils/formatters";

function CVEducationSection({ entries }) {
  const visibleEntries = getVisibleEntries(entries);
  if (visibleEntries.length === 0) return null;

  return (
    <section className="cv-section">
      <h2>Education</h2>
      {visibleEntries.map((entry) => (
        <CVEntry
          key={entry.id}
          title={entry.school}
          location={entry.location}
          subtitle={entry.degree}
          dates={formatDateRange(entry.startDate, entry.endDate)}
        />
      ))}
    </section>
  );
}

export default CVEducationSection;
