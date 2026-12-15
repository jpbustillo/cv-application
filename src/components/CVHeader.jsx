import { formatLinkHref, formatLinkText } from "../utils/formatters";

function CVHeader({ info }) {
  const contactDetails = [info.email, info.phone, info.address].filter(Boolean);
  const link = info.link.trim();

  return (
    <header className="cv-header">
      {info.name && <h1>{info.name}</h1>}
      {(contactDetails.length > 0 || link) && (
        <p className="cv-contact">
          {contactDetails.join(" | ")}
          {contactDetails.length > 0 && link && " | "}
          {link && (
            <a href={formatLinkHref(link)} target="_blank" rel="noreferrer">
              {formatLinkText(link)}
            </a>
          )}
        </p>
      )}
    </header>
  );
}

export default CVHeader;
