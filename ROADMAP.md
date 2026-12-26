# M1-2 React SPA 로드맵

> 핵심 목표: **라우팅 → 컴포넌트 → 상태 → 이벤트 → 렌더링**이 이어지는 흐름을 이해하고 설명하는 것.
> UI 퀄리티와 백엔드는 평가의 중심이 아니다.

## 기본 결정

| 항목 | 선택 | 이유 |
|---|---|---|
| 주제 | **대전 맛집 리스트** | 데이터 한 종류로 CRUD, 필터, 폼을 모두 다룰 수 있고, 대전의 5개 구가 자연스러운 지역 필터가 된다 |
| 빌드 | Vite + React 19, JavaScript | 미션 조건(React 18 이상) 충족, TypeScript는 선택 사항 |
| 라우팅 | React Router | 미션 예시로 제시된 도구 |
| 백엔드 | Supabase | 표 형태 데이터라 SQL 테이블과 잘 맞는다 |
| 스타일 | 순수 CSS | 1-1에서 쓴 CSS 변수 방식을 이어서 쓴다 |
| 배포 | Vercel | GitHub 연동과 환경변수 등록이 쉽다 |

## 진행 체크

- [x] Step 0. 프로젝트 생성, 패키지 설치, 폴더 분리, `.env` 커밋 방지
- [x] Step 1. 라우팅 + 공통 레이아웃
- [x] Step 2. 재사용 컴포넌트
- [ ] Step 3. Supabase 테이블 생성 + 연결
- [ ] Step 4. 목록/상세 조회 + 커스텀 훅
- [ ] Step 5. 등록/수정 폼
- [ ] Step 6. 삭제 + 필터 + 알림
- [ ] Step 7. README (설계 근거 포함)
- [ ] Step 8. 배포 + 최종 점검
- [ ] Step 9. 보너스 (선택)

## 라우트

| 경로 | 페이지 | 역할 |
|---|---|---|
| `/` | HomePage | 소개, 최근 등록된 맛집 |
| `/restaurants` | RestaurantListPage | 목록, 지역/음식 종류 필터 |
| `/restaurants/new` | RestaurantCreatePage | 등록 |
| `/restaurants/:id` | RestaurantDetailPage | 상세, 삭제 |
| `/restaurants/:id/edit` | RestaurantEditPage | 수정 |
| `/about` | AboutPage | 서비스 설명 |
| `*` | NotFoundPage | 잘못된 주소 |

## 폴더 구조 (목표)

```
src/
├─ pages/        라우트 단위 화면. 훅을 호출하고 컴포넌트를 조립한다
├─ components/   재사용 UI. props만 받고 Supabase를 직접 부르지 않는다
├─ hooks/        useRestaurants, useRestaurant (데이터 + 로딩 + 에러 상태)
├─ lib/          supabase 클라이언트, restaurants API 함수, 검증 함수
├─ App.jsx       라우트 정의
└─ main.jsx
```

## 데이터 (restaurants 테이블)

| 컬럼 | 타입 | 설명 |
|---|---|---|
| id | bigint, 자동 생성, PK | 상세 주소에 사용 |
| name | text, not null | 가게 이름 |
| district | text, not null | 동구 / 중구 / 서구 / 유성구 / 대덕구 |
| category | text, not null | 한식 / 중식 / 일식 / 양식 / 분식 / 카페·디저트 / 기타 |
| menu | text, not null | 대표 메뉴 |
| rating | smallint, not null, 1~5 | 별점 (숫자 범위 검증 대상) |
| review | text, not null | 한줄평 |
| created_at | timestamptz, 기본값 now() | 등록일 |

## 단계별 할 일

### Step 1. 라우팅 + 공통 레이아웃
- `Layout`에 헤더와 네비게이션을 두고 `<Outlet />`으로 페이지를 끼운다
- 위 라우트 전부를 빈 페이지로 먼저 연결한다
- **완료 기준:** 메뉴로 이동할 때 새로고침이 없고, 없는 주소는 Not Found가 뜬다

