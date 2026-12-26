import { Link } from 'react-router'
import StarRating from './StarRating.jsx'

// 맛집 하나를 요약해서 보여 주는 카드. 누르면 상세 페이지로 이동한다.
function RestaurantCard({ restaurant }) {
  const { id, name, district, category, menu, rating, review } = restaurant

  return (
    <Link to={`/restaurants/${id}`} className="card">
      <div className="card-tags">
        <span className="tag">{district}</span>
        <span className="tag">{category}</span>
      </div>
      <h2 className="card-title">{name}</h2>
      <p className="card-menu">대표 메뉴: {menu}</p>
      <StarRating value={rating} />
      <p className="card-review">{review}</p>
    </Link>
  )
}

export default RestaurantCard
