import { useParams } from 'react-router'

function RestaurantEditPage() {
  const { id } = useParams()

  return (
    <section>
      <h1>맛집 수정</h1>
      <p>맛집 번호: {id}</p>
      {/* TODO(Step 5): RestaurantForm에 기존 값을 채워서 수정 */}
    </section>
  )
}

export default RestaurantEditPage
