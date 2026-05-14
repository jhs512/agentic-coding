# 04. 클라이언트 OAuth 흐름 검증

Status: 완료

## 목적

이미 작성된 클라이언트 코드 — `useSession.ts`, `AuthCallback.tsx`, `PostList.tsx` 헤더 — 가 PRD 의 사용자 시나리오를 정확히 수행하는지 코드 레벨로 점검한다. 외부 시스템 설정([[01]]–[[03]]) 이 끝나기 전이라도 코드 검토는 진행 가능.

## 점검 체크리스트

1. **`web/src/lib/useSession.ts`**
   - `getSession()` 으로 초기 hydrate, `onAuthStateChange` 로 변경 구독 ✅ (확인됨)
   - `signInWithKakao()` 가 `redirectTo: ${window.location.origin}/auth/callback` 으로 호출 ✅
   - `signOut()` ✅
2. **`web/src/routes/AuthCallback.tsx`**
   - `SIGNED_IN` 이벤트 → `/` 로 navigate ✅
   - `INITIAL_SESSION && !session` (직접 진입 등 비정상) → `/` 로 navigate ✅
3. **`web/src/routes/PostList.tsx`** 헤더
   - 비로그인: "카카오로 로그인" 버튼 ✅
   - 로그인: `displayName` (name → preferred_username → email → `사용자`) + 로그아웃 + 글쓰기 ✅
4. **도메인 어휘 점검** ([[domain.md]])
   - UI 문구: "게시판", "글쓰기", "로그아웃", "사용자" (fallback) — 한글 정본 따름 ✅
   - 변수명 `user`, `session` — 외부 라이브러리(supabase-js) 의 식별자라 영문 유지 OK

## 완료 조건

- 코드와 PRD 의 사용자 시나리오 항목이 1:1 대응 (위 체크리스트 모두 ✅)
- 누락된 동작 발견 시 본 이슈에 `## Comments` 로 추가, 후속 패치 이슈 작성

## 의존

- 없음 (코드 정합성만 보므로 외부 설정 의존 없음)

## Comments

- 2026-05-15: 본문 체크리스트 4개 항목 모두 ✅. 실제 OAuth 동작 검증은 외부 설정 의존 → [[05-e2e-로그인-검증]] 에서 사람 손으로 수행.
