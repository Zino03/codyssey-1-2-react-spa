import { useCallback, useEffect, useState } from 'react'
import { fetchRestaurant } from '../lib/restaurantsApi.js'

// id 하나에 해당하는 맛집 + 로딩/에러 상태.
// restaurant가 null이고 error도 없으면 "해당 맛집 없음"이다.
export function useRestaurant(id) {
  const [restaurant, setRestaurant] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    // 예: /restaurants/1 에서 /restaurants/2 로 바로 이동하면 요청이 두 번 나간다.
    // 1번 응답이 2번보다 늦게 도착하면 2번 화면에 1번 데이터가 덮어써지므로,
    // id가 바뀔 때 이전 요청의 ignore를 true로 만들어 그 응답을 무시한다.
    let ignore = false

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchRestaurant(id)
        if (!ignore) setRestaurant(data)
      } catch (err) {
        console.error('[useRestaurant]', err)
        if (!ignore) setError('맛집 정보를 불러오지 못했습니다.')
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    load()

    return () => {
      ignore = true
    }
  }, [id, reloadKey]) // id가 바뀌거나 다시 시도를 누르면 다시 요청한다

  const refetch = useCallback(() => setReloadKey((key) => key + 1), [])

  return { restaurant, loading, error, refetch }
}
