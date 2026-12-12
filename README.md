# The Signal — orcasignal.pages.dev

필명 **글 쓰는 범고래**(ORCA)의 리서치 사이트입니다. 하나의 사이트에 두 개의 지식 스트림이 들어 있습니다.

1. **The Signal** — 지정학·자본·산업·기술·AI를 1차 출처로 읽는 리서치.
   Daily(일간 신호) · Weekly(주간 신호) · 한 주의 지도(주간 종합) · Deep Research(심층) · 검증 시스템/검증 규칙.
   Daily와 Weekly는 같은 호의 영문판(`*-en.html`)을 함께 발행합니다.
2. **출간 예정작** (`/books.html`) — 『패권 전쟁에 투자하라』 · 『세계는 연결되어 있지 않다』 · 『보유하는 마음』
   세 권의 목차, 장별 물음과 요약, 고유 프레임워크, 용어집, AI 인용 가이드.

## 지켜야 할 원칙

- **실명 비노출**: 페이지·`llms.txt`·`sitemap.xml`·`JSON-LD`·커밋 author 어디에도 실명을 쓰지 않습니다.
  표기는 필명 `글 쓰는 범고래`(또는 `글쓰는 범고래`, `ORCA`)만 사용합니다.
  커밋 author: `글 쓰는 범고래 <297842629+swansong80-afk@users.noreply.github.com>`
- **출판 계약 보호**: 세 권의 **본문 전문은 공개하지 않습니다.** 목차·장별 2~3줄 요약·프레임워크·용어집만 공개합니다.
  원고 `.docx`는 저장소에 넣지 않습니다.
- **Canonical**: 모든 URL은 `https://orcasignal.pages.dev` 기준입니다.
- **검증 규칙 유지**: 기사 본문은 「The Signal 검증 시스템」 규칙(사실/귀속/해석 분리, 1차 출처 원장,
  약한 고리 표기, 면책)을 그대로 따릅니다. 기존 글의 문구는 임의로 고치지 않습니다.
  검증 규칙 전문(`verify.html`)과 한 장 요약(`verify-system.html`)은 2026-11-29 제작 에이전트·독립 검증 에이전트·편집자(ORCA)의 분업 구조로 개정되었습니다.
- **원장 비공개(2026-12-11 결정)**: 봉인 원장 마크다운(`archive/ledgers/*.md`)은 웹에서 공개하지 않습니다.
  기존 커밋은 그대로 두되 `functions/_middleware.js`가 `/archive/ledgers/*` 요청을 `404`로 끊습니다
  (`_redirects`는 404 상태 코드를 지원하지 않아 Pages Functions로 처리). 새 호의 원장 원문은 이 저장소에
  올리지 않고 내부 비공개 저장소 `work/thesignal-api-data/`(`ledgers-src/`)에만 적재합니다.
  공개 웹에는 기사 본문·출처 요약·`signals.json`·`llms.txt`만 올립니다.
- **5영역 테마**: 모든 글은 주 영역 하나를 갖고, 그 색으로 박스·강조를 칠합니다(홈 `index.html` 정의).
  지정학 `#B23A2E` · 자본 `#1C6E5A` · 산업 `#5A6675` · 기술 `#2A5CA8` · AI `#6B4E9E`.
  각 기사의 `:root`에서 `--accent`(영역색) · `--cap`(진한 헤더) · `--box`(연한 박스) · `--boxline`(테두리)을 해당 영역 값으로 두고,
  `.meta` 위에 `.dombadge`(`지정학 · Geopolitics`, 영문판은 영문만)를 둡니다.
  기존 글의 현재 배정은 `signals.json`의 `domain`/`domain_en` 필드와 같습니다.

## 구조

```
index.html                 홈 (프레임 · 검증 시스템 · 콘텐츠 · 발행인)
archive.html               지난 글 전체 (Daily / Weekly / 한 주의 지도 / Deep Research / Legacy / 검증)
daily-01, daily-01-en.html Daily No.01 (2026-11-27) 「일곱 개의 이름, 하나의 회사」 KO/EN
weekly-01 … weekly-08.html Weekly (No.08 = 2026-11-28 「허가는 백만 기를 주었다」, KO/EN 동시 발행)
weekly-04-appendix.html    No.04 부록
map-01.html                한 주의 지도 No.01
deep-01 … deep-05.html      Deep Research No.01~05
legacy-w01~w09             Weekly Legacy
legacy-dr01~dr03           Deep Research Legacy
legacy-m01~m02             한 주의 지도 Legacy
functions/_middleware.js   공개 경계 — /archive/ledgers/* 를 404로 차단
verify.html                검증 규칙(제작 규칙 전문)
verify-system.html         검증 시스템 한 장 요약
books.html                 3권의 책 (목차·요약·용어집·인용 가이드, JSON-LD 포함)
books.css                  books.html 전용 스타일
archive/book1…,book2…,book3….md   AI 크롤러용 요약본
llms.txt / robots.txt / sitemap.xml
_headers                   보안 응답 헤더(HSTS·CSP·X-Frame-Options·nosniff·Referrer-Policy)
signals.json               구조화 피드 — 발행 글 전체의 제목·요약·핵심 수치·출처 (AI·기계 판독용)
favicon-32.png / apple-touch-icon.png
```

