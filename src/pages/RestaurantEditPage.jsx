import { useNavigate, useParams } from 'react-router'
import Button from '../components/Button.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ErrorState from '../components/ErrorState.jsx'
import Loading from '../components/Loading.jsx'
import RestaurantForm from '../components/RestaurantForm.jsx'
import { useRestaurant } from '../hooks/useRestaurant.js'
import { useToast } from '../hooks/useToast.js'
import { updateRestaurant } from '../lib/restaurantsApi.js'

function RestaurantEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const showToast = useToast()
  // 수정 폼에 채울 기존 값은 상세 페이지와 같은 훅으로 가져온다
  const { restaurant, loading, error, refetch } = useRestaurant(id)

  async function handleUpdate(payload) {
    const updated = await updateRestaurant(id, payload)
    showToast(`'${updated.name}'을(를) 수정했습니다.`)
    navigate(`/restaurants/${id}`)
  }

  if (loading) return <Loading message="맛집 정보를 불러오는 중..." />

  if (error) return <ErrorState message={error} onRetry={refetch} />

  if (!restaurant) {
    return (
      <EmptyState message="수정할 맛집을 찾을 수 없습니다.">
        <Button variant="secondary" to="/restaurants">
          목록으로
        </Button>
      </EmptyState>
    )
  }

  // 폼 입력값은 문자열로 다루므로 숫자인 별점만 문자열로 바꿔서 넘긴다
  const initialValues = {
    name: restaurant.name,
    district: restaurant.district,
    category: restaurant.category,
    menu: restaurant.menu,
    rating: String(restaurant.rating),
    review: restaurant.review,
  }

  return (
    <section>
      <h1>맛집 수정</h1>
      <RestaurantForm
        initialValues={initialValues}
        submitLabel="수정 완료"
        onSubmit={handleUpdate}
        cancelTo={`/restaurants/${id}`}
      />
    </section>
  )
}

export default RestaurantEditPage
