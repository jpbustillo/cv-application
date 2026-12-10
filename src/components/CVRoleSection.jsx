import CVEntry from "./CVEntry";
import { getVisibleEntries } from "../utils/entries";
import { formatDateRange, splitLines } from "../utils/formatters";

function CVRoleSection({ title, entries }) {
  const visibleEntries = getVisibleEntries(entries);
  if (visibleEntries.length === 0) return null;

  return (
    <section className="cv-section">
      <h2>{title}</h2>
      {visibleEntries.map((entry) => (
        <CVEntry
          key={entry.id}
          title={entry.company}
          location={entry.location}
          subtitle={<strong>{entry.position}</strong>}
          dates={formatDateRange(entry.startDate, entry.endDate)}
          bullets={splitLines(entry.description)}
        />
      ))}
    </section>
  );
}

export default CVRoleSection;
