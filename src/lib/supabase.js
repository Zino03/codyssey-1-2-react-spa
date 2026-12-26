import { createClient } from '@supabase/supabase-js'

// Vite는 VITE_로 시작하는 환경변수만 브라우저 코드에 넣어 준다.
// 이 값들은 공개되어도 되는 값이고, 실제 접근 제한은 Supabase의 RLS 정책이 한다.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// 값이 비어 있으면 요청마다 알기 어려운 에러가 나므로, 시작할 때 원인을 바로 알려 준다.
if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    'Supabase 환경변수가 없습니다. .env.example을 .env로 복사하고 값을 채운 뒤 개발 서버를 다시 시작하세요.',
  )
}

// 앱 전체에서 이 클라이언트 하나만 만들어서 함께 쓴다.
export const supabase = createClient(supabaseUrl, supabaseKey)
