# 01. Kakao Developers 앱 등록

Status: 완료

## 목적

Kakao Developers 콘솔에서 OAuth 용 앱을 만들고, Supabase Auth 와 연동할 키와 redirect URI 를 확보한다.

## 작업 (외부 시스템 — Kakao 콘솔에서 직접)

1. https://developers.kakao.com 로그인
2. "내 애플리케이션" → "애플리케이션 추가하기"
   - 앱 이름: 자유 (예: `단일 게시판`)
   - 사업자명: 자유
3. 앱 등록 후 "앱 키" 메뉴:
   - **REST API 키** 기록 (Supabase 에 입력)
4. "카카오 로그인" → "활성화 설정" → ON
5. "카카오 로그인" → "Redirect URI" 등록:
   - `https://pgkpgkqkdquwgkmscdwl.supabase.co/auth/v1/callback`
6. "보안" → "Client Secret" 생성 후 "활성화 상태: 사용함" 으로 변경, 값 기록
7. "동의항목":
   - 닉네임 — 필수 동의
   - 카카오계정(이메일) — 필수 동의 (없으면 fallback 으로 `사용자` 표시)

## 완료 조건

- REST API 키와 Client Secret 두 값 확보
- Redirect URI 가 Supabase 콜백 URL 로 등록됨
- 닉네임·이메일 동의항목 활성화

## 도메인

- 이 작업의 산출물 = **사용자** 가 카카오 계정으로 식별될 수 있게 하는 외부 신뢰 설정

## 의존

- 없음 (외부 작업, 다른 이슈와 병렬 가능)

## Comments

- 2026-05-15: 사용자가 Kakao Developers 콘솔에 앱 등록 + REST API 키 / Client Secret 발급 + Redirect URI 등록 + 동의항목 (닉네임/이메일) 활성화 완료. 발급된 키는 [[02-supabase-auth-kakao-provider]] 의 대시보드에만 입력되며 본 저장소에 절대 들어가지 않음.
