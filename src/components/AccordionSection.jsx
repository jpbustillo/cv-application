import "../styles/card.css";
import "../styles/accordion.css";

function AccordionSection({ title, isOpen, onToggle, children }) {
  return (
    <section className="card accordion">
      <h2>
        <button className="accordion-toggle" type="button" onClick={onToggle} aria-expanded={isOpen}>
          {title}
        </button>
      </h2>
      {isOpen && <div className="accordion-body">{children}</div>}
    </section>
  );
}

export default AccordionSection;
