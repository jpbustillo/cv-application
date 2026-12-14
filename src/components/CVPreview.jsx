import CVHeader from "./CVHeader";
import CVEducationSection from "./CVEducationSection";
import CVRoleSection from "./CVRoleSection";
import CVSkillsSection from "./CVSkillsSection";
import "../styles/preview.css";

function CVPreview({ generalInfo, education, experience, leadership, skills }) {
  

  return (
    <article className="cv">
      <CVHeader info={generalInfo} />

      <CVEducationSection entries={education} />
      <CVRoleSection title="Experience" entries={experience} />
      <CVRoleSection title="Leadership & Activities" entries={leadership} />
      <CVSkillsSection entries={skills} />
    </article>
  );
}

export default CVPreview;
