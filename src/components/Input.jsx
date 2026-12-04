export function Input({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  placeholder = '',
  type = 'text',
  error = '',
  required = false,
  hasIcon = false,
}) {
  const inputId = id || name
  const errorId = `${inputId}-error`

  return (
    <div className="field">
      {label && (
        <label className="field__label" htmlFor={inputId}>
          {label}
        </label>
      )}
      <div className="field__control">
        {hasIcon && (
          <span className="field__icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <path
                d="m20 20-3.5-3.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
        )}
        <input
          id={inputId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={[
            'field__input',
            hasIcon ? 'field__input--with-icon' : '',
            error ? 'field__input--error' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        />
      </div>
      {error && (
        <span id={errorId} className="field__error" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}
