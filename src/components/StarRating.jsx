import { RATING_MAX } from '../lib/constants.js'

// value(1~5)만큼 별을 채워서 보여 준다. 화면 낭독기에는 "별점 4점"처럼 읽힌다.
function StarRating({ value, max = RATING_MAX }) {
  return (
    <span className="stars" aria-label={`별점 ${value}점`}>
      <span aria-hidden="true">
        {'★'.repeat(value)}
        <span className="stars-empty">{'★'.repeat(max - value)}</span>
      </span>
    </span>
  )
}

export default StarRating
