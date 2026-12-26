# 배포 사이트 CRUD 실행 로그

- 대상: https://codyssey-1-2-react-spa.vercel.app
- 실행 시각: 2026-12-26 07:15:58 (UTC)
- 소요 시간: 15.8초
- 테스트 데이터: "[증빙] 테스트 맛집 12-26 07:15" (id 11) — 마지막 단계에서 삭제함

`STEP`은 화면 동작, `NET`은 브라우저가 Supabase로 보낸 실제 요청과 응답 코드입니다.

```
2026-12-26 07:15:58  NET           GET /rest/v1/restaurants?select=*&order=created_at.desc,id.desc → 200
2026-12-26 07:15:58  STEP READ     목록 조회: 총 6곳 (01-read-list.png)
2026-12-26 07:15:59  NET           GET /rest/v1/restaurants?select=*&id=eq.7 → 200
2026-12-26 07:15:59  STEP READ     상세 조회: 피자 맛집 (https://codyssey-1-2-react-spa.vercel.app/restaurants/7) (02-read-detail.png)
2026-12-26 07:16:00  STEP CREATE   빈 폼 제출 → 필드별 에러 6개 표시, 요청 보내지 않음 (03-create-validation.png)
2026-12-26 07:16:00  STEP CREATE   폼 입력 완료 (별점 4 선택) (04-create-filled.png)
2026-12-26 07:16:00  NET           POST /rest/v1/restaurants?select=* → 201
2026-12-26 07:16:00  NET           GET /rest/v1/restaurants?select=*&id=eq.11 → 200
2026-12-26 07:16:01  STEP CREATE   등록 성공 → 상세(/restaurants/11)로 이동, 알림 "'[증빙] 테스트 맛집 12-26 07:15'을(를) 등록했습니다." (05-create-done.png)
2026-12-26 07:16:02  NET           GET /rest/v1/restaurants?select=*&id=eq.11 → 200
2026-12-26 07:16:02  STEP UPDATE   수정 폼에 기존 값 채워짐: "[증빙] 테스트 맛집 12-26 07:15" (06-update-form.png)
2026-12-26 07:16:04  NET           PATCH /rest/v1/restaurants?id=eq.11&select=* → 200
2026-12-26 07:16:05  NET           GET /rest/v1/restaurants?select=*&id=eq.11 → 200
2026-12-26 07:16:05  STEP UPDATE   수정 성공 → 대표 메뉴 "트러플 크림 파스타", 별점 5로 변경, 알림 표시 (07-update-done.png)
2026-12-26 07:16:06  NET           GET /rest/v1/restaurants?select=*&id=eq.11 → 200
2026-12-26 07:16:06  STEP ROUTING  /restaurants/11에서 새로고침 → 404 없이 같은 화면 (08-refresh-detail.png)
2026-12-26 07:16:06  NET           GET /rest/v1/restaurants?select=*&order=created_at.desc,id.desc → 200
2026-12-26 07:16:07  STEP FILTER   지역=유성구 필터: 7곳 중 2곳 (09-filter.png)
2026-12-26 07:16:08  NET           GET /rest/v1/restaurants?select=*&id=eq.11 → 200
2026-12-26 07:16:08  STEP DELETE   삭제 버튼 → 확인 창 표시 (10-delete-confirm.png)
2026-12-26 07:16:10  NET           DELETE /rest/v1/restaurants?id=eq.11 → 204
2026-12-26 07:16:10  NET           GET /rest/v1/restaurants?select=*&order=created_at.desc,id.desc → 200
2026-12-26 07:16:11  STEP DELETE   삭제 성공 → 목록으로 이동, 알림 표시, 목록에 테스트 맛집 없음 (11-delete-done.png)
2026-12-26 07:16:11  NET           GET /rest/v1/restaurants?select=*&id=eq.11 → 200
2026-12-26 07:16:12  STEP DELETE   삭제된 /restaurants/11 접근 → "찾을 수 없음" 빈 상태 (12-deleted-detail.png)
2026-12-26 07:16:12  STEP ROUTING  /no-such-page → Not Found 페이지 (13-not-found.png)
```
