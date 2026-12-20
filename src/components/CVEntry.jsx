function CVEntry({ title, location, subtitle, dates, bullets = [] }) {
  return (
    <div className="cv-entry">
      <div className="cv-entry-row">
        <h3 className="cv-entry-title">{title}</h3>
        {location && <span className="cv-entry-side">{location}</span>}
      </div>

      {(subtitle || dates) && (
        <div className="cv-entry-row">
          <span>{subtitle}</span>
          {dates && (
            <span className="cv-entry-side cv-entry-dates">{dates}</span>
          )}
        </div>
      )}

      {bullets.length > 0 && (
        <ul className="cv-bullets">
          {bullets.map((bullet) => (
            <li key={bullet.id}>{bullet.text}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CVEntry;
