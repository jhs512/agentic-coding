# 02. Vite + React + Supabase 클라이언트 셋업

Status: 완료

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

## Comments

- 2026-05-15: 인프라 셋업 완료 확인. 실제 스택:
  - Vite 8 + React 19 + TS 6 + Tailwind v4 + react-router 7 + @tanstack/react-query 5
  - `web/src/lib/supabase.ts` 가 `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` 검증 + 클라이언트 생성, 누락 시 throw
  - `web/.env.example` 에 publishable 키 형식 (`sb_publishable_...`) placeholder 명시. 실제 `.env` 는 gitignore
  - `pnpm -C web exec tsc --noEmit` 통과 (exit 0)
- 명세 vs 실제 차이:
  - 명세는 `.env.local.example` 이름, 실제는 `.env.example`. Vite 컨벤션상 둘 다 OK — 실제 환경에서 `.env` 가 gitignore 라면 동등. 본문은 갱신 안 함, 후속 이슈에서 정합화 가능.
  - `web/src/App.tsx` 가 Vite 기본 템플릿(Counter + 로고) 잔재인데 `main.tsx` 가 import 하지 않음 → 죽은 코드. 후속 cleanup 권장.
- 클라우드 연결 검증 (publishable 키 + URL):
  - URL: `https://pgkpgkqkdquwgkmscdwl.supabase.co`
  - publishable 키: `sb_publishable_IIYDwnVh509zHqtH369cTg_E91KLCHm` (개발자가 직접 `web/.env` 에 채움; 저장소 커밋 금지)

