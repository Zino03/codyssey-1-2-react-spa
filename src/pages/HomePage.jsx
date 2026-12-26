import RestaurantList from '../components/RestaurantList.jsx'
import Button from '../components/Button.jsx'
import { mockRestaurants } from '../lib/mockRestaurants.js'

const RECENT_COUNT = 3

function HomePage() {
  // TODO(Step 4): 가짜 데이터 대신 Supabase에서 최근 맛집을 가져온다
  const recent = [...mockRestaurants]
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, RECENT_COUNT)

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
      <RestaurantList restaurants={recent} />
    </section>
  )
}

export default HomePage
