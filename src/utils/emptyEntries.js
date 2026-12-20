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
    bullets: [createEmptyBullet()],
    hidden: false,
  };
}

export function createEmptySkill() {
  return {
    id: crypto.randomUUID(),
    label: "",
    value: "",
    hidden: false,
  };
}

export function createEmptyBullet() {
  return { id: crypto.randomUUID(), text: "" };
}
