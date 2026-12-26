import RestaurantList from '../components/RestaurantList.jsx'
import Button from '../components/Button.jsx'
import Loading from '../components/Loading.jsx'
import ErrorState from '../components/ErrorState.jsx'
import { useRestaurants } from '../hooks/useRestaurants.js'

function RestaurantListPage() {
  // TODO(Step 6): 지역/음식 종류 필터
  const { restaurants, loading, error, refetch } = useRestaurants()

  return (
    <section>
      <div className="section-header">
        <h1>맛집 목록</h1>
        <Button to="/restaurants/new">맛집 등록</Button>
      </div>

      {/* 상태에 따라 넷 중 하나만 그린다: 로딩 → 에러 → (빈 목록 | 목록) */}
      {loading ? (
        <Loading message="맛집 목록을 불러오는 중..." />
      ) : error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : (
        <RestaurantList
          restaurants={restaurants}
          emptyAction={<Button to="/restaurants/new">첫 맛집 등록하기</Button>}
        />
      )}
    </section>
  )
}

export default RestaurantListPage
