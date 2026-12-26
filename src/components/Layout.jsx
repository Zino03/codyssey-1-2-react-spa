import { Link, NavLink, Outlet } from 'react-router'

const NAV_ITEMS = [
  { to: '/', label: '홈' },
  { to: '/restaurants', label: '맛집 목록' },
  { to: '/restaurants/new', label: '맛집 등록' },
  { to: '/about', label: '소개' },
]

// 모든 페이지가 공유하는 틀.
// NavLink는 <a>와 달리 새로고침 없이 주소만 바꾸고, 현재 경로와 같으면 active 클래스를 붙인다.
function Layout() {
  return (
    <div className="layout">
      <header className="header">
        <Link to="/" className="logo">
          대전 맛집
        </Link>
        <nav className="nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              // end: 하위 경로(/restaurants/new 등)에서는 활성 표시하지 않는다
              end
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">M1-2 React SPA</footer>
    </div>
  )
}

export default Layout
