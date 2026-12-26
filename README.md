# 대전 맛집 리스트 (M1-2 React SPA)

대전의 맛집을 지역(동구 / 중구 / 서구 / 유성구 / 대덕구)과 음식 종류별로 기록하고 찾아보는 서비스입니다.
**라우팅 → 컴포넌트 → 상태 → 이벤트 → 렌더링**이 어떻게 이어지는지 이해하고 설명하는 것을 목표로 만들었습니다.

- 배포 URL: _(배포 후 추가 예정)_
- 진행 상황: [ROADMAP.md](ROADMAP.md)

## 실행 방법

```bash
npm install
cp .env.example .env   # 값을 채운다 (아래 "환경변수" 참고)
npm run dev            # 개발 서버 실행 (http://localhost:5173)
```

| 명령어 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 배포용 빌드 (`dist/`) |
| `npm run preview` | 빌드 결과를 로컬에서 확인 |
| `npm run lint` | Oxlint로 코드 검사 |

## 환경변수

| 이름 | 설명 |
|---|---|
| `VITE_SUPABASE_URL` | Supabase 프로젝트 URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable(공개용) 키 |

- `.env`는 `.gitignore`에 등록되어 있어 저장소에 올라가지 않습니다.
- `VITE_`로 시작하는 값은 빌드할 때 코드에 포함되어 **브라우저에 그대로 공개**됩니다. 그래서 공개해도 되는 publishable 키만 쓰고, `service_role`/secret 키는 절대 넣지 않습니다. 데이터 접근은 Supabase의 RLS 정책으로 제한합니다.

## 기술 스택과 선택 이유

| 항목 | 선택 | 이유 |
|---|---|---|
| 빌드 도구 | Vite | 설정 없이 바로 React 개발을 시작할 수 있고, 저장하면 화면이 즉시 갱신(HMR)되어 수정 결과를 빠르게 확인할 수 있습니다. |
| UI 라이브러리 | React 19 (JavaScript) | 미션 조건(React 18 이상)을 충족합니다. 이번 미션의 초점은 React의 흐름을 이해하는 것이라서 TypeScript는 쓰지 않았습니다. |
| 라우팅 | React Router 7 | 주소(URL)에 따라 다른 페이지 컴포넌트를 보여 주는 SPA 라우팅의 표준 도구입니다. |
| 백엔드 | Supabase | 맛집은 이름·지역·음식 종류·별점·한줄평처럼 표 형태의 데이터라서 SQL 테이블과 잘 맞습니다. 서버를 직접 만들지 않고 CRUD를 구현할 수 있습니다. |
| 스타일 | 순수 CSS (CSS 변수) | 이번 미션의 평가 대상은 UI 품질이 아닙니다. 1-1에서 쓴 CSS 변수 방식을 이어서 쓰면 색과 간격을 한 곳에서 관리할 수 있습니다. |
| 배포 | Vercel | GitHub 저장소와 연동하면 푸시할 때마다 자동으로 배포되고, 환경변수를 대시보드에서 등록할 수 있습니다. |

## 라우트

| 경로 | 페이지 | 역할 |
|---|---|---|
| `/` | HomePage | 서비스 소개, 최근 등록된 맛집 |
| `/restaurants` | RestaurantListPage | 맛집 목록, 지역/음식 종류 필터 |
| `/restaurants/new` | RestaurantCreatePage | 맛집 등록 |
| `/restaurants/:id` | RestaurantDetailPage | 맛집 상세, 삭제 |
| `/restaurants/:id/edit` | RestaurantEditPage | 맛집 수정 |
| `/about` | AboutPage | 서비스 설명 |
| `*` | NotFoundPage | 존재하지 않는 주소 |

### 라우팅을 이렇게 구성한 이유

