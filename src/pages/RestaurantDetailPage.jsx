import { useParams } from 'react-router'
import Button from '../components/Button.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ErrorState from '../components/ErrorState.jsx'
import Loading from '../components/Loading.jsx'
import StarRating from '../components/StarRating.jsx'
import { useRestaurant } from '../hooks/useRestaurant.js'

function RestaurantDetailPage() {
  // /restaurants/:id 의 :id 자리에 들어온 값 (문자열)
  const { id } = useParams()
  const { restaurant, loading, error, refetch } = useRestaurant(id)

  if (loading) return <Loading message="맛집 정보를 불러오는 중..." />

  if (error) return <ErrorState message={error} onRetry={refetch} />

  if (!restaurant) {
    return (
      <EmptyState message="해당 맛집을 찾을 수 없습니다.">
        <Button variant="secondary" to="/restaurants">
          목록으로
        </Button>
      </EmptyState>
    )
  }

  const { name, district, category, menu, rating, review } = restaurant

  return (
    <article className="detail">
      <div className="card-tags">
        <span className="tag">{district}</span>
        <span className="tag">{category}</span>
      </div>
      <h1>{name}</h1>
      <StarRating value={rating} />

      <dl className="detail-info">
        <dt>대표 메뉴</dt>
        <dd>{menu}</dd>
        <dt>후기</dt>
        <dd className="multiline">{review}</dd>
      </dl>

      <div className="actions">
        <Button variant="secondary" to="/restaurants">
          목록으로
        </Button>
        <Button variant="secondary" to={`/restaurants/${id}/edit`}>
          수정
        </Button>
        {/* TODO(Step 6): 삭제 확인 후 삭제 */}
        <Button variant="danger" disabled>
          삭제
        </Button>
      </div>
    </article>
  )
}

export default RestaurantDetailPage
