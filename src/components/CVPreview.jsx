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
          <ul>
            {visibleEducation.map((entry) => (
              <li key={entry.id}>
                <h3>{entry.school}</h3>
                <p>{entry.degree}</p>
                <p>
                  {[entry.startDate, entry.endDate].filter(Boolean).join(" - ")}
                  {entry.location && ` | ${entry.location}`}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {visibleExperience.length > 0 && (
        <section className="cv-section">
          <h2>Experience</h2>
          <ul>
            {visibleExperience.map((entry) => (
              <li key={entry.id}>
                <h3>{entry.position}</h3>
                <p>{entry.company}</p>
                <p>
                  {[entry.startDate, entry.endDate].filter(Boolean).join(" - ")}
                  {entry.location && ` | ${entry.location}`}
                </p>
                {entry.description && (
                  <p className="cv-description">{entry.description}</p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

export default CVPreview;
