import { CATEGORIES, DISTRICTS, RATING_MAX, RATING_MIN } from './constants.js'

// 폼 값(전부 문자열)을 받아 { 필드명: 에러 메시지 } 객체를 돌려준다.
// 빈 객체면 통과다. 같은 규칙을 DB의 check 제약(supabase/schema.sql)에도 걸어 두었다.
export function validateRestaurant(values) {
  const errors = {}
  const name = values.name.trim()
  const menu = values.menu.trim()
  const review = values.review.trim()

  if (!name) errors.name = '가게 이름을 입력하세요.'
  else if (name.length > 50) errors.name = '가게 이름은 50자 이하로 입력하세요.'

  if (!DISTRICTS.includes(values.district)) errors.district = '지역을 선택하세요.'

  if (!CATEGORIES.includes(values.category))
    errors.category = '음식 종류를 선택하세요.'

  if (!menu) errors.menu = '대표 메뉴를 입력하세요.'
  else if (menu.length > 50) errors.menu = '대표 메뉴는 50자 이하로 입력하세요.'

  const rating = Number(values.rating)
  if (values.rating === '') errors.rating = '별점을 선택하세요.'
  else if (!Number.isInteger(rating) || rating < RATING_MIN || rating > RATING_MAX)
    errors.rating = `별점은 ${RATING_MIN}~${RATING_MAX} 사이의 정수로 입력하세요.`

  if (!review) errors.review = '후기를 입력하세요.'
  else if (review.length > 300) errors.review = '후기는 300자 이하로 입력하세요.'

  return errors
}

// 검증을 통과한 폼 값을 DB에 보낼 모양으로 바꾼다 (앞뒤 공백 제거, 별점은 숫자로)
export function toRestaurantPayload(values) {
  return {
    name: values.name.trim(),
    district: values.district,
    category: values.category,
    menu: values.menu.trim(),
    rating: Number(values.rating),
    review: values.review.trim(),
  }
}
