/**
 * Accessible FormField primitive supporting input, select, and textarea with inline errors.
 */
export default function FormField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  options,
  placeholder,
  rows = 3,
  prefix,
  required = false,
}) {
  const errId = error ? `${id}-err` : undefined;

  return (
    <div className="form-field">
      {label && (
        <label htmlFor={id}>
          {label}
          {required && <span className="form-req" aria-hidden="true"> *</span>}
        </label>
      )}

      {type === 'select' ? (
        <select
          id={id}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={errId}
        >
          {options.map((opt) => (
            <option key={opt.value ?? opt} value={opt.value ?? opt}>
              {opt.label ?? opt}
            </option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          id={id}
          rows={rows}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={errId}
        />
      ) : prefix ? (
        <div className="form-prefix-wrap">
          <span className="form-prefix">{prefix}</span>
          <input
            id={id}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            aria-invalid={Boolean(error)}
            aria-describedby={errId}
          />
        </div>
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={errId}
        />
      )}

      {error && (
        <span id={errId} className="form-err" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
