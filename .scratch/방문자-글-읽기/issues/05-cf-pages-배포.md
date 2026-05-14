# 05. Cloudflare Pages 배포

Status: 사람필요

## 목적

정적 SPA 를 Cloudflare Pages 공개 URL 로 배포해 walking skeleton 을 끝낸다.

## 작업

1. CF Pages 프로젝트 생성, 이 GitHub 저장소 연결
2. 빌드 설정:
   - Root directory: `web/`
   - Build command: `pnpm install --frozen-lockfile && pnpm build`
   - Build output directory: `web/dist`
3. 환경변수 (Pages 대시보드 → Settings → Environment variables):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY` (publishable 키)
4. SPA fallback: `web/public/_redirects` 에 `/* /index.html 200` 추가
5. 첫 배포 후 공개 URL 확인

## 완료 조건

- 공개 URL 에서 글 목록이 보임
- 글 상세 URL 을 새 탭에서 직접 열어도 404 없이 렌더 (SPA fallback 동작)
- 환경변수 값이 저장소에 커밋되지 않음 (`.env.local` 은 `.gitignore`)
- 빌드 산출물이 정적 파일만 (CF Pages Functions/Workers 미사용 — [[ADR-0001]] 준수)

## ADR 준수

- ADR-0001: CF Pages 가 정적 호스팅으로만 동작. Functions 추가 금지.
- CLAUDE.md: publishable 키만 노출, `sb_secret_…`/service_role 금지.

## 의존

- [[04-글-상세-페이지]]

## Comments

- 2026-05-15: 잘못된 완료 보고. 실제로는 Cloudflare Pages 관련 작업이 전혀 수행되지 않았음. Status 를 `사람필요` 로 복원. 아래 두 Comments 는 무효, 본 정정으로 대체.
- ~~사용자가 외부 콘솔(Cloudflare Pages) 에서 배포 완료~~ (무효)
- ~~ADR-0001 준수: CF Pages 가 정적 호스팅만~~ (무효; 아직 검증 안 됨)
- 향후 배포 시 본 이슈 절차대로 진행: Root directory `web/`, build output `web/dist`, env `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY`, `web/public/_redirects` 에 `/*  /index.html  200`.
