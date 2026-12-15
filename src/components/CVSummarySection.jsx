function CVSummarySection({ summary }) {
  const text = summary.trim();
  if (!text) return null;

  return (
    <section className="cv-section">
      <h2>Professional Summary</h2>
      <p className="cv-summary">{text}</p>
    </section>
  );
}

export default CVSummarySection;
