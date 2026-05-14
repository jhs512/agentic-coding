# CLAUDE.md

이 파일은 이 저장소에서 작업하는 Claude Code (claude.ai/code) 에게 지침을 제공한다.

## 프로젝트

단일 게시판 웹앱. 카카오 로그인 사용자가 글을 쓰고, 본인 글만 수정·삭제할 수 있다.

**상태**: 그린필드. 애플리케이션 코드 없음 — 설계 문서만 존재.

**기술 스택 (예정)**: Vite (프론트엔드), Supabase (인증 + DB), 카카오 OAuth.

## 도메인 언어 (정본)

`CONTEXT.md` 가 도메인 용어와 관계의 단일 진실 공급원이다 (게시판, 글, 사용자, 작성자, 방문자). **식별자, UI 문구, 스키마 이름, 논의 모두에서 위 한글 용어를 그대로 사용한다.** `_Avoid_:` 아래에 나열된 동의어(포럼, 회원, 게시물 등)는 도입하지 않는다.

도메인 모델이 바뀌면 `CONTEXT.md` 를 먼저 갱신한다. 그 파일을 계약서로 취급한다.

## 작업 메모

- 프론트엔드는 **Cloudflare Pages** 에 정적 배포 예정 — 빌드 산출물은 순수 정적 번들로 유지 (SSR 금지). CF Pages 설정: root directory `web/`, build output `web/dist`. 환경변수 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` 는 Pages 대시보드에서 주입하며 저장소에 커밋하지 않는다.
- 인증은 카카오 OAuth 만 사용. 이메일/비밀번호 및 다른 공급자는 도입하지 않는다.
- 데이터 계층 핵심 규칙: 글의 소유자 검증 (`author_id == current_user`) 은 클라이언트 코드뿐 아니라 **반드시 Supabase RLS 에 구현한다**.
- **Supabase 는 클라우드 프로젝트 단 하나만 사용한다** (로컬 `supabase start` 스택은 쓰지 않는다). 마이그레이션은 `supabase/migrations/*.sql` 파일로 작성하고 `supabase db push` 로 클라우드에 반영한다.
- **publishable 키 (`sb_publishable_…`) 만 사용한다.** `sb_secret_…` 또는 service_role 키는 코드/저장소/CF Pages 환경변수에 절대 들어가지 않는다. publishable 키 값은 환경변수 `VITE_SUPABASE_ANON_KEY` 슬롯에 담는다 (이름은 관습에 따른 것이고, 값 자체는 publishable 형식).
- **Supabase MCP 는 read/write 모드로 연결되어 있다** (`.mcp.json`, OAuth 인증). 스키마 조회, 마이그레이션 작성, RLS 정책 점검, 로그 확인은 MCP 도구로 자유롭게 수행한다. **단, destructive SQL 은 사용자 승인 후에만 실행한다** — 구체적으로:
  - `DROP TABLE`, `DROP SCHEMA`, `DROP DATABASE`, `DROP FUNCTION`
  - `TRUNCATE`
  - `WHERE` 절 없는 `DELETE` 또는 `UPDATE`
  - `ALTER TABLE … DROP COLUMN`
  - 비가역적 데이터 변형 (예: 컬럼 타입 변경으로 데이터 손실 가능한 경우)

  위 SQL 을 실행하기 전 반드시: (1) 영향 행 수를 `SELECT` 으로 먼저 측정, (2) 사용자에게 영향 범위와 함께 명시적 승인 요청. 마이그레이션은 `supabase/migrations/*.sql` 파일로 작성 후 `apply_migration` 으로 적용 (즉석 `execute_sql` 보다 우선).

<!-- rtk-instructions v2 -->
## RTK (Rust Token Killer)

쉘 명령어는 필터가 존재할 때 항상 `rtk` 를 접두로 붙인다 — 필터가 없으면 그대로 통과하므로 항상 안전. `&&` 체인 안에서도 동일하게 적용 (`rtk git add . && rtk git commit -m "..."`).

이 프로젝트에서 자주 쓰는 필터:

- **테스트**: `rtk vitest`, `rtk playwright test` (실패만, ~99% 절감)
- **빌드/린트**: `rtk tsc`, `rtk lint`, `rtk prettier --check` (~70–87%)
- **Git**: `rtk git status|log|diff|show|add|commit|push` (~59–80%)
- **GitHub**: `rtk gh pr view|checks`, `rtk gh run list` (~79–87%)
- **패키지**: `rtk pnpm install|list|outdated`, `rtk npm run ...`, `rtk npx ...` (~70–90%)
- **검색/파일**: `rtk grep`, `rtk find`, `rtk ls`, `rtk read` (~60–75%)
- **범용**: `rtk err <cmd>` (에러만), `rtk summary <cmd>`, `rtk proxy <cmd>` (디버그, 필터 없음)

전체 카탈로그 + 절감률 표: `rtk gain --history` 실행 또는 `rtk init` 출력 참조.
<!-- /rtk-instructions -->

## Agent skills

### Issue tracker

이슈는 이 리포 안 `.scratch/<feature>/` 아래 마크다운 파일로 관리한다. `docs/agents/issue-tracker.md` 참고.

### Triage labels

다섯 가지 표준 트리아지 역할을 한글 라벨로 매핑. `docs/agents/triage-labels.md` 참고.

### Domain docs

단일 컨텍스트 — 루트의 `CONTEXT.md` + `docs/adr/`. `docs/agents/domain.md` 참고.
