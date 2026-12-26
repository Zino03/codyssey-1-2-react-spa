-- 대전 맛집 리스트: restaurants 테이블
-- Supabase 대시보드 > SQL Editor에 전체를 붙여 넣고 Run 한 번으로 실행한다.
-- 선택지(지역, 음식 종류, 별점 범위)는 src/lib/constants.js와 같아야 한다.

-- 1. 테이블 ------------------------------------------------------------
create table public.restaurants (
  id         bigint generated always as identity primary key,
  name       text        not null check (char_length(trim(name)) between 1 and 50),
  district   text        not null check (district in ('동구', '중구', '서구', '유성구', '대덕구')),
  category   text        not null check (category in ('한식', '중식', '일식', '양식', '분식', '카페·디저트', '기타')),
  menu       text        not null check (char_length(trim(menu)) between 1 and 50),
  rating     smallint    not null check (rating between 1 and 5),
  review     text        not null check (char_length(trim(review)) between 1 and 300),
  created_at timestamptz not null default now()
);

-- 2. 권한 ------------------------------------------------------------
-- 로그인 기능이 없으므로 모든 요청은 anon(비로그인) 역할로 들어온다.
-- 테이블 권한(grant)과 행 단위 정책(RLS) 두 겹을 모두 통과해야 데이터에 접근할 수 있다.
grant select, insert, update, delete on public.restaurants to anon;

alter table public.restaurants enable row level security;

-- RLS를 켜고 정책이 하나도 없으면 조회 결과가 에러 없이 빈 배열로 온다.
create policy "누구나 조회" on public.restaurants
  for select to anon using (true);

create policy "누구나 등록" on public.restaurants
  for insert to anon with check (true);

create policy "누구나 수정" on public.restaurants
  for update to anon using (true) with check (true);

create policy "누구나 삭제" on public.restaurants
  for delete to anon using (true);

-- 3. 시작 데이터 (가게 이름은 모두 지어낸 이름) ---------------------------
insert into public.restaurants (name, district, category, menu, rating, review) values
  ('은행동 손칼국수', '중구',   '한식',        '바지락 칼국수',   5, '면이 쫄깃하고 국물이 시원해요. 점심엔 줄을 서요.'),
  ('궁동 화덕피자',   '유성구', '양식',        '마르게리타 피자', 4, '도우가 얇고 화덕 향이 좋아요.'),
  ('둔산 소바하우스', '서구',   '일식',        '냉소바',          4, '쯔유가 진하고 양이 넉넉해요.'),
  ('대동 하늘빵집',   '동구',   '카페·디저트', '소금빵',          3, '빵은 맛있는데 오후엔 거의 품절이에요.'),
  ('신탄진 떡볶이',   '대덕구', '분식',        '국물 떡볶이',     4, '달지 않고 매콤해요. 튀김을 같이 시키면 좋아요.');
