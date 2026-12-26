// label과 error를 props로 받아 입력칸 + 라벨 + 에러 메시지를 한 묶음으로 그린다.
// 나머지 props(value, onChange, placeholder, type 등)는 그대로 <input>에 전달한다.
function Input({ id, label, error, ...rest }) {
  const errorId = `${id}-error`

  return (
    <div className="field">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <input
        id={id}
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

export default Input
