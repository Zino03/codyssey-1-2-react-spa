import { Link } from 'react-router'

// path="*" 라우트: 위에서 어떤 경로와도 맞지 않을 때 렌더링된다.
function NotFoundPage() {
  return (
    <section>
      <h1>페이지를 찾을 수 없습니다</h1>
      <p>주소가 잘못되었거나 삭제된 페이지입니다.</p>
      <p>
        <Link to="/">홈으로 돌아가기</Link>
      </p>
    </section>
  )
}

export default NotFoundPage
