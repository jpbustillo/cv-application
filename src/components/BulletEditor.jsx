import { useRef } from "react";
import TrashIcon from "./TrashIcon";
import ArrowUpIcon from "./icons/ArrowUpIcon";
import { createEmptyBullet } from "../utils/emptyEntries";
import {
  upsertEntry,
  removeEntry,
  insertEntryAfter,
  moveItem,
} from "../utils/entries";
import "../styles/forms.css";
import "../styles/buttons.css";

function BulletEditor({ label, tag, bullets, onChange }) {
  function handleTextChange(bullet, text) {
    onChange(upsertEntry(bullets, { ...bullet, text }));
  }

  const focusId = useRef(null);

  function addBullet(afterId) {
    const bullet = createEmptyBullet();
    focusId.current = bullet.id;
    onChange(insertEntryAfter(bullets, afterId, bullet));
  }

  function handleMove(index, direction) {
    onChange(moveItem(bullets, index, direction));
  }

  function handleKeyDown(e, bullet) {
    if (e.key !== "Enter") return;
    e.preventDefault();
    addBullet(bullet.id);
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
              ref={(element) => {
                if (element && bullet.id === focusId.current) {
                  element.focus();
                  focusId.current = null;
                }
              }}
              text="text"
              aria-label={`Bullet ${index + 1}`}
              placeholder="Describe a task or achievement"
              value={bullet.text}
              onChange={(e) => handleTextChange(bullet, e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, bullet)}
            />
            <button
              type="button"
              className="btn btn-danger"
              aria-label={`Remove bullet ${index + 1}`}
              onClick={() => onChange(removeEntry(bullets, bullet.id))}
            >
              <TrashIcon />
            </button>
            <div className="bullet-move">
              <button
                type="button"
                className="btn-move"
                onClick={() => handleMove(index, -1)}
                disabled={index === 0}
                aria-label={`Move bullet ${index + 1} up`}
              >
                <ArrowUpIcon />
              </button>
              <button
                type="button"
                className="btn-move btn-move-down"
                onClick={() => handleMove(index, 1)}
                disabled={index === bullets.length - 1}
                aria-label={`Move bullet ${index + 1} down`}
              >
                <ArrowUpIcon />
              </button>
            </div>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="btn btn-secondary"
        onClick={() => addBullet(bullets.at(-1)?.id)}
      >
        + Add another bullet
      </button>
    </fieldset>
  );
}

export default BulletEditor;
