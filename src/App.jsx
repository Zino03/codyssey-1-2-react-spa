import { Routes, Route } from 'react-router'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import RestaurantListPage from './pages/RestaurantListPage.jsx'
import RestaurantCreatePage from './pages/RestaurantCreatePage.jsx'
import RestaurantDetailPage from './pages/RestaurantDetailPage.jsx'
import RestaurantEditPage from './pages/RestaurantEditPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

// 라우트 정의만 담당한다.
// 모든 페이지를 Layout 아래에 중첩해서, 헤더/네비게이션은 그대로 두고
// <Outlet /> 자리의 페이지만 바뀌게 한다.
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="restaurants" element={<RestaurantListPage />} />
        {/* "new"는 고정 경로라서 ":id"보다 우선 매칭된다 */}
        <Route path="restaurants/new" element={<RestaurantCreatePage />} />
        <Route path="restaurants/:id" element={<RestaurantDetailPage />} />
        <Route path="restaurants/:id/edit" element={<RestaurantEditPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
