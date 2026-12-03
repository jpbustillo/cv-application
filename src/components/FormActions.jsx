function FormActions({ isNew, onDelete, onCancel }) {
  return (
    <div className="form-actions">
      {!isNew && (
        <button type="button" onClick={onDelete}>
          Delete
        </button>
      )}
      <button type="button" onClick={onCancel}>
        Cancel
      </button>
      <button type="submit">Save</button>
    </div>
  );
}

export default FormActions;
