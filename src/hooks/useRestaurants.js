import { useCallback, useEffect, useState } from 'react'
import { fetchRestaurants } from '../lib/restaurantsApi.js'

// 맛집 목록 + 로딩/에러 상태를 한 묶음으로 관리하는 훅.
// 페이지는 이 훅이 돌려주는 값에 따라 무엇을 그릴지만 정한다.
export function useRestaurants() {
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  // 값이 바뀌면 useEffect가 다시 실행된다 → "다시 시도" 버튼에 쓴다
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    // 응답이 오기 전에 컴포넌트가 사라지거나 다시 요청하면, 늦게 온 응답은 버린다
    let ignore = false

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchRestaurants()
        if (!ignore) setRestaurants(data)
      } catch (err) {
        console.error('[useRestaurants]', err)
        if (!ignore) setError('맛집 목록을 불러오지 못했습니다.')
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    load()

    // 정리(cleanup) 함수: 다음 실행 전이나 화면에서 사라질 때 호출된다
    return () => {
      ignore = true
    }
  }, [reloadKey])

  const refetch = useCallback(() => setReloadKey((key) => key + 1), [])

  return { restaurants, loading, error, refetch }
}
