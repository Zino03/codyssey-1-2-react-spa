import { Link } from 'react-router'

function HomePage() {
  return (
    <section>
      <h1>대전 맛집 리스트</h1>
      <p>대전 곳곳의 맛집을 지역과 음식 종류별로 기록하고 찾아보는 서비스입니다.</p>
      <p>
        <Link to="/restaurants">맛집 목록 보기</Link>
      </p>
      {/* TODO(Step 4): 최근 등록된 맛집 표시 */}
    </section>
  )
}

export default HomePage
