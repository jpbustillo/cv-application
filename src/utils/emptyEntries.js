export function createEmptyEducation() {
  return {
    id: crypto.randomUUID(),
    school: "",
    degree: "",
    startDate: "",
    endDate: "",
    location: "",
    hidden: false,
  };
}

export function createEmptyExperience() {
  return {
    id: crypto.randomUUID(),
    company: "",
    position: "",
    startDate: "",
    endDate: "",
    location: "",
    description: "",
    hidden: false,
  };
}
