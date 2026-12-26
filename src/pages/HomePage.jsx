import RestaurantList from '../components/RestaurantList.jsx'
import Button from '../components/Button.jsx'
import Loading from '../components/Loading.jsx'
import ErrorState from '../components/ErrorState.jsx'
import { useRestaurants } from '../hooks/useRestaurants.js'

const RECENT_COUNT = 3

function HomePage() {
  // 목록은 최신순으로 오므로 앞에서 3개만 자르면 "최근 등록된 맛집"이 된다
  const { restaurants, loading, error, refetch } = useRestaurants()
  const recent = restaurants.slice(0, RECENT_COUNT)

  return (
    <section>
      <h1>대전 맛집 리스트</h1>
      <p className="lead">
        대전 곳곳의 맛집을 지역과 음식 종류별로 기록하고 찾아보는 서비스입니다.
      </p>

      <div className="section-header">
        <h2>최근 등록된 맛집</h2>
        <Button variant="secondary" to="/restaurants">
          전체 보기
        </Button>
      </div>

      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : (
        <RestaurantList
          restaurants={recent}
          emptyMessage="아직 등록된 맛집이 없습니다."
          emptyAction={<Button to="/restaurants/new">첫 맛집 등록하기</Button>}
        />
      )}
    </section>
  )
}

export default HomePage
