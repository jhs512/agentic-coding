# 단일 게시판

카카오로 로그인한 **사용자** 가 **글** 을 쓰고, 본인이 쓴 글만 수정·삭제할 수 있는 단일 공용 **게시판** 웹앱.

기술 스택: Vite + React + TS + Tailwind 정적 SPA · Cloudflare Pages 호스팅 · Supabase (Auth + Postgres + RLS). 자세한 결정은 `docs/adr/0001-static-spa-with-supabase-auth.md`.

## 어디서 무엇을 보나

| 종류                  | 위치                                  | 역할                                                                              |
| --------------------- | ------------------------------------- | --------------------------------------------------------------------------------- |
| 도메인 정본 (계약)    | [`CONTEXT.md`](./CONTEXT.md)          | 게시판/글/사용자/작성자/방문자 정의. 식별자·UI·스키마 모두 이 어휘를 따른다.       |
| 아키텍처 결정 (기록)  | [`docs/adr/`](./docs/adr/)            | 한 번 결정되면 추가만 (ADR-0001: 정적 SPA + Supabase + RLS, 백엔드 없음).         |
| 에이전트 작업 규약    | [`docs/agents/`](./docs/agents/)      | 이슈 트래커·트리아지 라벨·도메인 문서 소비 규칙. 스킬과 AI 가 따른다.              |
| 진행 중 작업          | [`.scratch/`](./.scratch/)            | 기능별 PRD + 이슈 (예: `.scratch/방문자-글-읽기/`, `.scratch/카카오-로그인/`).     |
| AI 지침               | [`CLAUDE.md`](./CLAUDE.md)            | Claude Code 가 이 리포에서 작업할 때 우선 읽는 파일.                              |

## 개발

```bash
# 클라이언트 (Vite dev 서버, http://localhost:5173)
pnpm -C web install
cp web/.env.example web/.env   # 실제 publishable 키 입력
pnpm -C web dev
```

Supabase 클라우드 프로젝트는 **단 하나만** 사용한다 (`CLAUDE.md` 참조). 마이그레이션은 `supabase/migrations/*.sql` 파일로 작성하고 Supabase MCP `apply_migration` 으로 반영. publishable 키 (`sb_publishable_…`) 만 사용하며, `sb_secret_…` 또는 service_role 키는 어디에도 두지 않는다.

## 툴

- Vite
- Supabase
- Claude Code
  - Context Mode
  - RTK
  - graphify
  - mattpocock skills
