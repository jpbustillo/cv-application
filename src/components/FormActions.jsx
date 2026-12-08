import TrashIcon from "./TrashIcon";
import "../styles/buttons.css";

function FormActions({ isNew, onDelete, onCancel }) {
  return (
    <div className="form-actions">
      {!isNew && (
        <button type="button" className="btn btn-danger" onClick={onDelete}>
          <TrashIcon />
          Delete
        </button>
      )}
      <button type="button" className="btn btn-secondary" onClick={onCancel}>
        Cancel
      </button>
      <button type="submit" className="btn btn-primary">
        Save
      </button>
    </div>
  );
}

export default FormActions;
