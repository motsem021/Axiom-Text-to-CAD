export default function Field({ id, label, error, children, ...inputProps }) {
  const errId = `${id}-error`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="field-box">
        <input
          id={id}
          name={id}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? errId : undefined}
          {...inputProps}
        />
        {children}
      </div>
      {error && (
        <p className="field-error" id={errId}>
          {error}
        </p>
      )}
    </div>
  );
}
