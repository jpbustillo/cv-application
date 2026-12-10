import ExperienceForm from "./ExperienceForm";

const LEADERSHIP_LABELS = {
  company: "Organization",
  position: "Role",
};

function LeadershipForm(props) {
  return <ExperienceForm {...props} labels={LEADERSHIP_LABELS} />;
}

export default LeadershipForm;
