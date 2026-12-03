import { useId } from "react";

function FormField({
  label,
  name,
  value,
  onChange,
  placeholder,
  required = false,
  multiline = false,
}) {
  const id = useId();

  return (
    <>
      <label htmlFor={id}>{label}</label>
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
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
        />
      )}
    </>
  );
}

export default FormField;
