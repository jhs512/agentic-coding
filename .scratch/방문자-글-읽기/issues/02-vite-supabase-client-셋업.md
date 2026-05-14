# 02. Vite + React + Supabase 클라이언트 셋업

Status: 에이전트준비

## 목적

`web/` 에 정적 SPA 프로젝트 골격을 만들고 Supabase 클라이언트를 연결한다. 이 이슈는 화면 기능을 만들지 않는다 — 인프라만.

## 작업

1. `web/` 에 Vite + React + TypeScript 프로젝트 초기화 (pnpm 사용)
2. 의존성: `@supabase/supabase-js`, `react-router-dom`
3. `web/src/lib/supabase.ts`: `import.meta.env.VITE_SUPABASE_URL`, `import.meta.env.VITE_SUPABASE_ANON_KEY` 로 클라이언트 생성
4. `web/.env.local.example` 작성 (실제 키는 커밋 금지 — `.gitignore` 확인)
5. `web/.gitignore` 에 `.env.local`, `dist/`, `node_modules/` 포함
6. 빈 `App.tsx` 가 "Hello" 정도만 렌더

## 완료 조건

- `cd web && pnpm install && pnpm dev` 가 동작 (브라우저에서 "Hello" 보임)
- `cd web && pnpm build` 가 `web/dist` 정적 산출물 생성
- supabase 클라이언트 import 가 타입 에러 없이 동작 (`pnpm tsc --noEmit` 통과)

## CLAUDE.md 준수

- publishable 키만 사용 (`sb_publishable_…` 형식)
- `sb_secret_…` 또는 service_role 키는 코드/저장소/환경변수에 절대 금지

## 의존

- 없음 (병렬 진행 가능 — DB 와 무관)
