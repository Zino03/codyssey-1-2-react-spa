// Input과 같은 구조로, 여러 줄 입력이 필요한 한줄평 등에 쓴다.
function Textarea({ id, label, error, rows = 4, ...rest }) {
  const errorId = `${id}-error`

  return (
    <div className="field">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        className={error ? 'field-control invalid' : 'field-control'}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...rest}
      />
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

export default Textarea