- **공통 레이아웃을 중첩 라우트로 분리했습니다.**
  모든 페이지 라우트를 `Layout` 라우트 아래에 두었습니다. `Layout`은 헤더·네비게이션·푸터를 그리고, 그 사이의 `<Outlet />` 자리에 현재 주소에 맞는 페이지를 끼워 넣습니다. 페이지를 이동해도 바뀌는 부분은 `<Outlet />`뿐이고, 헤더를 페이지마다 반복해서 작성할 필요가 없습니다.
- **`<a>` 대신 `Link` / `NavLink`를 씁니다.**
  `<a href>`를 누르면 브라우저가 서버에 HTML을 다시 요청해서 페이지 전체가 새로 로드됩니다. 그러면 메모리에 있던 React 상태도 모두 사라집니다. `Link`는 새로고침 없이 주소만 바꾸고, React Router가 바뀐 주소에 맞는 컴포넌트를 다시 그립니다. `NavLink`는 여기에 더해 현재 위치한 메뉴에 `active` 클래스를 붙여 주므로 메뉴 강조에 사용했습니다.
- **메뉴에 `end` 옵션을 붙였습니다.**
  `NavLink`는 기본적으로 하위 경로에서도 활성화됩니다. 예를 들어 `/restaurants/new`에 있으면 "맛집 목록"(`/restaurants`)도 함께 강조됩니다. "맛집 등록" 메뉴가 따로 있어서 두 메뉴가 동시에 강조되지 않도록 `end`를 지정했습니다.
- **상세·수정 주소에 동적 세그먼트 `:id`를 썼습니다.**
  맛집마다 페이지를 만들지 않고 `/restaurants/:id` 라우트 하나로 처리합니다. 페이지에서는 `useParams()`로 `id`를 읽어 어떤 맛집을 보여 줄지 정합니다. 주소에 `id`가 들어 있어서 새로고침하거나 링크를 공유해도 같은 맛집이 열립니다.
- **`/restaurants/new`와 `/restaurants/:id`가 겹치지 않습니다.**
  React Router는 고정 경로(`new`)를 동적 경로(`:id`)보다 먼저 매칭합니다. 따라서 `/restaurants/new`는 `id`가 `"new"`인 상세 페이지로 잘못 해석되지 않습니다.
- **`path="*"`로 잘못된 주소를 처리합니다.**
  어떤 라우트와도 맞지 않는 주소는 NotFoundPage로 보내고, 홈으로 돌아가는 링크를 보여 줍니다.

## 폴더 구조

```
src/
├─ pages/        라우트 단위 화면. 훅을 호출하고 컴포넌트를 조립한다
├─ components/   재사용 UI와 공통 레이아웃(Layout)
├─ hooks/        데이터 요청 + 로딩/에러 상태를 묶은 커스텀 훅
├─ lib/          Supabase 클라이언트, API 함수, 검증 함수
├─ App.jsx       라우트 정의
├─ main.jsx      앱 진입점 (BrowserRouter 적용)
└─ index.css     CSS 변수와 전역 스타일
```

- `main.jsx`는 앱을 화면에 붙이는 일만 하고, `App.jsx`는 어떤 주소에 어떤 페이지를 보여 줄지만 정의합니다. 파일 하나만 보고도 라우트 전체를 파악할 수 있게 역할을 나눴습니다.
- `pages/`(주소와 1:1로 연결되는 화면)와 `components/`(여러 화면에서 다시 쓰는 UI)를 분리했습니다. 페이지는 데이터를 가져와 조립하고, 컴포넌트는 받은 props대로 그리기만 하도록 책임을 나누기 위해서입니다.

## 작성 예정

아래 항목은 해당 기능을 구현하면서 채웁니다.

- 컴포넌트를 나눈 기준
- props와 state의 차이, 각 상태를 그 위치에 둔 이유
- `useEffect` 실행 시점, 의존성 배열, 데이터 요청과의 관계
- 로딩 / 성공 / 실패 / 빈 상태를 표현한 방법
- 기능 하나의 전체 흐름 (라우팅 → 컴포넌트 → 상태 → 이벤트 → 렌더링)
