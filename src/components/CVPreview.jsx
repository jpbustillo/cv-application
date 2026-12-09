import CVEntry from "./CVEntry";
import { formatDateRange, splitLines } from "../utils/formatters";
import "../styles/preview.css";

function CVPreview({ generalInfo, education, experience }) {
  // Derived data: computed from props on every render, so no new state needed
  const visibleEducation = education.filter((entry) => !entry.hidden);
  const visibleExperience = experience.filter((entry) => !entry.hidden);

  // filter(Boolean) drops empty strings, so we never render "email |  | address"
  const contactDetails = [
    generalInfo.email,
    generalInfo.phone,
    generalInfo.address,
  ].filter(Boolean);

  return (
    <article className="cv">
      <header className="cv-header">
        {generalInfo.name && <h1>{generalInfo.name}</h1>}
        {contactDetails.length > 0 && (
          <p className="cv-contact">{contactDetails.join(" | ")}</p>
        )}
      </header>

      {visibleEducation.length > 0 && (
        <section className="cv-section">
          <h2>Education</h2>
          {visibleEducation.map((entry) => (
            <CVEntry
              key={entry.id}
              title={entry.school}
              location={entry.location}
              subtitle={entry.degree}
              dates={formatDateRange(entry.startDate, entry.endDate)}
            />
          ))}
        </section>
      )}

      {visibleExperience.length > 0 && (
        <section className="cv-section">
          <h2>Experience</h2>
          {visibleExperience.map((entry) => (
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
      )}
    </article>
  );
}

export default CVPreview;
