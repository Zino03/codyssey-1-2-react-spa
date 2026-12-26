import { useSearchParams } from 'react-router'
import RestaurantList from '../components/RestaurantList.jsx'
import Button from '../components/Button.jsx'
import Loading from '../components/Loading.jsx'
import ErrorState from '../components/ErrorState.jsx'
import Select from '../components/Select.jsx'
import { useRestaurants } from '../hooks/useRestaurants.js'
import { CATEGORIES, DISTRICTS } from '../lib/constants.js'

function RestaurantListPage() {
  const { restaurants, loading, error, refetch } = useRestaurants()

  // 필터 값은 useState 대신 주소의 쿼리 문자열(?district=중구&category=한식)에 둔다.
  // 새로고침하거나 링크를 공유해도, 상세에 갔다가 뒤로 와도 필터가 유지된다.
  const [searchParams, setSearchParams] = useSearchParams()
  // 주소를 직접 고쳐서 목록에 없는 값이 들어오면 "전체"로 취급한다
  const district = DISTRICTS.includes(searchParams.get('district'))
    ? searchParams.get('district')
    : ''
  const category = CATEGORIES.includes(searchParams.get('category'))
    ? searchParams.get('category')
    : ''
  const isFiltered = Boolean(district || category)

  function handleFilterChange(event) {
    const { name, value } = event.target
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value) next.set(name, value)
        else next.delete(name)
        return next
      },
      // 필터를 바꿀 때마다 방문 기록이 쌓이지 않게 현재 기록을 교체한다
      { replace: true },
    )
  }

  function resetFilters() {
    setSearchParams({}, { replace: true })
  }

  // 필터 결과는 따로 state로 저장하지 않고, 렌더링할 때마다 목록 + 필터 값으로 계산한다
  const filtered = restaurants.filter(
    (item) =>
      (!district || item.district === district) &&
      (!category || item.category === category),
  )

  return (
    <section>
      <div className="section-header">
        <h1>맛집 목록</h1>
        <Button to="/restaurants/new">맛집 등록</Button>
      </div>

      <div className="filter-bar">
        <Select
          id="filter-district"
          name="district"
          label="지역"
          options={DISTRICTS}
          placeholder="전체"
          value={district}
          onChange={handleFilterChange}
        />
        <Select
          id="filter-category"
          name="category"
          label="음식 종류"
          options={CATEGORIES}
          placeholder="전체"
          value={category}
          onChange={handleFilterChange}
        />
        {isFiltered && (
          <Button variant="secondary" onClick={resetFilters}>
            필터 초기화
          </Button>
        )}
      </div>

      {/* 상태에 따라 넷 중 하나만 그린다: 로딩 → 에러 → (빈 목록 | 목록) */}
      {loading ? (
        <Loading message="맛집 목록을 불러오는 중..." />
      ) : error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : (
        <>
          {restaurants.length > 0 && (
            <p className="result-count">
              {isFiltered
                ? `${restaurants.length}곳 중 ${filtered.length}곳`
                : `총 ${restaurants.length}곳`}
            </p>
          )}
          <RestaurantList
            restaurants={filtered}
            // 데이터가 아예 없는 것과 필터 결과가 없는 것은 안내와 해결 방법이 다르다
            emptyMessage={
              isFiltered
                ? '조건에 맞는 맛집이 없습니다.'
                : '등록된 맛집이 없습니다.'
            }
            emptyAction={
              isFiltered ? (
                <Button variant="secondary" onClick={resetFilters}>
                  필터 초기화
                </Button>
              ) : (
                <Button to="/restaurants/new">첫 맛집 등록하기</Button>
              )
            }
          />
        </>
      )}
    </section>
  )
}

export default RestaurantListPage
