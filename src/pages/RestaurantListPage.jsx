import RestaurantList from '../components/RestaurantList.jsx'
import Button from '../components/Button.jsx'
import { mockRestaurants } from '../lib/mockRestaurants.js'

function RestaurantListPage() {
  // TODO(Step 4): useRestaurants()로 교체, Step 6: 지역/음식 종류 필터
  const restaurants = mockRestaurants

  return (
    <section>
      <div className="section-header">
        <h1>맛집 목록</h1>
        <Button to="/restaurants/new">맛집 등록</Button>
      </div>
      <RestaurantList
        restaurants={restaurants}
        emptyAction={<Button to="/restaurants/new">첫 맛집 등록하기</Button>}
      />
    </section>
  )
}

export default RestaurantListPage
