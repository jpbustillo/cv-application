import { useState } from "react";
import "../styles/layout.css";
import useEntries from "../hooks/useEntries";
import GeneralInfo from "./GeneralInfo";
import EntrySection from "./EntrySection";
import EducationForm from "./EducationForm";
import ExperienceForm from "./ExperienceForm";
import LeadershipForm from "./LeadershipForm";
import SkillForm from "./SkillForm";
import CVPreview from "./CVPreview";
import GraduationCapIcon from "./GraduationCapIcon";
import BriefcaseIcon from "./BriefcaseIcon";
import UsersIcon from "./UsersIcon";
import StarsIcon from "./StarsIcon";
import {
  createEmptyEducation,
  createEmptyExperience,
  createEmptySkill,
} from "../utils/emptyEntries";
import ProfessionalSummary from "./ProfessionalSummary";

function App() {
  const [generalInfo, setGeneralInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    link: "",
  });
  const [summary, setSummary] = useState("");
  const education = useEntries();
  const experience = useEntries();
  const leadership = useEntries();
  const skills = useEntries();
  const [openSection, setOpenSection] = useState("education");

  function updateGeneralInfo(field, value) {
    setGeneralInfo((prev) => ({ ...prev, [field]: value }));
  }

  function toggleSection(name) {
    setOpenSection((prev) => (prev === name ? null : name));
  }

  return (
    <main className="app">
      <div className="editor-panel">
        <h1>CV Builder</h1>

        <GeneralInfo info={generalInfo} onChange={updateGeneralInfo} />
        <ProfessionalSummary summary={summary} onChange={setSummary} />
        <EntrySection
          title="Education"
          icon={<GraduationCapIcon />}
          entries={education.entries}
          getLabel={(entry) => entry.school}
          createEmptyEntry={createEmptyEducation}
          FormComponent={EducationForm}
          onSave={education.save}
          onDelete={education.remove}
          onToggleHidden={education.toggleHidden}
          isOpen={openSection === "education"}
          onToggle={() => toggleSection("education")}
        />
        <EntrySection
          title="Experience"
          icon={<BriefcaseIcon />}
          entries={experience.entries}
          getLabel={(entry) => entry.company}
          createEmptyEntry={createEmptyExperience}
          FormComponent={ExperienceForm}
          onSave={experience.save}
          onDelete={experience.remove}
          onToggleHidden={experience.toggleHidden}
          isOpen={openSection === "experience"}
          onToggle={() => toggleSection("experience")}
        />
        <EntrySection
          title="Leadership & Activities"
          tag="optional"
          addLabel="Activity"
          icon={<UsersIcon />}
          entries={leadership.entries}
          getLabel={(entry) => entry.company}
          createEmptyEntry={createEmptyExperience}
          FormComponent={LeadershipForm}
          onSave={leadership.save}
          onDelete={leadership.remove}
          onToggleHidden={leadership.toggleHidden}
          isOpen={openSection === "leadership"}
          onToggle={() => toggleSection("leadership")}
        />
        <EntrySection
          title="Skills & Interests"
          tag="recommended"
          addLabel="Skill category"
          icon={<StarsIcon />}
          entries={skills.entries}
          getLabel={(entry) => entry.label}
          createEmptyEntry={createEmptySkill}
          FormComponent={SkillForm}
          onSave={skills.save}
          onDelete={skills.remove}
          onToggleHidden={skills.toggleHidden}
          isOpen={openSection === "skills"}
          onToggle={() => toggleSection("skills")}
        />
      </div>
      <section className="preview-panel" aria-label="CV preview">
        <CVPreview
          generalInfo={generalInfo}
          summary={summary}
          education={education.entries}
          experience={experience.entries}
          leadership={leadership.entries}
          skills={skills.entries}
        />
      </section>
    </main>
  );
}

export default App;
