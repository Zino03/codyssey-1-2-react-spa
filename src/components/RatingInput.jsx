import { RATING_MAX } from '../lib/constants.js'

// 별을 눌러서 1~max 중 하나를 고르는 입력.
// 실제로는 라디오 버튼 묶음이라 키보드(Tab → 방향키)로도 선택할 수 있고,
// onChange에는 일반 입력칸과 같은 이벤트(name, value)가 전달된다.
function RatingInput({ id, name, label, value, onChange, error, max = RATING_MAX }) {
  const errorId = `${id}-error`
  const selected = Number(value) || 0
  const scores = Array.from({ length: max }, (_, i) => i + 1)

  return (
    <fieldset
      className="field rating-field"
      aria-invalid={Boolean(error)}
      aria-describedby={error ? errorId : undefined}
    >
      <legend className="field-label">{label}</legend>
      <div className="rating-options">
        {scores.map((score) => (
          <label
            key={score}
            className={score <= selected ? 'rating-star filled' : 'rating-star'}
          >
            <input
              // 첫 번째 별에 id를 줘서, 검증 실패 시 이 칸으로 포커스를 옮길 수 있게 한다
              id={score === 1 ? id : undefined}
              type="radio"
              className="sr-only"
              name={name}
              value={String(score)}
              checked={selected === score}
              onChange={onChange}
            />
            <span aria-hidden="true">★</span>
            <span className="sr-only">{score}점</span>
          </label>
        ))}
        <span className="rating-text">
          {selected ? `${selected}점` : '별을 눌러 선택하세요'}
        </span>
      </div>
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </fieldset>
  )
}

export default RatingInput
