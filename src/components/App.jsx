import { useState } from "react";
import "../styles/App.css";
import GeneralInfo from "./GeneralInfo";
import EntrySection from "./EntrySection";
import EducationForm from "./EducationForm";
import ExperienceForm from "./ExperienceForm";
import {
  createEmptyEducation,
  createEmptyExperience,
} from "../utils/emptyEntries";
import { upsertEntry, removeEntry, toggleEntryHidden } from "../utils/entries";

function App() {
  const [generalInfo, setGeneralInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [education, setEducation] = useState([]);
  const [experience, setExperience] = useState([]);
  const [openSection, setOpenSection] = useState(null);

  function toggleSection(name) {
    setOpenSection((prev) => (prev === name ? null : name));
  }

  function updateGeneralInfo(field, value) {
    setGeneralInfo((prev) => ({ ...prev, [field]: value }));
  }

  function saveEducation(entry) {
    setEducation((prev) => upsertEntry(prev, entry));
  }

  function deleteEducation(id) {
    setEducation((prev) => removeEntry(prev, id));
  }

  function toggleEducationHidden(id) {
    setEducation((prev) => toggleEntryHidden(prev, id));
  }

  function saveExperience(entry) {
    setExperience((prev) => upsertEntry(prev, entry));
  }

  function deleteExperience(id) {
    setExperience((prev) => removeEntry(prev, id));
  }

  function toggleExperienceHidden(id) {
    setExperience((prev) => toggleEntryHidden(prev, id));
  }

  return (
    <main>
      <h1>CV Builder</h1>
      <GeneralInfo info={generalInfo} onChange={updateGeneralInfo} />
      <EntrySection
        title="Education"
        entries={education}
        getLabel={(entry) => entry.school}
        createEmptyEntry={createEmptyEducation}
        FormComponent={EducationForm}
        onSave={saveEducation}
        onDelete={deleteEducation}
        onToggleHidden={toggleEducationHidden}
        isOpen={openSection === "education"}
        onToggle={() => toggleSection("education")}
      />
      <EntrySection
        title="Experience"
        entries={experience}
        getLabel={(entry) => entry.company}
        createEmptyEntry={createEmptyExperience}
        FormComponent={ExperienceForm}
        onSave={saveExperience}
        onDelete={deleteExperience}
        onToggleHidden={toggleExperienceHidden}
        isOpen={openSection === "experience"}
        onToggle={() => toggleSection("experience")}
      />
    </main>
  );
}

export default App;
