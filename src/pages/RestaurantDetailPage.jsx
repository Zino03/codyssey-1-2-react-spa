import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import Button from '../components/Button.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ErrorState from '../components/ErrorState.jsx'
import Loading from '../components/Loading.jsx'
import StarRating from '../components/StarRating.jsx'
import { useRestaurant } from '../hooks/useRestaurant.js'
import { useToast } from '../hooks/useToast.js'
import { deleteRestaurant } from '../lib/restaurantsApi.js'

function RestaurantDetailPage() {
  // /restaurants/:id 의 :id 자리에 들어온 값 (문자열)
  const { id } = useParams()
  const navigate = useNavigate()
  const showToast = useToast()
  const { restaurant, loading, error, refetch } = useRestaurant(id)

  // 삭제 확인 창 상태: 열림 여부, 삭제 요청 중 여부, 삭제 실패 메시지
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState(null)

  function openConfirm() {
    setDeleteError(null)
    setConfirmOpen(true)
  }

  async function handleDelete() {
    setDeleting(true)
    setDeleteError(null)
    try {
      await deleteRestaurant(id)
      showToast(`'${restaurant.name}'을(를) 삭제했습니다.`)
      // replace: 뒤로 가기를 눌러도 삭제된 상세 페이지로 돌아오지 않게 한다
      navigate('/restaurants', { replace: true })
    } catch (err) {
      console.error('[RestaurantDetailPage]', err)
      setDeleteError('삭제하지 못했습니다. 잠시 후 다시 시도해 주세요.')
      setDeleting(false)
    }
  }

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
        <Button variant="danger" onClick={openConfirm}>
          삭제
        </Button>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="맛집을 삭제할까요?"
        message={`'${name}'을(를) 삭제하면 되돌릴 수 없습니다.`}
        confirmLabel="삭제"
        busy={deleting}
        error={deleteError}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </article>
  )
}

export default RestaurantDetailPage
