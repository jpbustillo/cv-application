import { useState } from "react";
import "../styles/App.css";
import GeneralInfo from "./GeneralInfo";
import Education from "./Education";
import Experience from "./Experience";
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
      <Education
        entries={education}
        onSave={saveEducation}
        onDelete={deleteEducation}
        onToggleHidden={toggleEducationHidden}
      />
      <Experience
        entries={experience}
        onSave={saveExperience}
        onDelete={deleteExperience}
        onToggleHidden={toggleExperienceHidden}
      />
    </main>
  );
}

export default App;
