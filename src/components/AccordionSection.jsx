import ChevronIcon from "./ChevronIcon";
import "../styles/card.css";
import "../styles/accordion.css";

function AccordionSection({ title, icon, isOpen, onToggle, children }) {
  return (
    <section className="card accordion">
      <h2>
        <button
          type="button"
          className="accordion-toggle"
          onClick={onToggle}
          aria-expanded={isOpen}
        >
          <span className="accordion-title">
            {icon}
            {title}
          </span>
          <ChevronIcon />
        </button>
      </h2>
      {isOpen && <div className="accordion-body">{children}</div>}
    </section>
  );
}

export default AccordionSection;
