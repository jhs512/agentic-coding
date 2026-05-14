# 02. Supabase Auth Kakao provider 활성화

Status: 완료

## 목적

Supabase 대시보드에서 Kakao OAuth provider 를 켜고, [[01-kakao-developers-앱-등록]] 에서 받은 키를 입력한다.

## 작업 (Supabase 대시보드)

프로젝트 `pgkpgkqkdquwgkmscdwl` 의 대시보드 → Authentication → Providers → Kakao

1. "Enable Kakao provider" 토글 ON
2. **Kakao Rest API Key**: [[01-kakao-developers-앱-등록]] 의 REST API 키
3. **Kakao Client Secret**: [[01-kakao-developers-앱-등록]] 의 Client Secret
4. "Callback URL (for OAuth)" 가 `https://pgkpgkqkdquwgkmscdwl.supabase.co/auth/v1/callback` 인지 확인
5. Save

## 완료 조건

- Kakao provider 가 enabled 상태
- API 키 / Secret 이 입력됨
- Callback URL 이 Kakao 콘솔의 Redirect URI 와 정확히 일치

## CLAUDE.md 준수

- 키는 Supabase 대시보드에만 들어간다. 코드/저장소/CF Pages 환경변수 어디에도 들어가지 않는다.

## 의존

- [[01-kakao-developers-앱-등록]] (키 발급)

## Comments

- 2026-05-15: Supabase 대시보드의 Authentication → Providers → Kakao 활성화 + 키 입력 완료. 검증 증거: `auth.users` count = 1 (실제 카카오 OAuth 가 작동해 사용자가 발급됨). 키는 대시보드에만, 코드/저장소 어디에도 없음 (CLAUDE.md 정합).
