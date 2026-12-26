import { useState } from 'react'
import Button from './Button.jsx'
import Input from './Input.jsx'
import RatingInput from './RatingInput.jsx'
import Select from './Select.jsx'
import Textarea from './Textarea.jsx'
import { CATEGORIES, DISTRICTS } from '../lib/constants.js'
import { toRestaurantPayload, validateRestaurant } from '../lib/validateRestaurant.js'

const EMPTY_VALUES = {
  name: '',
  district: '',
  category: '',
  menu: '',
  rating: '',
  review: '',
}

// 등록과 수정에서 함께 쓰는 폼.
// - initialValues: 수정할 때 기존 값을 채워 넣는다 (등록은 빈 값)
// - onSubmit: 저장 방법은 페이지가 정한다. 실패하면 에러를 던지면 된다
// - cancelTo: 취소 버튼이 이동할 주소
function RestaurantForm({
  initialValues = EMPTY_VALUES,
  submitLabel,
  onSubmit,
  cancelTo,
}) {
  // 입력값, 필드별 에러, 제출 중 여부, 요청 실패 메시지는 이 폼 안에서만 쓰므로 폼이 가진다
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  // 모든 입력칸이 이 함수 하나를 쓴다. 입력칸의 name 속성으로 어떤 값을 바꿀지 구분한다
  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    // 사용자가 고치기 시작하면 그 칸의 에러는 지운다
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  async function handleSubmit(event) {
    // 기본 동작(페이지 새로고침 + 서버로 전송)을 막고 React가 직접 처리한다
    event.preventDefault()
    if (submitting) return

    const nextErrors = validateRestaurant(values)
    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      // 첫 번째로 틀린 칸으로 커서를 옮겨서 무엇을 고칠지 바로 알 수 있게 한다
      document.getElementById(`restaurant-${firstInvalid}`)?.focus()
      return
    }

    setSubmitting(true)
    setSubmitError(null)
    try {
      await onSubmit(toRestaurantPayload(values))
      // 성공하면 페이지가 다른 주소로 이동하면서 이 폼은 사라진다
    } catch (err) {
      console.error('[RestaurantForm]', err)
      // 실패해도 values는 그대로라서 입력한 내용이 남아 있다
      setSubmitError('저장하지 못했습니다. 잠시 후 다시 시도해 주세요.')
      setSubmitting(false)
    }
  }

  return (
    // noValidate: 브라우저 기본 말풍선 대신 직접 만든 에러 메시지를 보여 준다
    <form className="form" onSubmit={handleSubmit} noValidate>
      <Input
        id="restaurant-name"
        name="name"
        label="가게 이름"
        value={values.name}
        onChange={handleChange}
        error={errors.name}
        placeholder="예: 은행동 손칼국수"
      />

      <div className="form-row">
        <Select
          id="restaurant-district"
          name="district"
          label="지역"
          options={DISTRICTS}
          placeholder="선택하세요"
          value={values.district}
          onChange={handleChange}
          error={errors.district}
        />
        <Select
          id="restaurant-category"
          name="category"
          label="음식 종류"
          options={CATEGORIES}
          placeholder="선택하세요"
          value={values.category}
          onChange={handleChange}
          error={errors.category}
        />
      </div>

      <div className="form-row">
        <Input
          id="restaurant-menu"
          name="menu"
          label="대표 메뉴"
          value={values.menu}
          onChange={handleChange}
          error={errors.menu}
          placeholder="예: 바지락 칼국수"
        />
        <RatingInput
          id="restaurant-rating"
          name="rating"
          label="별점"
          value={values.rating}
          onChange={handleChange}
          error={errors.rating}
        />
      </div>

      <Textarea
        id="restaurant-review"
        name="review"
        label="후기"
        value={values.review}
        onChange={handleChange}
        error={errors.review}
        rows={5}
        placeholder="어떤 점이 좋았는지 적어 주세요. 줄바꿈도 그대로 저장됩니다. (300자 이하)"
      />

      {submitError && (
        <p className="form-error" role="alert">
          {submitError}
        </p>
      )}

      <div className="actions">
        <Button type="submit" disabled={submitting}>
          {submitting ? '저장 중...' : submitLabel}
        </Button>
        <Button variant="secondary" to={cancelTo}>
          취소
        </Button>
      </div>
    </form>
  )
}

export default RestaurantForm
