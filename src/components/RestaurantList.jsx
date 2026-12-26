import RestaurantCard from './RestaurantCard.jsx'
import EmptyState from './EmptyState.jsx'

// 맛집 배열을 카드 목록으로 그린다. 배열이 비어 있으면 EmptyState를 대신 보여 준다.
// emptyAction에는 빈 상태에서 보여 줄 버튼 등을 넣는다.
function RestaurantList({
  restaurants,
  emptyMessage = '등록된 맛집이 없습니다.',
  emptyAction,
}) {
  if (restaurants.length === 0) {
    return <EmptyState message={emptyMessage}>{emptyAction}</EmptyState>
  }

  return (
    <ul className="card-list">
      {restaurants.map((restaurant) => (
        <li key={restaurant.id}>
          <RestaurantCard restaurant={restaurant} />
        </li>
      ))}
    </ul>
  )
}

export default RestaurantList
