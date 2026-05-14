# 01. Supabase 글 테이블 + 읽기 RLS

Status: 완료

## 목적

도메인 **글** 을 담는 `posts` 테이블을 만들고, **방문자** (anon) 가 읽을 수 있게 RLS `select` 정책을 깐다. 쓰기 정책은 이번 슬라이스 밖.

## 작업

1. `supabase/migrations/0001_posts.sql` 작성:
   - `posts` 테이블 컬럼: `id` (uuid, pk), `author_id` (uuid, fk → `auth.users(id)`), `title` (text, not null), `body` (text, not null), `created_at` (timestamptz, default now()), `updated_at` (timestamptz, default now())
   - `posts` 에 RLS 활성화
   - 정책 1: `select` 는 `true` (anon + authenticated 모두 허용)
   - 인덱스: `created_at desc` (목록 정렬용)
2. Supabase MCP 의 `apply_migration` 으로 클라우드 반영
3. 시드 데이터 2–3건 삽입 (개발용, **글**, **작성자**, 작성일이 표시되는 것을 확인할 수 있게)

## 완료 조건

- Supabase 에서 `posts` 테이블이 존재하고 RLS 가 켜져 있음
- anon 키로 `select * from posts` 가 성공
- anon 키로 `insert into posts ...` 가 **실패** (쓰기 정책 없음)
- 시드 데이터가 보임

## 도메인 매핑 ([[CONTEXT.md]])

- 테이블 `posts` ↔ 도메인 **글**
- 컬럼 `author_id` ↔ 도메인 **작성자** (이번 슬라이스에서는 fk 만 두고 사용은 안 함)

## CLAUDE.md 준수

- destructive SQL 없음 (신규 테이블 + 정책만 생성)
- publishable 키 사용

## Comments

- 2026-05-15: `pgkpgkqkdquwgkmscdwl` (sb-2) 에 `apply_migration name=init` 으로 반영. 마이그레이션 버전 `20260514164119`. `posts` 테이블 + 4개 RLS 정책 + `posts_set_updated_at` 트리거 검증 완료.
- 시드 데이터는 카카오 로그인 슬라이스(다음) 로 보류 — `author_id` FK 가 `auth.users(id)` 라 실제 카카오 인증된 **사용자** 가 있어야 함. [[03-글-목록-페이지]] 는 빈 목록 상태로도 동작해야 하므로 진행 가능.

