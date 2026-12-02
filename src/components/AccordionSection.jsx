function AccordionSection({ title, isOpen, onToggle, children }) {
  return (
    <section className="accordion">
      <h2>
        <button type="button" onClick={onToggle} aria-expanded={isOpen}>
          {title}
        </button>
      </h2>
      {isOpen && <div className="accordion-body">{children}</div>}
    </section>
  );
}

export default AccordionSection;
