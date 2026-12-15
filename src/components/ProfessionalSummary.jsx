import FormField from "./FormField";
import "../styles/card.css";

function ProfessionalSummary({ summary, onChange }) {
  return (
    <section className="card">
      <h2 className="card-title">Professional Summary</h2>
      <div className="form-stack">
        <FormField
          label="Summary"
          tag="optional"
          name="summary"
          multiline
          placeholder="2-4 sentences about your skills and goals"
          value={summary}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </section>
  );
}

export default ProfessionalSummary;
