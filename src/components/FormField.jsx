import { useId } from "react";
import "../styles/forms.css";

function FormField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  multiline = false,
  tag,
}) {
  const id = useId();

  return (
    <div className="form-field">
      <label htmlFor={id}>
        {label}
        {tag && <span className="field-tag">{tag}</span>}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows="4"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
        />
      )}
    </div>
  );
}

export default FormField;
