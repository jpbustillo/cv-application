import { useState } from "react";
import "../styles/layout.css";
import useEntries from "../hooks/useEntries";
import GeneralInfo from "./GeneralInfo";
import EntrySection from "./EntrySection";
import EducationForm from "./EducationForm";
import ExperienceForm from "./ExperienceForm";
import CVPreview from "./CVPreview";
import GraduationCapIcon from "./GraduationCapIcon";
import BriefcaseIcon from "./BriefcaseIcon";
import {
  createEmptyEducation,
  createEmptyExperience,
} from "../utils/emptyEntries";

function App() {
  const [generalInfo, setGeneralInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const education = useEntries();
  const experience = useEntries();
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
      </div>
      <section className="preview-panel" aria-label="CV preview">
        <CVPreview
          generalInfo={generalInfo}
          education={education.entries}
          experience={experience.entries}
        />
      </section>
    </main>
  );
}

export default App;
