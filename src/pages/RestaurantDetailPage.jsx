import { Link, useParams } from 'react-router'

function RestaurantDetailPage() {
  // /restaurants/:id 의 :id 자리에 들어온 값을 읽는다 (항상 문자열)
  const { id } = useParams()

  return (
    <section>
      <h1>맛집 상세</h1>
      <p>맛집 번호: {id}</p>
      {/* TODO(Step 4): useRestaurant(id)로 조회, Step 6: 삭제 */}
      <p>
        <Link to={`/restaurants/${id}/edit`}>수정하기</Link>
      </p>
    </section>
  )
}

export default RestaurantDetailPage
