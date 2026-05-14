# 03. Redirect URL 화이트리스트 등록

Status: 진행중

## 목적

Supabase Auth 가 OAuth 콜백 후 클라이언트로 다시 보낼 수 있도록, 허용된 redirect URL 목록을 등록한다. 로컬 개발과 CF Pages 공개 환경 둘 다 필요.

## 작업 (Supabase 대시보드)

프로젝트 `pgkpgkqkdquwgkmscdwl` → Authentication → URL Configuration

1. **Site URL**: CF Pages 공개 URL (예: `https://<프로젝트>.pages.dev`)
   - 아직 배포 전이면 임시로 `http://localhost:5173`
2. **Additional Redirect URLs**: 줄 단위로 추가
   - `http://localhost:5173/**`
   - `http://localhost:5173/auth/callback`
   - CF Pages 공개 URL + `/**`
   - CF Pages 공개 URL + `/auth/callback`

## 완료 조건

- 로컬과 배포 두 origin 의 `/auth/callback` 이 화이트리스트에 있음
- 로그인 시도가 "Redirect URL not allowed" 로 실패하지 않음

## 도메인 / ADR

- [[ADR-0001]]: 백엔드 없음 → 모든 redirect 가 정적 SPA origin 으로 돌아옴

## 의존

- [[02-supabase-auth-kakao-provider]]
- CF Pages 공개 URL 확정 시점 ([[방문자-글-읽기/05-cf-pages-배포]] 완료 후)

## Comments

- 2026-05-15: **로컬 부분만** 등록됨 (`http://localhost:5173/**`, `/auth/callback`). 부합 증거: 카카오 로그인 E2E 가 로컬에서 통과 ([[05-e2e-로그인-검증]]). CF Pages 공개 URL 등록은 [[방문자-글-읽기/05-cf-pages-배포]] 완료 후 진행. Status 는 그때까지 `진행중`.