### Step 2. 재사용 컴포넌트 (8개 이상)
- Button, Input, Textarea, Select, Loading, ErrorState, EmptyState, StarRating, RestaurantCard, RestaurantList (10개)
- RestaurantForm은 상태와 검증이 핵심이라 Step 5에서 만든다
- 모두 prop에 따라 표시나 동작이 달라져야 한다
- **완료 기준:** 가짜 데이터로 화면이 그려진다

### Step 3. Supabase 연결
- 프로젝트 생성 → `restaurants` 테이블 생성 → `.env`에 URL과 publishable key 입력
- RLS를 켜고 필요한 정책을 추가한다 (정책이 없으면 조회 결과가 빈 배열로 온다)
- **주의:** 로그인이 없으면 사이트 방문자 누구나 쓰고 지울 수 있다. 개인정보를 넣지 않는다
- **완료 기준:** 원격 데이터가 콘솔에 찍힌다

### Step 4. 조회 + 커스텀 훅 (상태 → 렌더링 #1)
- `useRestaurants()`: `{ restaurants, loading, error, refetch }`
- `useRestaurant(id)`: `id`가 바뀌면 다시 요청하고, 이전 요청의 늦은 응답은 무시한다
- 로딩 / 에러(재시도) / 빈 상태를 공통 컴포넌트로 처리한다
- **완료 기준:** 네 가지 상태를 모두 화면에서 확인했다

### Step 5. 등록/수정 폼 (상태 → 렌더링 #2)
- `RestaurantForm` 하나를 등록과 수정에서 함께 쓴다 (controlled input)
- 필수값 검증, 별점 범위(1~5) 검증, 필드 아래 에러, 제출 중 버튼 비활성화, 요청 실패 메시지
- **완료 기준:** 저장하면 상세로 이동하고, 실패하면 입력값이 남아 있다

### Step 6. 삭제 + 필터 + 알림 (상태 → 렌더링 #3, #4)
- 삭제 확인 → 삭제 → 목록으로 이동
- 지역/음식 종류 필터 변경 → 목록 변경
- 저장/삭제 성공 → 알림 표시

### Step 7. README
1-1 평가에서 **"무엇을 썼다"만 있고 "왜"가 없어서** FAIL이 났다. 이번에는 처음부터 이유를 쓴다.
- 실행 방법, 기술 스택, 배포 URL, 환경변수 안내
- 컴포넌트를 나눈 기준
- props와 state의 차이, 각 상태를 그 위치에 둔 이유
- `useEffect` 실행 시점, 의존성 배열, 데이터 요청과의 관계
- 로딩/성공/실패/빈 상태를 표현한 방법
- 기능 하나의 전체 흐름 (라우팅 → 컴포넌트 → 상태 → 이벤트 → 렌더링)

### Step 8. 배포
- Vercel에 환경변수 2개 등록 (누락 시 요구사항 미충족)
- `vercel.json`에 모든 경로를 `index.html`로 보내는 rewrite 추가 (없으면 `/restaurants/1` 새로고침 시 404)
- 배포 URL에서 조회, 등록, 수정, 삭제를 모두 확인
- Supabase 무료 프로젝트는 한동안 쓰지 않으면 일시 정지될 수 있으니 평가 직전에 접속을 확인한다

### Step 9. 보너스 (선택)
- Context로 알림 또는 테마 전역 관리
- `useMemo` / `React.memo` 적용
- Supabase Auth + 보호 라우트

## 최종 체크리스트

- [ ] 라우트 5개 이상, 목록/상세, Not Found, 네비게이션 링크
- [ ] prop을 받는 재사용 컴포넌트 8개 이상
- [ ] 페이지와 UI 컴포넌트 분리, 커스텀 훅 1개 이상
- [ ] 원격 데이터 기준 CRUD 전부 동작
- [ ] 폼: 필수값 검증, 에러 위치, 제출 중 표시, 실패 표시
- [ ] 로딩/에러/빈 상태가 공통 컴포넌트로 통일
- [ ] 상태 → 렌더링 지점 3곳 이상
- [ ] `.env`가 저장소에 없음
- [ ] 배포 URL에서 CRUD 전부 동작
- [ ] README에 실행 방법, 기술 스택, 설계 이유
