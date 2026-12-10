import CVEducationSection from "./CVEducationSection";
import CVRoleSection from "./CVRoleSection";
import CVSkillsSection from "./CVSkillsSection";
import "../styles/preview.css";

function CVPreview({ generalInfo, education, experience, leadership, skills }) {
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

      <CVEducationSection entries={education} />
      <CVRoleSection title="Experience" entries={experience} />
      <CVRoleSection title="Leadership & Activities" entries={leadership} />
      <CVSkillsSection entries={skills} />
    </article>
  );
}

export default CVPreview;
