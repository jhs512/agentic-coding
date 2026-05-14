# PRD: 카카오 로그인

## 목적

**방문자** 가 카카오 OAuth 로 인증해 **사용자** 가 되고, 세션이 새로고침을 넘어 유지되며, 로그아웃할 수 있다.

[[CONTEXT.md]] 의 도메인 전환: _"**방문자** 는 글을 읽기만 한다. 쓰려고 시도하는 순간 **사용자** 가 되어야 한다 (카카오 로그인)."_ — 이 슬라이스가 그 전환을 구현한다.

## 도메인 매핑 ([[CONTEXT.md]])

- **방문자**: 비로그인 상태. `supabase.auth.getSession()` 이 `null` 인 상태.
- **사용자**: Supabase `auth.users` row. 카카오 OAuth 콜백 후 발급된 세션을 가짐.
- **승격 흐름**: 방문자 → 카카오 동의 → Supabase Auth → 사용자 세션 발급.

## ADR 참조

- [[ADR-0001]]: 인증은 Supabase Auth 의 Kakao OAuth provider 가 담당. 자체 users 테이블·세션 발급 코드는 두지 않는다.

## 사용자 시나리오

1. **방문자** 가 `/` 헤더의 "카카오로 로그인" 버튼 클릭
2. Supabase 가 카카오 동의 화면으로 리다이렉트
3. 동의 완료 → Supabase 콜백 (`/auth/v1/callback` on `https://pgkpgkqkdquwgkmscdwl.supabase.co`)
4. Supabase 가 세션 발급 후 클라이언트의 `/auth/callback` 으로 리다이렉트
5. `AuthCallback.tsx` 가 `SIGNED_IN` 이벤트 감지 → `/` 로 이동
6. 헤더에 **사용자** 이름(없으면 이메일, 없으면 `사용자` fallback) + "로그아웃" 버튼 표시
7. "로그아웃" 클릭 → 다시 **방문자** 상태

## 비목표 (이번 슬라이스 밖)

- 글 쓰기/수정/삭제 — 다음 슬라이스 [[작성자-글-CRUD]] (아직 미생성)
- 이메일/비밀번호 로그인 또는 다른 OAuth provider (CLAUDE.md: "인증은 카카오 OAuth 만 사용")
- 프로필 편집, 닉네임 변경
- 탈퇴/계정 삭제

## 완료 정의

- 비로그인 방문자가 `/` 에서 카카오 로그인 → 동의 → `/` 로 복귀, 헤더에 사용자 정보 노출
- 로그인 후 새로고침해도 세션 유지 (`getSession()` 이 hydrate)
- "로그아웃" 클릭 → 세션 제거, 헤더가 다시 "카카오로 로그인" 버튼 노출
- localhost dev (`http://localhost:5173`) 와 CF Pages 공개 URL 둘 다에서 흐름 동작
- 사용자에게 노출되는 식별자 문구는 한글 ("로그인", "로그아웃", "사용자") — [[domain.md]] 의 어휘 일관 규칙

## 이슈 분해

1. [[01-kakao-developers-앱-등록]] — Kakao 개발자 콘솔 작업
2. [[02-supabase-auth-kakao-provider]] — Supabase 대시보드에서 provider 활성화
3. [[03-redirect-url-화이트리스트]] — Supabase Auth URL Configuration
4. [[04-클라이언트-oauth-흐름-검증]] — 기존 코드 (`useSession.ts`, `AuthCallback.tsx`, `PostList.tsx`) 정합성 확인
5. [[05-e2e-로그인-검증]] — 실제 카카오 계정으로 dev + 배포 환경 검증

## 의존

- 슬라이스 [[방문자-글-읽기]] 의 02 (Vite + Supabase 클라이언트 셋업) 완료 — 이미 완료
- Kakao Developers 계정
- Supabase 프로젝트 (이미 `pgkpgkqkdquwgkmscdwl` 사용 중)
