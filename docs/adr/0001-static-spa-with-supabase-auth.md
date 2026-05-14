# 정적 SPA + Supabase Auth(Kakao) + RLS, 백엔드 없음

요구사항이 단일 게시판 + 카카오 로그인 + 작성자만 수정/삭제로 작고 명확해서, 정적 SPA(Vite + React)를 **Cloudflare Pages** 에 배포하고 데이터/인증은 **Supabase 클라우드 프로젝트 하나**로 직통 처리한다. 카카오 로그인은 **Supabase Auth 의 Kakao OAuth provider** 가 담당하고, "작성자 본인만 수정·삭제" 같은 권한 규칙은 **Supabase RLS** 의 `auth.uid() = author_id` 정책 한 줄에 위임한다. 별도 백엔드 레이어(Workers/Hono/Express)는 두지 않는다.

## 고려한 대안

- **Workers + Kakao SDK 직접 + 자체 users 테이블**: OAuth 콜백 처리·세션 발급·권한 검사를 직접 짜야 함. 이 스코프에선 RLS 정책 한 줄로 끝나는 일을 수백 줄로 다시 만듦.
- **Supabase 를 DB 로만 쓰고 인증은 다른 서비스(Auth0/Clerk)**: 카카오 provider 가 1급 지원되지 않아 토큰 형식 변환이 추가됨. RLS 가 Supabase Auth 의 `auth.uid()` 를 전제하므로 통합 비용이 큼.

## 결과

- CF Pages 가 진짜로 정적 호스팅으로만 동작 (Functions/Workers 없음).
- 데이터·인증 보안 경계는 RLS 단 한 곳. 클라이언트 가드는 UX 용일 뿐, 신뢰 경계 아님.
- publishable 키만 브라우저에 노출. service_role 키는 어디에도 두지 않으며, 우회가 필요한 운영 작업은 Supabase Studio UI 에서만 수행.
- 추후 백엔드 분리 필요 시 OAuth 흐름·세션·RLS 정책을 모두 다시 설계해야 하므로, *되돌리기 어려운* 결정이다.
