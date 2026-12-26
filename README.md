# 대전 맛집 리스트 (M1-2 React SPA)

대전의 맛집을 지역(동구 / 중구 / 서구 / 유성구 / 대덕구)과 음식 종류별로 기록하고 찾아보는 서비스입니다.
**라우팅 → 컴포넌트 → 상태 → 이벤트 → 렌더링**이 어떻게 이어지는지 이해하고 설명하는 것을 목표로 만들었습니다.

- 배포 URL: https://codyssey-1-2-react-spa.vercel.app
- 배포 사이트 CRUD 실행 증거: [캡처 13장 + Supabase 요청 로그](#배포-사이트-실행-증거)
- 진행 상황: [ROADMAP.md](ROADMAP.md)

## 주요 기능

- 맛집 목록 조회, 지역·음식 종류 필터 (필터는 주소에 저장되어 새로고침해도 유지)
- 맛집 상세 조회 (후기의 줄바꿈 그대로 표시)
- 맛집 등록·수정 (필수값·범위 검증, 별을 눌러 별점 선택)
- 맛집 삭제 (확인 창)
- 등록·수정·삭제 성공 알림
- 모든 데이터는 Supabase에 저장 (새로고침해도 유지)

## 목차

1. [실행 방법](#실행-방법) · [환경변수](#환경변수) · [데이터베이스](#데이터베이스) · [배포](#배포) · [실행 증거](#배포-사이트-실행-증거) · [기술 스택과 선택 이유](#기술-스택과-선택-이유)
2. [라우트](#라우트) · [폴더 구조](#폴더-구조)
3. [컴포넌트 설계](#컴포넌트-설계) · [props와 state](#props와-state)
4. [데이터 조회](#데이터-조회) · [등록 / 수정 폼](#등록--수정-폼) · [삭제 / 필터 / 알림](#삭제--필터--알림)
5. [전체 흐름 예시: 맛집 등록](#전체-흐름-예시-맛집-등록)

### 미션 요구사항과 대응 위치

| 요구사항 | 구현 | 설명 |
|---|---|---|
| 라우트 5개 이상, 목록/상세, Not Found, 네비게이션 | 라우트 7개, `/restaurants/:id`, `path="*"`, `NavLink` | [라우트](#라우트) |
| prop을 받는 재사용 컴포넌트 8개 이상 | 13개 (+ Layout) | [컴포넌트 설계](#컴포넌트-설계) |
| 페이지/UI 분리, 커스텀 훅 | `pages/` ↔ `components/`, 훅 3개 | [폴더 구조](#폴더-구조), [데이터 조회](#데이터-조회) |
| 원격 데이터 CRUD | Supabase 조회·등록·수정·삭제 | [데이터베이스](#데이터베이스) |
| 폼 검증, 에러 위치, 제출 중, 실패 표시 | RestaurantForm | [등록 / 수정 폼](#등록--수정-폼) |
| 로딩/에러/빈 상태 공통 컴포넌트 | Loading, ErrorState, EmptyState | [로딩 / 에러 / 빈 상태 / 성공](#로딩--에러--빈-상태--성공) |
| 상태 → 렌더링 지점 3곳 이상 | 7곳 | [상태가 화면을 바꾸는 지점](#상태가-화면을-바꾸는-지점) |
| `.env` 미포함 | `.gitignore` 등록 | [환경변수](#환경변수) |
| 배포 URL에서 CRUD 동작 | 조회·등록·수정·삭제 캡처 + 요청 로그 | [실행 증거](#배포-사이트-실행-증거) |
| 배포 | Vercel + 환경변수 등록 + SPA rewrite | [배포](#배포) |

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
- 환경변수가 비어 있으면 앱이 시작할 때 원인을 알려 주는 에러를 냅니다. 값을 바꾼 뒤에는 개발 서버를 다시 시작해야 반영됩니다.

## 데이터베이스

### 설정 방법

1. [Supabase](https://supabase.com)에서 새 프로젝트를 만듭니다.
2. **SQL Editor**에 [supabase/schema.sql](supabase/schema.sql) 전체를 붙여 넣고 실행합니다. 테이블, 권한, 시작 데이터 5건이 한 번에 만들어집니다.
3. **Project Settings → API Keys**(URL은 **Data API**)에서 값을 복사해 `.env`에 넣습니다.

### restaurants 테이블

| 컬럼 | 타입 | 제약 |
|---|---|---|
| `id` | bigint | 자동 증가, 기본 키 |
| `name` | text | 필수, 1~50자 |
| `district` | text | 필수, 동구 / 중구 / 서구 / 유성구 / 대덕구 중 하나 |
| `category` | text | 필수, 한식 / 중식 / 일식 / 양식 / 분식 / 카페·디저트 / 기타 중 하나 |
| `menu` | text | 필수, 1~50자 |
| `rating` | smallint | 필수, 1~5 |
| `review` | text | 필수, 1~300자 |
| `created_at` | timestamptz | 기본값 현재 시각 |

### 이렇게 설계한 이유

- **DB에도 `check` 제약을 걸었습니다.** 폼 검증은 화면에서만 동작하기 때문에, 공개된 키로 API를 직접 호출하면 우회할 수 있습니다. 그래서 별점 범위나 허용된 지역 같은 규칙을 DB에도 걸어서, 화면을 거치지 않은 요청도 잘못된 값은 저장되지 않게 했습니다.
- **지역과 음식 종류를 별도 테이블 대신 `check`로 제한했습니다.** 선택지가 적고 거의 바뀌지 않아서, 테이블을 나누고 조인하는 것보다 단순한 방식을 택했습니다. 같은 목록을 [src/lib/constants.js](src/lib/constants.js)에서도 쓰기 때문에, 선택지를 바꿀 때는 두 곳을 함께 고쳐야 합니다.
- **RLS를 켜고 비로그인 사용자(`anon`)에게 CRUD를 모두 허용했습니다.** 이 서비스에는 로그인 기능이 없어서 모든 요청이 `anon` 역할로 들어옵니다. RLS를 켠 채 정책이 없으면 조회 결과가 에러 없이 빈 배열로 오기 때문에, 필요한 동작마다 정책을 명시했습니다.
- **한계:** 이 설정에서는 사이트 방문자 누구나 맛집을 등록·수정·삭제할 수 있습니다. 그래서 개인정보는 저장하지 않습니다. 작성자 본인만 수정·삭제하게 하려면 Supabase Auth를 붙이고 정책을 `auth.uid()` 기준으로 바꿔야 하며, 이는 보너스 단계에서 다룹니다.
- **Supabase 클라이언트는 [src/lib/supabase.js](src/lib/supabase.js) 한 곳에서만 만듭니다.** 페이지나 컴포넌트가 각자 클라이언트를 만들지 않고 이 파일에서 가져다 씁니다. 그러면 연결 설정이 한 곳에 모이고, 나중에 설정을 바꿀 때도 이 파일 하나만 고치면 됩니다.

## 배포

Vercel에 배포합니다.

1. Vercel에서 **Add New → Project**로 이 GitHub 저장소를 가져옵니다. Framework는 Vite로 자동 인식됩니다.
2. **Environment Variables**에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` 두 개를 등록합니다.
3. **Deploy**를 누릅니다. 이후에는 `main`에 푸시할 때마다 자동으로 다시 배포됩니다.

### 주의할 점

- **환경변수는 빌드할 때 코드에 들어갑니다.** `VITE_` 값은 실행 중에 읽는 값이 아니라 `npm run build` 시점에 JS 파일에 그대로 들어갑니다. 그래서 환경변수를 등록하거나 바꾼 뒤에는 **다시 배포(Redeploy)** 해야 반영됩니다. 값이 빠진 채로 빌드하면 앱이 시작하자마자 "Supabase 환경변수가 없습니다" 에러를 냅니다.
- **[vercel.json](vercel.json)의 rewrite가 필요합니다.** SPA는 실제 파일이 `index.html` 하나뿐이고, `/restaurants/1` 같은 주소는 브라우저 안에서 React Router가 처리합니다. 메뉴를 눌러 이동할 때는 문제가 없지만, 그 주소에서 **새로고침**하거나 링크로 바로 들어오면 브라우저가 서버에 `/restaurants/1` 파일을 요청합니다. 서버에는 그런 파일이 없어서 404가 납니다. 그래서 모든 경로를 `index.html`로 보내도록 설정했습니다. `index.html`이 로드되면 React Router가 주소를 읽어 맞는 페이지를 그립니다. JS·CSS·아이콘처럼 실제로 있는 파일은 rewrite보다 먼저 그대로 응답됩니다.
- **Supabase 무료 프로젝트는 한동안 쓰지 않으면 일시 정지될 수 있습니다.** 정지되면 배포된 사이트에서 목록을 불러오지 못하므로, Supabase 대시보드에서 프로젝트를 다시 활성화해야 합니다.

## 배포 사이트 실행 증거

배포 URL에서 조회 → 등록 → 수정 → 삭제를 실제로 실행하며 단계마다 화면을 캡처했습니다(2026-12-26). 테스트용 맛집 하나를 등록·수정한 뒤 마지막에 삭제해서, 실행 전후 데이터는 같습니다.

- 캡처: [docs/evidence/](docs/evidence/)
- 로그: [docs/evidence/crud-log.md](docs/evidence/crud-log.md). 각 단계에서 브라우저가 Supabase로 보낸 실제 요청과 응답 코드가 담겨 있습니다.

### CRUD 핵심 화면

| 등록 성공 (Create) | 수정 성공 (Update) |
|---|---|
| ![등록 성공](docs/evidence/05-create-done.png) | ![수정 성공](docs/evidence/07-update-done.png) |
| 저장 후 새 맛집 상세로 이동, 알림 표시, 후기 줄바꿈 유지 | 대표 메뉴와 별점(4→5)이 바뀐 상세, 알림 표시 |
| **삭제 확인 (Delete)** | **삭제 성공 (Delete)** |
| ![삭제 확인](docs/evidence/10-delete-confirm.png) | ![삭제 성공](docs/evidence/11-delete-done.png) |
| 확인 창 표시 | 목록으로 이동, 테스트 맛집이 목록에서 사라지고 알림 표시 |

### 전체 단계

| # | 단계 | 확인한 내용 | Supabase 요청 | 캡처 |
|---|---|---|---|---|
| 1 | 조회 | 목록 6곳 표시 | `GET` → 200 | [01](docs/evidence/01-read-list.png) |
| 2 | 조회 | 카드 클릭 → 상세 | `GET ?id=eq.7` → 200 | [02](docs/evidence/02-read-detail.png) |
| 3 | 등록 | 빈 폼 제출 → 필드별 에러 6개, 요청 안 보냄 | 없음 | [03](docs/evidence/03-create-validation.png) |
| 4 | 등록 | 폼 입력 (별점 4 선택) | 없음 | [04](docs/evidence/04-create-filled.png) |
| 5 | 등록 | 저장 → 상세 이동 + 알림 | `POST` → **201** | [05](docs/evidence/05-create-done.png) |
| 6 | 수정 | 수정 폼에 기존 값 채워짐 | `GET` → 200 | [06](docs/evidence/06-update-form.png) |
| 7 | 수정 | 저장 → 바뀐 값 표시 + 알림 | `PATCH` → **200** | [07](docs/evidence/07-update-done.png) |
| 8 | 라우팅 | 상세 주소에서 새로고침 → 404 없음 | `GET` → 200 | [08](docs/evidence/08-refresh-detail.png) |
| 9 | 필터 | `?district=유성구` → 7곳 중 2곳 | `GET` → 200 | [09](docs/evidence/09-filter.png) |
| 10 | 삭제 | 삭제 버튼 → 확인 창 | 없음 | [10](docs/evidence/10-delete-confirm.png) |
| 11 | 삭제 | 확인 → 목록 이동 + 알림, 목록에서 사라짐 | `DELETE` → **204** | [11](docs/evidence/11-delete-done.png) |
| 12 | 삭제 | 삭제된 주소로 접근 → "찾을 수 없음" | `GET` → 200 (빈 결과) | [12](docs/evidence/12-deleted-detail.png) |
| 13 | 라우팅 | 없는 주소 → Not Found | 없음 | [13](docs/evidence/13-not-found.png) |

## 기술 스택과 선택 이유

| 항목 | 선택 | 이유 |
|---|---|---|
| 빌드 도구 | Vite | 설정 없이 바로 React 개발을 시작할 수 있고, 저장하면 화면이 즉시 갱신(HMR)되어 수정 결과를 빠르게 확인할 수 있습니다. |
| UI 라이브러리 | React 19 (JavaScript) | 미션 조건(React 18 이상)을 충족합니다. 이번 미션의 초점은 React의 흐름을 이해하는 것이라서 TypeScript는 쓰지 않았습니다. |
| 라우팅 | React Router 7 | 주소(URL)에 따라 다른 페이지 컴포넌트를 보여 주는 SPA 라우팅의 표준 도구입니다. |
| 백엔드 | Supabase | 맛집은 이름·지역·음식 종류·별점·후기처럼 표 형태의 데이터라서 SQL 테이블과 잘 맞습니다. 서버를 직접 만들지 않고 CRUD를 구현할 수 있습니다. |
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
├─ components/   재사용 UI와 공통 레이아웃(Layout). Supabase를 직접 부르지 않는다
├─ hooks/        useRestaurants, useRestaurant (데이터 + 로딩/에러), useToast
├─ contexts/     ToastProvider (알림 전역 상태)
├─ lib/          Supabase 클라이언트, API 함수, 검증 함수, 선택지 상수
├─ App.jsx       라우트 정의
├─ main.jsx      앱 진입점 (BrowserRouter, ToastProvider 적용)
└─ index.css     CSS 변수와 전역 스타일
supabase/
└─ schema.sql    테이블, 권한(RLS), 시작 데이터 생성 SQL
vercel.json      배포 시 모든 경로를 index.html로 보내는 설정
```

- `main.jsx`는 앱을 화면에 붙이는 일만 하고, `App.jsx`는 어떤 주소에 어떤 페이지를 보여 줄지만 정의합니다. 파일 하나만 보고도 라우트 전체를 파악할 수 있게 역할을 나눴습니다.
- `pages/`(주소와 1:1로 연결되는 화면)와 `components/`(여러 화면에서 다시 쓰는 UI)를 분리했습니다. 페이지는 데이터를 가져와 조립하고, 컴포넌트는 받은 props대로 그리기만 하도록 책임을 나누기 위해서입니다.

## 컴포넌트 설계

### 나눈 기준

1. **주소 하나 = 페이지 하나.** 라우트와 1:1로 연결되는 화면은 `pages/`에 둡니다. 페이지는 "어떤 데이터를 가져와서, 어떤 컴포넌트를 어떤 순서로 놓을지"를 정합니다.
2. **두 곳 이상에서 쓰이거나, 쓰일 모양이면 컴포넌트로 뺍니다.** 버튼과 입력칸은 거의 모든 페이지에 나오고, 로딩·에러·빈 상태는 데이터를 쓰는 모든 페이지에 나옵니다. 한 곳에서 고치면 전체가 같이 바뀌게 하기 위해서입니다.
3. **한 번만 쓰여도 역할이 뚜렷하면 뺍니다.** `ConfirmDialog`와 `RatingInput`은 현재 한 곳에서만 쓰지만, 페이지 안에 두면 페이지 코드가 "삭제 흐름"이나 "별점 표시" 세부 구현으로 길어집니다. 컴포넌트로 빼면 페이지에서는 `<ConfirmDialog open={...} />` 한 줄로 읽힙니다.
4. **컴포넌트는 데이터를 직접 가져오지 않습니다.** `components/` 안에는 Supabase 호출이 없습니다. 필요한 값은 props로 받고, 사용자 동작은 `onClick`, `onSubmit` 같은 콜백 props로 부모에게 알립니다. 그래서 같은 컴포넌트를 등록·수정처럼 다른 상황에서도 쓸 수 있습니다.

### 재사용 컴포넌트 (13개)

| 컴포넌트 | 주요 props | props에 따라 달라지는 점 | 쓰는 곳 |
|---|---|---|---|
| Button | `variant`, `to`, `disabled` | 색(primary/secondary/danger). `to`가 있으면 `Link`, 없으면 `<button>` | 거의 모든 페이지 |
| Input | `label`, `error`, `value`, `onChange` | `error`가 있으면 빨간 테두리와 메시지 | 폼 |
| Textarea | `label`, `error`, `rows` | Input과 같음 | 폼 |
| Select | `label`, `options`, `placeholder` | 선택지 목록, 첫 항목 문구("전체"/"선택하세요") | 폼, 목록 필터 |
| RatingInput | `value`, `onChange`, `error` | 선택한 별까지 채워짐 | 폼 |
| Loading | `message` | 표시 문구 | 홈, 목록, 상세, 수정 |
| ErrorState | `message`, `onRetry` | `onRetry`가 있을 때만 "다시 시도" 버튼 | 홈, 목록, 상세, 수정 |
| EmptyState | `message`, `children` | 안내 문구와 다음 행동 버튼 | 목록, 상세, 수정 |
| StarRating | `value` | 채워진 별 개수 | 카드, 상세 |
| RestaurantCard | `restaurant` | 맛집 정보, 상세 링크 | RestaurantList |
| RestaurantList | `restaurants`, `emptyMessage`, `emptyAction` | 배열이 비면 EmptyState로 대체 | 홈, 목록 |
| RestaurantForm | `initialValues`, `onSubmit`, `submitLabel`, `cancelTo` | 빈 폼(등록) / 기존 값(수정), 저장 방법 | 등록, 수정 |
| ConfirmDialog | `open`, `title`, `message`, `busy`, `error` | 열림/닫힘, 처리 중 버튼 잠금, 실패 메시지 | 상세 |

`Layout`은 props 없이 모든 페이지를 감싸는 틀이라 위 표에서는 뺐습니다.

## props와 state

### 차이

| | props | state |
|---|---|---|
| 누가 정하나 | 부모 컴포넌트 | 컴포넌트 자신 |
| 바꿀 수 있나 | 받은 쪽에서는 읽기만 가능 | `setState`로 바꿀 수 있음 |
| 바뀌면 | 부모가 새 값을 주면 다시 렌더링 | 다시 렌더링 |
| 비유 | 함수의 매개변수 | 컴포넌트의 기억 |

예를 들어 `RestaurantList`는 `restaurants`를 props로 받아서 그리기만 합니다. 그 배열을 언제 가져오고 언제 다시 가져올지는 `useRestaurants` 훅이 state로 관리합니다. 데이터의 주인은 한 곳(state)이고, 화면을 그리는 쪽은 그 값을 받아 쓰기만 합니다(props).

### 상태를 둔 위치와 이유

**원칙: 그 값을 쓰는 컴포넌트들 중 가장 가까운 공통 부모에 둔다.** 너무 위에 두면 상관없는 컴포넌트까지 다시 렌더링되고 props를 여러 단계로 넘겨야 합니다. 너무 아래에 두면 형제 컴포넌트와 값을 나눌 수 없습니다.

| 상태 | 위치 | 이유 |
|---|---|---|
| `restaurants`, `loading`, `error` | `useRestaurants` 훅 (홈·목록 페이지) | 해당 페이지에서만 쓰입니다. 같은 로직을 두 페이지가 반복하지 않도록 훅으로 묶었습니다 |
| `restaurant`, `loading`, `error` | `useRestaurant` 훅 (상세·수정 페이지) | 위와 같음 |
| `values`, `errors`, `submitting`, `submitError` | RestaurantForm | 폼 바깥에서는 입력 중인 값을 알 필요가 없습니다. 페이지는 "검증이 끝난 값"만 `onSubmit`으로 받습니다 |
| `confirmOpen`, `deleting`, `deleteError` | 상세 페이지 | 삭제 버튼(페이지)이 확인 창(ConfirmDialog)을 열어야 하므로 둘의 공통 부모인 페이지에 둡니다. ConfirmDialog는 `open` prop만 보고 그립니다 |
| 필터 값 (`district`, `category`) | 주소의 쿼리 문자열 | 새로고침·뒤로 가기·링크 공유 후에도 유지되어야 해서 `useState` 대신 URL에 둡니다 |
| 현재 맛집 id | 주소 (`/restaurants/:id`) | 주소가 곧 "어떤 맛집을 보고 있는지"입니다. `useParams()`로 읽습니다 |
| `toasts` (알림 목록) | ToastProvider (앱 최상단) + Context | 알림을 띄운 페이지가 사라진 뒤에도 보여야 해서 모든 페이지보다 위에 둡니다 |

- **state로 만들지 않은 값도 있습니다.** 필터 결과(`filtered`), 최근 맛집 3개(`recent`), 결과 개수는 이미 있는 state로 계산할 수 있어서, 렌더링할 때마다 계산합니다. 계산할 수 있는 값을 state로 따로 두면 원본과 어긋날 수 있습니다.
- **홈과 목록은 같은 훅을 각자 호출합니다.** 그래서 페이지를 이동할 때마다 새로 요청합니다. 목록을 앱 전체 state로 올려서 공유하면 요청은 줄지만, 등록·삭제 후에 그 state도 함께 갱신해야 해서 복잡해집니다. 데이터가 적어서 매번 최신 데이터를 가져오는 쪽을 택했습니다.

### 상태가 화면을 바꾸는 지점

| # | 상태 변화 | 화면 변화 | 위치 |
|---|---|---|---|
| 1 | `loading` → `error` / 데이터 | 스피너 → 에러+재시도 / 빈 상태 / 카드 목록 | 홈, 목록, 상세, 수정 |
| 2 | 필터 값(URL) 변경 | 카드 목록, 개수, 초기화 버튼, 빈 상태 문구 | 목록 |
| 3 | `values` 변경 | 입력칸 값, 선택된 별 개수 | 폼 |
| 4 | `errors` 변경 | 입력칸 아래 에러 메시지, 빨간 테두리 | 폼 |
| 5 | `submitting` / `submitError` 변경 | 버튼 "저장 중..." + 비활성화 / 실패 메시지 | 폼 |
| 6 | `confirmOpen` / `deleting` / `deleteError` 변경 | 확인 창 열림·닫힘, "처리 중...", 실패 메시지 | 상세 |
| 7 | `toasts` 변경 | 알림 표시, 3초 뒤 사라짐 | 앱 전체 |

## 데이터 조회

### 계층 구조

```
페이지 (RestaurantListPage)        무엇을 그릴지 결정
   ↓ 호출
커스텀 훅 (useRestaurants)         데이터 + 로딩/에러 상태 관리
   ↓ 호출
API 함수 (fetchRestaurants)        Supabase에 실제 요청
   ↓
Supabase
```

- **Supabase 호출은 [src/lib/restaurantsApi.js](src/lib/restaurantsApi.js)에만 있습니다.** 훅은 "목록을 달라"고만 요청하고 어떻게 가져오는지는 모릅니다. 나중에 백엔드를 바꿔도 이 파일만 고치면 됩니다.
- **로딩·에러 상태는 커스텀 훅에 묶었습니다.** 목록 페이지와 홈이 같은 데이터를 쓰는데, 각 페이지에 `useState` 3개와 `useEffect`를 반복해서 쓰지 않도록 [useRestaurants](src/hooks/useRestaurants.js)로 묶었습니다. 상세 페이지는 [useRestaurant(id)](src/hooks/useRestaurant.js)를 씁니다.
- **API 함수는 실패하면 에러를 던집니다.** 훅은 `try/catch` 하나로 성공과 실패를 나눕니다. 반면 "없는 id"는 실패가 아니라 정상 결과 중 하나라서, 에러 대신 `null`을 돌려줍니다.

### useEffect를 쓴 방식

```js
useEffect(() => {
  let ignore = false
  async function load() { /* 요청 → if (!ignore) setState(...) */ }
  load()
  return () => { ignore = true }   // 정리 함수
}, [id, reloadKey])                  // 의존성 배열
```

- **실행 시점:** `useEffect`는 컴포넌트가 화면에 그려진 **다음에** 실행됩니다. 그래서 첫 화면에는 `loading: true` 상태로 로딩 표시가 먼저 그려지고, 그 뒤에 데이터 요청이 시작됩니다. 렌더링 도중에 직접 요청하면, 응답으로 state가 바뀔 때마다 다시 렌더링되고 또 요청하는 무한 반복이 생깁니다.
- **의존성 배열:** 배열 안의 값이 바뀔 때만 effect가 다시 실행됩니다.
  - `useRestaurants`는 `[reloadKey]`입니다. 처음 한 번 요청하고, "다시 시도"를 누르면 `reloadKey`가 1 늘어나서 다시 요청합니다.
  - `useRestaurant`는 `[id, reloadKey]`입니다. `/restaurants/1`에서 `/restaurants/2`로 이동하면 페이지 컴포넌트는 그대로 두고 `id`만 바뀌는데, `id`가 배열에 있어서 새 맛집을 다시 요청합니다. `id`를 빼면 처음 맛집이 계속 보이는 버그가 생깁니다.
- **늦은 응답 무시 (`ignore`):** 1번 상세에서 2번 상세로 빠르게 이동하면 요청이 두 번 나갑니다. 네트워크 사정으로 1번 응답이 나중에 도착하면 2번 화면에 1번 데이터가 덮어써집니다. 그래서 `id`가 바뀌면 React가 이전 effect의 정리 함수를 먼저 실행해 `ignore = true`로 만들고, 이전 요청의 응답은 state에 반영하지 않습니다. 화면을 떠난 뒤에 도착한 응답도 같은 방식으로 무시됩니다.
- 개발 모드에서는 `StrictMode`가 effect를 일부러 한 번 더 실행하기 때문에, Network 탭에 요청이 두 번 보일 수 있습니다. 첫 번째 응답은 `ignore`로 무시되므로 화면에는 영향이 없고, 배포 빌드에서는 한 번만 요청합니다.

### 로딩 / 에러 / 빈 상태 / 성공

훅이 돌려주는 상태에 따라 페이지가 넷 중 하나만 그립니다. 모든 페이지가 같은 공통 컴포넌트를 써서 표시 방식이 통일되어 있습니다.

| 상태 | 조건 | 화면 |
|---|---|---|
| 로딩 | `loading === true` | `<Loading />` 스피너 + 문구 |
| 에러 | `error`에 메시지가 있음 | `<ErrorState onRetry={refetch} />` 메시지 + 다시 시도 버튼 |
| 빈 상태 | 목록이 `[]`, 또는 상세 결과가 `null` | `<EmptyState />` 안내 + 등록하기/목록으로 버튼 |
| 성공 | 위 경우가 모두 아님 | 카드 목록 또는 상세 정보 |

- 확인 순서를 **로딩 → 에러 → 빈 상태 → 성공**으로 고정했습니다. 로딩 중에는 `restaurants`가 아직 초기값 `[]`이라서, 빈 상태를 먼저 확인하면 로딩 중에 "등록된 맛집이 없습니다"가 잠깐 깜빡입니다.
- 에러 메시지는 사용자용 문장("맛집 목록을 불러오지 못했습니다.")만 화면에 보여 주고, 원래 에러 내용은 개발자가 볼 수 있게 콘솔에 남깁니다.
- 상세 주소에 `/restaurants/abc`처럼 숫자가 아닌 값이 오면 요청을 보내지 않고 바로 "찾을 수 없음"으로 처리합니다. 그대로 보내면 DB가 형식 오류를 돌려주는데, 사용자 입장에서는 그 주소의 맛집이 없는 것과 같기 때문입니다.

## 등록 / 수정 폼

등록과 수정은 [RestaurantForm](src/components/RestaurantForm.jsx) 하나를 함께 씁니다.

| | 등록 (`/restaurants/new`) | 수정 (`/restaurants/:id/edit`) |
|---|---|---|
| `initialValues` | 빈 값 | `useRestaurant(id)`로 가져온 기존 값 |
| `onSubmit` | `createRestaurant` → 새 id의 상세로 이동 | `updateRestaurant` → 해당 상세로 이동 |
| `cancelTo` | 목록 | 상세 |

### 이렇게 만든 이유

- **폼은 "무엇을 입력받을지"만, 페이지는 "어디에 저장할지"를 정합니다.** 입력칸, 검증, 제출 중 표시는 등록과 수정에서 똑같고, 다른 점은 저장 함수와 이동할 주소뿐입니다. 그래서 다른 부분만 props(`onSubmit`, `initialValues`, `cancelTo`)로 받게 했습니다. 폼을 두 벌 만들면 검증 규칙을 바꿀 때 두 곳을 고쳐야 합니다.
- **입력값 4가지 상태를 폼 안에 두었습니다.** `values`(입력값), `errors`(필드별 에러), `submitting`(제출 중), `submitError`(요청 실패)는 폼 안에서만 쓰고 다른 컴포넌트가 알 필요가 없습니다. 그래서 페이지가 아닌 폼이 직접 가집니다.
- **제어 컴포넌트(controlled input)로 만들었습니다.** 모든 입력칸의 값이 `values` state에서 나오고, 입력할 때마다 `onChange`가 state를 바꿉니다. 그러면 화면의 값과 state가 항상 같아서, 제출할 때 DOM에서 값을 읽을 필요 없이 state를 그대로 검증하면 됩니다. 수정 페이지에서 기존 값을 채우는 것도 초기 state를 넘기기만 하면 됩니다.
- **입력칸마다 함수를 만들지 않고 `handleChange` 하나를 씁니다.** 각 입력칸의 `name` 속성(`name`, `district` 등)이 `values`의 키와 같아서, `[name]: value`로 해당 값만 바꿉니다.

### 이벤트 → 상태 → 렌더링

1. **입력:** `onChange` → `values` 변경 → 입력칸이 새 값으로 다시 그려집니다. 에러가 있던 칸이면 그 칸의 에러를 지웁니다.
2. **제출:** `onSubmit` → `event.preventDefault()`로 브라우저의 새로고침을 막고 → `validateRestaurant(values)` 실행
3. **검증 실패:** `errors` 변경 → 해당 입력칸 아래에 빨간 메시지와 테두리가 나타나고, 첫 번째로 틀린 칸으로 커서가 이동합니다. 요청은 보내지 않습니다.
4. **검증 통과:** `submitting = true` → 버튼이 "저장 중..."으로 바뀌고 비활성화되어 중복 제출을 막습니다.
5. **저장 성공:** 페이지가 상세 주소로 이동합니다. 상세 페이지는 새로 마운트되면서 최신 데이터를 다시 가져옵니다.
6. **저장 실패:** `submitError` 변경 → 버튼 위에 실패 메시지가 나타나고 버튼이 다시 활성화됩니다. `values`는 건드리지 않아서 **입력한 내용이 그대로 남아** 바로 다시 시도할 수 있습니다.

### 검증 규칙

[validateRestaurant](src/lib/validateRestaurant.js)에 모았고, 같은 규칙이 DB `check` 제약에도 걸려 있습니다.

| 필드 | 규칙 |
|---|---|
| 가게 이름, 대표 메뉴 | 필수, 앞뒤 공백 제외 1~50자 |
| 지역, 음식 종류 | 목록에 있는 값 중 하나 |
| 별점 | 필수, 1~5 중 선택 |
| 후기 | 필수, 앞뒤 공백 제외 1~300자 |

- `<form noValidate>`로 브라우저 기본 말풍선을 끄고, 직접 만든 메시지를 입력칸 바로 아래에 보여 줍니다. 브라우저마다 다르게 생긴 말풍선 대신 일관된 위치와 문구로 안내하기 위해서입니다.
- 공백만 입력한 경우를 막으려고 `trim()` 후에 검사하고, 저장할 때도 공백을 제거한 값(`toRestaurantPayload`)을 보냅니다.

### 별점 입력 방식

- 처음에는 숫자 입력칸(`type="number"`)을 썼지만, 별점은 정해진 5개 값 중 하나라서 **별을 눌러 고르는 방식**([RatingInput](src/components/RatingInput.jsx))으로 바꿨습니다. 직접 타이핑하는 방식은 `3.5`나 `7`처럼 잘못된 값을 입력할 수 있지만, 고르는 방식은 잘못된 값이 처음부터 들어갈 수 없습니다.
- 내부는 라디오 버튼 5개를 `<fieldset>`으로 묶은 구조이고, 라디오 동그라미는 숨기고 별 모양만 보여 줍니다. 그래서 Tab으로 이동해 방향키로 고를 수 있고, 화면 낭독기는 "별점, 4점"처럼 읽습니다.
- 라디오도 일반 입력칸과 같은 `onChange` 이벤트(`name="rating"`, `value="4"`)를 보내기 때문에, 폼의 `handleChange`를 고치지 않고 그대로 쓸 수 있습니다.
- 그래도 "선택 안 함"은 가능하므로 필수값 검증은 남겨 두었고, DB `check` 제약도 그대로 유지합니다.

### 줄바꿈 표시

- 후기에 입력한 줄바꿈(`\n`)은 그대로 저장됩니다. 하지만 HTML은 기본적으로 줄바꿈을 공백 하나로 합쳐서 보여 주기 때문에, 상세 화면의 후기에 `white-space: pre-line`을 적용해 입력한 대로 줄이 나뉘게 했습니다.
- 줄바꿈을 `<br>` 태그로 바꿔 넣는 방법도 있지만, 그러려면 HTML 문자열을 직접 넣어야 합니다(`dangerouslySetInnerHTML`). 사용자가 입력한 글을 HTML로 넣으면 악성 스크립트가 실행될 위험(XSS)이 있어서, 텍스트는 그대로 두고 CSS로만 처리했습니다.
- 목록 카드에서는 카드 높이가 들쭉날쭉하지 않도록 3줄까지만 보여 주고, 전체 내용은 상세에서 봅니다.

## 삭제 / 필터 / 알림

### 삭제

상세 페이지에서 "삭제" → [ConfirmDialog](src/components/ConfirmDialog.jsx) 확인 → 삭제 요청 → 알림 → 목록으로 이동합니다.

- **브라우저 기본 `confirm()` 대신 `<dialog>`로 확인 창을 직접 만들었습니다.** `confirm()`은 문구나 버튼, 디자인을 바꿀 수 없고, 창이 떠 있는 동안 페이지 전체가 멈춥니다. `<dialog>`의 `showModal()`을 쓰면 뒤쪽 화면을 막는 처리, Esc로 닫기, 포커스를 창 안에 가두기를 브라우저가 해 줍니다.
- **확인 창은 `open` prop만 보고 열리고 닫힙니다.** 열림 여부(`confirmOpen`)는 상세 페이지의 state입니다. Esc를 누르면 브라우저가 창을 직접 닫으려 하는데, 그러면 state는 여전히 "열림"인데 화면은 닫힌 상태가 되어 둘이 어긋납니다. 그래서 기본 동작을 막고 `onCancel`로 부모에게 닫아 달라고 알립니다. 화면은 항상 state를 따라갑니다.
- **삭제 중에는 버튼을 막습니다.** `deleting` 동안 두 버튼을 비활성화하고 Esc도 막아서 중복 요청을 방지합니다.
- **삭제에 실패하면 창을 닫지 않고 창 안에 실패 메시지를 보여 줍니다.** 사용자가 바로 다시 시도할 수 있습니다.
- **성공하면 `navigate('/restaurants', { replace: true })`로 이동합니다.** `replace`를 쓰면 방문 기록에서 상세 페이지가 목록으로 교체되어, 뒤로 가기를 눌러도 이미 삭제된 상세 페이지로 돌아가지 않습니다.

### 필터

- **필터 값을 `useState`가 아닌 주소의 쿼리 문자열에 둡니다.** 예를 들어 `/restaurants?district=중구&category=한식`처럼 저장합니다. `useState`로 관리하면 상세 페이지에 갔다가 뒤로 오거나 새로고침할 때 필터가 초기화됩니다. 주소에 두면 필터가 유지되고, 필터가 걸린 링크를 그대로 공유할 수도 있습니다. 읽고 쓸 때는 React Router의 `useSearchParams`를 씁니다.
- **필터 결과는 state로 저장하지 않고 렌더링할 때 계산합니다.** `filtered`는 "전체 목록 + 필터 값"만 있으면 언제든 계산할 수 있는 값입니다. 이걸 별도 state로 두면 목록이나 필터가 바뀔 때마다 함께 갱신해야 하고, 하나라도 빠뜨리면 화면이 틀어집니다. 데이터가 수십 건 수준이라 매번 계산해도 비용이 거의 없습니다.
- **필터링은 서버가 아닌 화면에서 합니다.** 목록 전체를 이미 받아 오고 있고 데이터가 적어서, 필터를 바꿀 때마다 다시 요청하는 것보다 받은 목록을 거르는 쪽이 빠르고 단순합니다. 데이터가 많아지면 Supabase 쿼리에 `.eq('district', ...)`를 추가하는 방식으로 바꿔야 합니다.
- **주소를 직접 고쳐서 목록에 없는 값(`?district=부산`)이 들어오면 "전체"로 취급합니다.**
- **빈 상태 안내를 두 가지로 나눴습니다.** 데이터가 아예 없으면 "등록된 맛집이 없습니다 + 등록하기", 필터 결과만 없으면 "조건에 맞는 맛집이 없습니다 + 필터 초기화"를 보여 줍니다. 원인이 다르면 해결 방법도 다르기 때문입니다.

### 알림 (Toast)

등록·수정·삭제에 성공하면 화면 오른쪽 아래에 알림이 3초 동안 표시됩니다.

- **알림은 Context로 앱 전체에서 공유합니다.** 등록하면 등록 페이지에서 알림을 띄우자마자 상세 페이지로 이동합니다. 알림 state를 등록 페이지가 가지고 있으면 페이지가 사라질 때 알림도 함께 사라집니다. 그래서 알림 목록은 페이지 바깥, 앱 최상단의 [ToastProvider](src/contexts/ToastProvider.jsx)가 가지고, 페이지는 `useToast()`로 받은 `showToast` 함수만 호출합니다.
- **props로 전달하지 않은 이유:** `showToast`를 props로 넘기려면 `main.jsx → App → Layout → 각 페이지`로 중간 컴포넌트들을 거쳐야 합니다. 중간 컴포넌트는 쓰지도 않는 값을 전달만 하게 됩니다(props drilling). Context를 쓰면 필요한 컴포넌트가 직접 꺼내 씁니다.
- **[useToast](src/hooks/useToast.js) 훅으로 감쌌습니다.** 쓰는 쪽에서 Context 객체를 알 필요가 없고, Provider 바깥에서 실수로 호출하면 원인을 알려 주는 에러를 냅니다.
- 알림 영역에 `aria-live="polite"`를 지정해서, 화면 낭독기가 새 알림을 자동으로 읽어 줍니다.

## 전체 흐름 예시: 맛집 등록

메뉴에서 "맛집 등록"을 눌러 저장하고 상세 화면을 보기까지의 과정입니다.

### 1. 라우팅

- 헤더의 `<NavLink to="/restaurants/new">`를 누르면 페이지를 새로 불러오지 않고 주소만 `/restaurants/new`로 바뀝니다.
- `App.jsx`의 `<Routes>`가 바뀐 주소를 보고 `restaurants/new` 라우트를 고릅니다. 이 라우트는 `:id`보다 우선합니다.
- `Layout`은 그대로 남고, `<Outlet />` 자리에 `RestaurantCreatePage`가 그려집니다. 헤더의 "맛집 등록" 메뉴에는 `active` 클래스가 붙습니다.

### 2. 컴포넌트

- `RestaurantCreatePage`는 `<RestaurantForm submitLabel="등록" onSubmit={handleCreate} cancelTo="/restaurants" />`를 그립니다. 저장 방법(`handleCreate`)은 페이지가 정해서 props로 넘깁니다.
- `RestaurantForm`은 `Input`, `Select`, `RatingInput`, `Textarea`, `Button`을 조립합니다. 각 입력칸에는 `label`, `value`, `error`, `onChange`를 props로 넘깁니다.

### 3. 상태

- `RestaurantForm`이 처음 그려질 때 `values`는 빈 값, `errors`는 `{}`, `submitting`은 `false`입니다.
- 모든 입력칸의 값은 `values`에서 나옵니다(controlled input).

### 4. 이벤트

| 사용자 동작 | 이벤트 | 처리 | 바뀌는 상태 |
|---|---|---|---|
| 가게 이름 입력 | `onChange` | `handleChange` | `values.name` |
| 별 4번째 클릭 | 라디오 `onChange` | 같은 `handleChange` | `values.rating = "4"` |
| 빈칸이 있는 채로 "등록" | `onSubmit` | `preventDefault()` → `validateRestaurant` 실패 | `errors` |
| 모두 채우고 "등록" | `onSubmit` | 검증 통과 → `onSubmit(payload)` 호출 | `submitting = true` |
| (이어서) | | 페이지의 `handleCreate` → `createRestaurant`(Supabase insert) → `showToast` → `navigate('/restaurants/7')` | 알림 목록, 주소 |
| 저장 실패 시 | | `catch` | `submitError`, `submitting = false` |

### 5. 렌더링

- **입력할 때:** `values`가 바뀔 때마다 폼이 다시 그려지고, 입력칸과 별이 새 값을 보여 줍니다.
- **검증 실패:** `errors`가 바뀌어 해당 칸 아래에 메시지가 나타나고, 첫 번째로 틀린 칸으로 커서가 이동합니다.
- **제출 중:** `submitting`이 `true`가 되어 버튼이 "저장 중..."으로 바뀌고 비활성화됩니다.
- **저장 성공:**
  1. `showToast`가 `ToastProvider`의 `toasts`를 바꿔서 오른쪽 아래에 "'○○'을(를) 등록했습니다." 알림이 그려집니다.
  2. `navigate`로 주소가 `/restaurants/7`로 바뀌면 라우팅이 다시 일어나서(1번 과정) `RestaurantDetailPage`가 그려집니다.
  3. 상세 페이지가 처음 그려지면 `useRestaurant('7')`의 `useEffect`가 실행되어, `<Loading />`을 먼저 보여 주고 응답이 오면 상세 정보를 그립니다.
  4. 3초 뒤 `toasts`에서 알림이 빠지면서 알림이 사라집니다.
- **저장 실패:** `submitError`가 그려지고, `values`는 그대로라 입력한 내용이 남아 있습니다.

### 짧은 예시: 필터

`<Select name="district">`에서 "중구" 선택 → `onChange` → `handleFilterChange` → `setSearchParams`가 주소를 `?district=중구`로 변경 → `RestaurantListPage`가 다시 렌더링 → 주소에서 `district`를 읽어 `filtered`를 다시 계산 → 중구 맛집 카드만 그려지고 "5곳 중 1곳" 같은 개수가 표시되며 "필터 초기화" 버튼이 나타납니다.
