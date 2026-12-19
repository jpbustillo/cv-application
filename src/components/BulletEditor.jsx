import TrashIcon from "./TrashIcon";
import { createEmptyBullet } from "../utils/emptyEntries";
import { upsertEntry, removeEntry } from "../utils/entries";
import "../styles/forms.css";
import "../styles/buttons.css";

function BulletEditor({ label, tag, bullets, onChange }) {
  function handleTextChange(bullet, text) {
    onChange(upsertEntry(bullets, { ...bullet, text }));
  }

  return (
    <fieldset className="bullet-editor">
      <legend>
        {label}
        {tag && <span className="field-tag">{tag}</span>}
      </legend>

      <ul className="bullet-list">
        {bullets.map((bullet, index) => (
          <li key={bullet.id} className="bullet-row">
            <input
              text="text"
              aria-label={`Bullet ${index + 1}`}
              placeholder="Describe a task or achievement"
              value={bullet.text}
              onChange={(e) => handleTextChange(bullet, e.target.value)}
            />
            <button
              type="button"
              className="btn btn-danger"
              aria-label={`Remove bullet ${index + 1}`}
              onClick={() => onChange(removeEntry(bullets, bullet.id))}
            >
              <TrashIcon />
            </button>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="btn btn-secondary"
        onClick={() => onChange([...bullets, createEmptyBullet()])}
      >
        + Add another bullet
      </button>
    </fieldset>
  );
}

export default BulletEditor;