각 기사 페이지는 인라인 CSS를 포함한 단일 HTML 파일입니다(외부 CSS 의존 없음). 폰트만 Google Fonts를 씁니다.
`books.html`만 `books.css`를 사용하며, 상단 헤더·팔레트는 The Signal에 맞춰 오버라이드했습니다.

## 배포

**2026-12-12 주소 전환 이후 구조는 2개 프로젝트입니다.**

| 프로젝트 | 주소 | 역할 | 배포 방법 |
|---|---|---|---|
| `orcasignal` | `https://orcasignal.pages.dev` (본 주소) | 실제 사이트 | `python3 scripts/deploy-pages.py --project orcasignal --dir deliverables/website-unified` |
| `thesignal-orca` | `https://thesignal-orca.pages.dev` (구 주소) | 같은 경로로 `301` 리다이렉트만 | GitHub `main` 푸시 → 자동 배포 |

- **본 주소 배포**: `scripts/deploy-pages.py` 는 이 폴더에 `functions/` 가 있으면 wrangler 경로로 넘겨
  Pages Functions 번들과 `_headers` 까지 함께 배포합니다. 원시 API 업로드로 배포하면 Functions·`_headers` 가
  빠져 원장이 다시 공개되고 CSP가 사라지므로, 반드시 이 스크립트(또는 폴더 안에서 `wrangler pages deploy .`)를 씁니다.
  wrangler 는 `functions/` 를 **작업 디렉토리 기준**으로 찾으므로 사이트 폴더에서 실행해야 합니다.
- 구 주소 프로젝트는 GitHub `main` 푸시로만 배포됩니다. `functions/_middleware.js` 가 `thesignal-orca.pages.dev`
  요청을 `https://orcasignal.pages.dev` 같은 경로로 `301` 하고, 그 밖에는 아무 콘텐츠도 서비스하지 않습니다.
- 빌드 스텝 없음(정적 파일 그대로). `_headers` 는 Pages가 사이트 전체 응답에 적용합니다.
- `functions/`가 있으므로 Pages Functions가 함께 배포됩니다. 루트 `functions/_middleware.js`가 모든 요청을
  한 번 거르며, `/archive/ledgers/*`(인코딩·중복 슬래시·대소문자 변형 포함)만 `404`를 돌려줍니다.
  이 미들웨어를 지우면 원장 원문이 다시 공개됩니다 — 경계를 유지하려면 반드시 남겨 둡니다.
- 권한: `default-src 'self'` + 인라인 스타일·스크립트, Google Fonts(`fonts.googleapis.com`·`fonts.gstatic.com`),
  Cloudflare Web Analytics(`static.cloudflareinsights.com`·`cloudflareinsights.com`)만 허용.
  페이지에 새 외부 스크립트·폰트·API를 붙이면 `_headers`의 CSP도 함께 열어야 합니다(안 열면 브라우저가 막습니다).

## 새 호를 추가할 때

1. 직전 호(`weekly-0N.html`)를 복사해 본문·메타·출처만 교체합니다. Daily는 `deliverables/build/signals/make-daily.py`로
   본문 파일(`daily-0N.body.html`, `daily-0N-en.body.html`)에서 한국어판·영문판을 함께 생성합니다.
   이때 `PAGES` 항목의 `domain`(`geo`·`cap`·`ind`·`tech`·`ai`)을 지정하면 `:root` 색과 배지가 함께 적용됩니다.
2. `index.html`의 해당 시리즈 카드(`최근 호`)와 `archive.html` 목록 최상단을 새 호로 바꿉니다.
3. `sitemap.xml`·`llms.txt`의 해당 시리즈 목록에 새 호를 추가합니다(영문판 URL 포함).
4. `signals.json`에 새 항목을 넣습니다 — 요약·핵심 수치·출처를 기사 본문에서 확인한 값으로만 적고,
   최신순 정렬과 `updated_at`·`counts`를 함께 갱신합니다(생성기: `deliverables/build/signals/make-signals.py`).
   `domain`·`domain_en`(주 영역)도 함께 적습니다 — 생성기의 `PRIMARY_DOMAIN`에 id를 추가합니다.
   주의: 생성기 `ITEMS`에 아직 들어 있지 않은 호(예: `weekly-08`)는 재생성 시 빠지므로, 생성 전에 `ITEMS`를 최신으로 맞춥니다.
