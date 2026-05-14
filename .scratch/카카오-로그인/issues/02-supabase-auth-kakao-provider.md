# 02. Supabase Auth Kakao provider 활성화

Status: 사람필요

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
