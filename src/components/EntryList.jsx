import EyeIcon from "./EyeIcon";
import "../styles/entry-list.css";

function EntryList({ entries, getLabel, onEdit, onToggleHidden }) {
  return (
    <ul className="entry-list">
      {entries.map((entry) => (
        <li
          key={entry.id}
          className={entry.hidden ? "entry entry-hidden" : "entry"}
        >
          <button
            type="button"
            className="entry-name"
            onClick={() => onEdit(entry)}
          >
            {getLabel(entry)}
          </button>
          <button
            type="button"
            className="entry-eye"
            onClick={() => onToggleHidden(entry.id)}
            aria-label={entry.hidden ? "Show entry" : "Hide entry"}
          >
            <EyeIcon isOff={entry.hidden} />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default EntryList;
