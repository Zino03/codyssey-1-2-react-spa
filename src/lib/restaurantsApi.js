import { supabase } from './supabase.js'

// Supabase를 직접 호출하는 함수는 이 파일에만 둔다.
// 훅과 페이지는 "목록을 달라", "하나를 달라"만 요청하고, 어떻게 가져오는지는 모른다.
// 실패하면 에러를 던져서, 부르는 쪽이 try/catch 하나로 처리하게 한다.

export async function fetchRestaurants() {
  const { data, error } = await supabase
    .from('restaurants')
    .select('*')
    .order('created_at', { ascending: false })
    // 같은 시각에 등록된 행(시작 데이터 등)도 순서가 매번 같도록 id로 한 번 더 정렬
    .order('id', { ascending: false })

  if (error) throw new Error(error.message)
  return data
}

// 없는 id면 에러 대신 null을 돌려준다. ("못 찾음"은 실패가 아니라 정상 결과 중 하나)
export async function fetchRestaurant(id) {
  // 주소에 /restaurants/abc 처럼 숫자가 아닌 값이 오면 요청하지 않고 바로 "없음" 처리
  if (!/^\d+$/.test(id)) return null

  const { data, error } = await supabase
    .from('restaurants')
    .select('*')
    .eq('id', id)
    .maybeSingle()

  if (error) throw new Error(error.message)
  return data
}

// 등록 후 새로 생긴 행(id 포함)을 돌려준다 → 상세 페이지로 이동할 때 id가 필요하다
export async function createRestaurant(payload) {
  const { data, error } = await supabase
    .from('restaurants')
    .insert(payload)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

export async function updateRestaurant(id, payload) {
  const { data, error } = await supabase
    .from('restaurants')
    .update(payload)
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

export async function deleteRestaurant(id) {
  const { error } = await supabase.from('restaurants').delete().eq('id', id)

  if (error) throw new Error(error.message)
}
