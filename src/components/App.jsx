import { useState } from "react";
import "../styles/App.css";
import GeneralInfo from "./GeneralInfo";
import Education from "./Education";
import Experience from "./Experience";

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
    setEducation((prev) => {
      const exists = prev.some((item) => item.id === entry.id);
      return exists
        ? prev.map((item) => (item.id === entry.id ? entry : item))
        : [...prev, entry];
    });
  }

  function deleteEducation(id) {
    setEducation((prev) => prev.filter((item) => item.id !== id));
  }

  function toggleEducationHidden(id) {
    setEducation((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, hidden: !item.hidden } : item,
      ),
    );
  }

  function saveExperience(entry) {
    setExperience((prev) => {
      const exists = prev.some((item) => item.id === entry.id);
      return exists
        ? prev.map((item) => (item.id === entry.id ? entry : item))
        : [...prev, entry];
    });
  }

  function deleteExperience(id) {
    setExperience((prev) => prev.filter((item) => item.id !== id));
  }

  function toggleExperienceHidden(id) {
    setExperience((prev) => 
      prev.map((item) =>
        item.id === id ? { ...item, hidden: !item.hidden } : item
      )
    )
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