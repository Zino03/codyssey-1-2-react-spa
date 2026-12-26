// options 배열로 선택지를 만든다.
// placeholder가 있으면 값이 빈 문자열('')인 첫 선택지로 넣는다 (폼: "선택하세요", 필터: "전체").
function Select({ id, label, options, placeholder, error, ...rest }) {
  const errorId = `${id}-error`

  return (
    <div className="field">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <select
        id={id}
        className={error ? 'field-control invalid' : 'field-control'}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

export default Select
