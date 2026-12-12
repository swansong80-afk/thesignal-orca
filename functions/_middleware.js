// The Signal — 공개 경계 미들웨어 (Cloudflare Pages Functions)
//
// 2026-12-11 대표 결정(하이브리드): 기존 원장 마크다운은 저장소 커밋을 유지하되
// 웹에서는 읽을 수 없게 막는다. 새 호의 원장 원문은 공개 저장소에 올리지 않고
// 내부 비공개 저장소(work/thesignal-api-data/)에만 쌓는다.
//
// Cloudflare Pages `_redirects`는 404 상태 코드를 지원하지 않는다(301/302/303/307/308/200만 가능).
// 그래서 `/archive/ledgers/*` 요청을 이 미들웨어에서 404로 끊는다.
//
// 우회 경로 처리: 퍼센트 인코딩(`%2F`, `%2E`), 중복 슬래시(`//`), 대소문자,
// 점 세그먼트(`.`/`..`)를 정규화한 뒤 검사한다.

// 2026-12-12 주소 전환: 구 주소(thesignal-orca.pages.dev)로 들어온 요청은
// 새 주소(orcasignal.pages.dev) 같은 경로로 301한다. 새 주소에서는 그대로 통과한다.
// 프리뷰 배포(*.thesignal-orca.pages.dev 등)는 정확히 일치하지 않으므로 리다이렉트하지 않는다.
const OLD_HOST = "thesignal-orca.pages.dev";
const NEW_HOST = "orcasignal.pages.dev";

const BLOCKED = "/archive/ledgers";

const NOT_FOUND_HTML = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>404 — The Signal</title>
<style>
:root{--ink:#1a1a1a;--sub:#5b6470;--line:#d9dee4;--bg:#fbfaf8;--accent:#B23A2E}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;line-height:1.7}
main{max-width:640px;margin:0 auto;padding:18vh 24px 96px}
.kicker{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--accent);font-weight:700}
h1{font-size:clamp(26px,5vw,34px);line-height:1.3;margin:14px 0 12px;letter-spacing:-.02em}
p{color:var(--sub);margin:0 0 10px;font-size:16px}
p.en{font-size:14px;margin-top:18px;padding-top:18px;border-top:1px solid var(--line)}
a{color:var(--accent);text-decoration:none;font-weight:600;border-bottom:1px solid rgba(178,58,46,.35)}
nav{margin-top:26px;font-size:15px}
nav a{margin-right:18px}
</style>
</head>
<body>
<main>
<div class="kicker">The Signal</div>
<h1>이 원장은 공개되지 않습니다.</h1>
<p>요청하신 원장 문서는 <strong>구독자용 검증 원장</strong>으로, 웹에서는 공개하지 않습니다.
기사 본문과 출처 요약은 발행본에서 그대로 읽으실 수 있습니다.</p>
<p class="en">This ledger document is not publicly available. The article and its source summary are published in full.</p>
<nav>
<a href="/">홈 · Home</a>
<a href="/archive.html">지난 글 · Archive</a>
<a href="/verify-system.html">검증 시스템 · Verification</a>
</nav>
</main>
</body>
</html>
`;

function normalizePath(pathname) {
  let p = pathname;
  // 이중 인코딩(%252F)까지 두어 번 풀어 본다.
  for (let i = 0; i < 3; i += 1) {
    let decoded;
    try {
      decoded = decodeURIComponent(p);
    } catch {
      break;
    }
    if (decoded === p) break;
    p = decoded;
  }
  p = p.replace(/\\/g, "/");
  const parts = [];
  for (const seg of p.split("/")) {
    if (seg === "" || seg === ".") continue;
    if (seg === "..") {
      parts.pop();
      continue;
    }
    parts.push(seg);
  }
  return "/" + parts.join("/").toLowerCase();
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const path = normalizePath(url.pathname);

  // 1) 구 주소 → 새 주소 301 (원장 경로 포함: 새 주소에서 아래 404 규칙이 적용된다)
  if (url.hostname === OLD_HOST) {
    return Response.redirect(`https://${NEW_HOST}${url.pathname}${url.search}`, 301);
  }

  if (path === BLOCKED || path.startsWith(BLOCKED + "/")) {
    return new Response(NOT_FOUND_HTML, {
      status: 404,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "x-robots-tag": "noindex, nofollow",
        "cache-control": "public, max-age=300",
      },
    });
  }

  return context.next();
}
