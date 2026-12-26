import { supabase } from './supabase.js'

// Step 3 연결 확인용 임시 코드. Step 4에서 실제 조회 훅을 만들면 삭제한다.
export async function checkConnection() {
  const { data, error } = await supabase.from('restaurants').select('*')

  if (error) {
    console.error('[Supabase] 연결 실패:', error.message)
    return
  }
  if (data.length === 0) {
    console.warn(
      '[Supabase] 연결은 됐지만 데이터가 0건입니다. 시작 데이터를 넣었는지, RLS 조회 정책이 있는지 확인하세요.',
    )
    return
  }
  console.log(`[Supabase] 연결 성공: ${data.length}건`, data)
}
