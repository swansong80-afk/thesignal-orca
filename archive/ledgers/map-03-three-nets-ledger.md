# 한 주의 지도 No.03 — 1차 출처 원장 (Ledger)

- **슬러그**: `map-03` / `map-03-en`
- **제목(KO)**: 세 개의 안전장치가 같은 주에 시험대에 올랐다 — 담보, 암호, 그리고 내부통제
- **제목(EN)**: Three Safety Nets, One Week — Collateral, Cryptography, and Internal Control
- **주 영역**: 자본 (Capital) `#1C6E5A`
- **발행일**: 2026-12-05 (KST) / 기준 시점: 2026-12-05 09:30 KST
- **봉인 시각**: 2026-12-05 10:55 KST
- **인출일**: 아래 URL은 2026-12-05(KST)에 직접 열어 확인했다. `F` = 원문 대조 완료, `U` = 미확인·발표 예정.
- **작성**: 제작 에이전트 (글 쓰는 범고래 / ORCA)
- **규칙**: 본문은 이 원장의 F 항목만 사실로 쓴다. F가 아닌 것은 해석(I) 또는 미확인(U)으로 표시한다. 실명 비노출.
- **연결**: 이 지도는 이번 주 발행된 세 글을 잇는다 — Daily No.02(`daily-02-ledger.md`), Daily No.03(`daily-03-ledger.md`), Weekly No.09(`weekly-09-nt10q-ledger.md`). 세 원장의 F 번호를 그대로 인용하고, 이 지도에서 새로 확인한 것만 `M-` 번호로 붙인다.

> 표기: 금액은 달러. `$1B` = 10억 달러. 시각은 명시하지 않으면 한국시간(KST). 주식·지수는 2026-12-04(금) 종가, 암호화폐는 2026-12-05 오전 시세.
>
> **주요 날짜(한국어·영문 병기)**: 11월 27일/November 27 · 11월 30일/November 30(월말·국채 결제) · 12월 2일/December 2(성명) · 12월 3일/December 3(청문회·비트코인 −12%) · 12월 4일/December 4(10-Q 지연·종가) · 12월 5일/December 5(발행) · 12월 8~9일/December 8–9(FOMC) · 12월 9일/December 9(10-Q 유예 마지막 날) · 12월 15일/December 15(법인세 예납) · 12월 17일/December 17(럿닉 청문회) · 11월 17일/November 17(엔비디아 실적) · 11월 23일/November 23(복귀·제재).

---

## A. 축 1 — 담보 (Daily No.02)

**M-01** 뉴욕 연은 상설 레포 창구(SRF, Standing Repo Facility — 연준이 은행에 하루~며칠 짜리로 현금을 빌려주고 담보를 받는 창구)의 11월 27일·11월 30일 이틀 집행액 합계는 **$64,818,000,000**이다(11/27 $23.150B + 11/30 $41.668B).
- tier: primary(FRBNY 집행 결과) / daily-02 원장 F-01·F-02·F-04
- url: https://markets.newyorkfed.org/api/rp/all/all/results/last/12.json

**M-02** 11월 30일(월) 집행 $41.668B의 담보 구성은 국채 $8.216B(19.7%), **MBS $33.451B(80.3%)**, 기관채 $0.001B다. 같은 날 오전 회차만 보면 MBS가 $20.0B로 80.8%다.
- tier: primary / daily-02 원장 F-02
- 확인: 33.451 / 41.668 = 0.80277

**M-03** SRF의 최저입찰금리(연준이 부르는 값)는 **4.00%**이고, 11월 30일 SOFR(하루짜리 달러 조달금리)은 **4.03%**, EFFR은 3.89%였다. 즉 시장 금리가 연준 창구 금리를 웃돌 때 은행이 그 창구로 갔다.
- tier: primary / daily-02 원장 F-05·F-30·F-31
- url: https://fred.stlouisfed.org/series/SOFR

**M-04** 지급준비금은 2026-07-15 $3,143B에서 2026-11-25 $2,964B로 **−$179B** 줄었다. 같은 기간 재무부 일반계정(TGA)은 10월 28일 $999.7B에서 11월 25일 $902.0B로 내려왔다.
- tier: primary(H.4.1/FRED) / daily-02 원장 F-09·F-14·F-15
- url: https://fred.stlouisfed.org/series/WRESBAL

**M-05** 2025-12-31 SRF 집행은 $74.600B였고, 11월 30일의 $41.668B는 그 이후 최대 일일 집행이다. 2026년 10월 30일 집행은 $0이었다.
- tier: primary(FRED `RPONTTLD`) / daily-02 원장 F-07·F-08
- url: https://fred.stlouisfed.org/series/RPONTTLD

**M-06** 다음 FOMC는 **2026-12-08~09**(경제전망 요약 포함)이다.
- tier: primary(Board) / daily-02 원장 F-28
- url: https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm

---

## B. 축 2 — 암호 (Daily No.03)

**M-07** 2026-12-02, 백악관 국가사이버국장실(ONCD)·NSA·CISA가 공동성명을 냈다. 핵심 문장: `"Our current assessment, in consultation with these technology companies, is that recent SI advances do not present an immediate and widespread threat to that cryptography."` 어느 암호 체계가 영향을 받았는지는 명시하지 않았다.
- tier: primary / daily-03 원장 F-01·F-03
- url: https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities

**M-08** 2026-12-02 기업 공동성명은 **54단어**였고, 게시본에 따라 서명자가 8개사(OpenAI·Google 게시본)와 9개사(Anthropic 게시본)로 갈렸다. 날짜·의무·기술적 주장은 없다.
- tier: primary / daily-03 원장 F-22·F-23·F-24·F-25
- url: https://openai.com/index/joint-statement-post-quantum-cryptography/

**M-09** 2026-12-03 비트코인은 장중 $50,910.18까지 밀리며 12% 하락했고(코인메트릭스, CNBC 인용), 전 세계 암호화폐 시가총액이 $2조 아래로 내려갔다.
- tier: secondary / daily-03 원장 F-30·F-31
- url: https://www.cnbc.com/2026/12/03/bitcoin-btc-crypto-quantum-security-risks.html

**M-10** 2026-12-03, 비트코인 개발자 9명이 "양자내성 서명을 최우선 과제로 삼는다"는 공동성명을 냈고, **2027년 1월 말까지 초안**을 내겠다고 밝혔다. 원문: `"We are not aware of any concrete attacks, and have no non-public information, but feel the time to act is now."`
- tier: primary(성명) / daily-03 원장 F-45
- url: https://news.bitcoin.com/technology/9-bitcoin-developers-make-joint-statement-prioritizing-quantum-defense/

**M-11** 2026-12-04 비트코인 종가 **$45,038.94**(UTC 일봉), 이더리움 **$1,417.01**. 12월 2일 종가(비트코인 $58,868, 이더리움 $1,645)와 비교하면 각각 **−23.5%**, **−13.9%**다. 12월 3일 종가 대비로는 비트코인 −14.6%.
- tier: secondary(거래소 집계, Yahoo Finance 차트 API)
- url: https://finance.yahoo.com/quote/BTC-USD/
- url: https://finance.yahoo.com/quote/ETH-USD/
- 확인: 45,038.94 / 58,867.99 − 1 = −23.5% · 1,417.01 / 1,645.02 − 1 = −13.9%

**M-12** 2026-12-05 09:30경 비트코인은 **$44,598.5**로, 12월 3일 종가($52,760.89)보다 **−15.5%** 낮다.
- tier: secondary(Yahoo Finance 현재가)
- url: 위 M-11

---

## C. 축 3 — 내부통제 (Weekly No.09)

**M-13** 2026-12-04, 엔비디아가 10-Q 대신 **NT 10-Q(Form 12b-25, 늦은 제출 신고서)**를 냈다. 대상 기간은 2026-10-25 종료 분기, 서명자는 Colette M. Kress(CFO).
- tier: primary / weekly-09 원장 F-01
- url: https://www.sec.gov/Archives/edgar/data/1045810/000104581026000095/q3fy27nt10-q.htm

**M-14** 회사는 이 신고서에서 **내부통제(ICFR) 중대 취약점**을 인정했다. 핵심 문장: `"senior management failed to set an appropriate tone at the top"` / `"Senior management failed to report their relationships as required by NVIDIA's Code of Conduct and Conflict of Interest Policy."`
- tier: primary / weekly-09 원장 F-05

**M-15** 2026-12-03 이사회는 FY2026 10-K의 경영진 내부통제 결론, PwC의 내부통제 관련 의견, FY2026 10-K와 FY2027 1·2분기 10-Q의 공시통제 결론을 **"더는 신뢰할 수 없다"**고 결정했다. 다만 `"did not result in a misstatement of NVIDIA's previously issued historical consolidated financial statements"`라고 밝혔다.
- tier: primary / weekly-09 원장 F-08·F-09

**M-16** 같은 신고서는 **대만에서의 통제 품목 선적**을 미국 규정 준수 관점에서 재평가 중이고, 의회 청문회 이후 공시를 재검토 중이라고 적었다. 대상·규모·금액은 공개되지 않았다.
- tier: primary / weekly-09 원장 F-11

**M-17** 2026-12-04 NVDA 종가 **$138.81(−7.81%)**, 거래량 334,956,173주, 52주 최고 $243.37 대비 **−43.0%**.
- tier: secondary / weekly-09 원장 F-46·F-47

**M-18** 2026-12-04 S&P 500 **7,297.07(−1.47%)**, 나스닥 종합 **24,186.78(−2.37%)**, VIX **21.67**(전일 18.46), 미국 10년물 금리 **5.022%**.
- tier: secondary(시장 데이터, Yahoo Finance)
- url: https://finance.yahoo.com/quote/%5EGSPC/
- 확인: 7,297.07 / 7,405.98 − 1 = −1.47% · 24,186.78 / 24,773.02 − 1 = −2.37%

**M-19** 2026-12-04, 월스트리트저널 보도로 OpenAI의 연환산 매출이 약 **$500억**으로 내부 4분기 목표보다 약 **20%** 낮다는 사실이 전해졌고, 같은 날 네오클라우드·반도체 주가가 함께 밀렸다.
- tier: secondary(WSJ, CNBC 전재) / weekly-09 원장 F-51
- url: https://www.cnbc.com/2026/12/04/openai-revenue-target-wsj.html

---

## D. 이 지도가 새로 확인한 것 — 네 번째 축: 허가

**M-20** 2026-12-01, 젠슨 황은 하원 외교위·중국특위 비공개 진술(약 12시간)에 나왔다. 2026-12-03에는 상원 은행위 공개 청문회 `"Protecting America's AI Advantage: Oversight of U.S. Export Controls"`에 증인으로 나왔다.
- tier: primary(위원회) / weekly-09 원장 F-27·F-31
- url: https://www.banking.senate.gov/hearings/protecting-americas-ai-advantage-oversight-of-us-export-controls

**M-21** 2026-12-03, 상원 은행위는 럿닉 상무장관에 대한 **소환장 발부를 가결**했고, 그는 **12월 17일 공개 청문회**에 나오기로 했다. 상원 상무위 간사 Cantwell은 은행위·상무위 **합동 청문회**를 요청했다.
- tier: secondary / primary(서한) / weekly-09 원장 F-39·F-40·F-41
- url: https://www.commerce.senate.gov/press/dem/release/cantwell-requests-senate-banking-commerce-committees-jointly-convene-public-hearing-with-commerce-secretary-lutnick-on-december-17/

**M-22** 2026-11-23, 미국 정부는 메가스피드와 알리바바 자회사 Apex를 제재(블랙리스트) 대상에 올렸다. 로이터가 검토한 내부 문서에는 대중국 수출통제 대상 엔비디아 하드웨어 계약 **$13.3B**이 기록돼 있었으나, 그 문서들은 **최종 사용자나 칩의 중국 도달 여부를 보여주지 않는다**.
- tier: secondary(로이터, 스트레이츠타임스 전재) / weekly-09 원장 F-44
- url: https://www.straitstimes.com/business/megaspeed-records-reveal-us13-billion-in-nvidia-deals-with-alibaba-unit-inspur-linked-supplier

**M-23** 엔비디아의 3분기(2026-10-25 종료) 매출은 **$115,844M(+103%)**, 데이터센터 **$107.6B(+110%)**, 4분기 전망 **$130.0B ±3%**이며 **중국 데이터센터 컴퓨트 매출은 전망에서 제외**했다.
- tier: primary / weekly-09 원장 F-15·F-16

**M-24** 9개월 현금흐름: 영업활동 $122,675M, 지분증권 매입 $58,100M, 자사주 매입 $61,166M, 배당 $12,316M, 채무 발행 $24,896M. 잉여현금흐름 $113,672M.
- tier: primary / weekly-09 원장 F-20·F-21

---

## E. 겹쳐 보기 — 세 축의 공통 구조 (해석)

**M-25** 세 사건은 서로 다른 시장에서 일어났지만 같은 질문을 공유한다. **"무엇이 이 약속을 보증하는가."** 담보는 레포의 약속을, 암호는 서명의 약속을, 내부통제는 재무제표의 약속을 보증한다. 이번 주에 세 보증의 값이 동시에 다시 매겨졌다.
- tier: 해석(이 지도의 프레임). 사실 근거는 M-01~M-19.

**M-26** 세 축 모두 **"보증의 공급자"가 바뀌는 장면**을 보여준다. 담보: 은행이 시장 대신 연준 창구를 골랐다. 암호: 기업 성명(F-22)과 정부 성명(F-09)이 보증의 자리를 나눠 가졌고, 비트코인은 자기 보증을 스스로 마련하겠다고 1월 초안을 예고했다(M-10). 내부통제: 감사인의 보증이 철회된 자리에(M-15) 정치적 보증(11/23 이사회 결정, weekly-09 원장 F-23)이 들어왔다.
- tier: 해석. 각 문장의 사실 근거는 괄호 안 원장 항목.

**M-27** 이번 주 세 축에서 공통으로 나타난 **가격 신호**: VIX 18.46→21.67, 10년물 5.022%, S&P −1.47%, 나스닥 −2.37%, 비트코인 이틀 −23.5%, NVDA 하루 −7.81%. 모두 '위험 자산의 가격'이 아니라 '위험을 재는 자의 가격'이 움직인 주였다는 해석은 우리 판단이다.
- tier: 사실(M-11·M-17·M-18) + 해석

**M-28** 2026-12-15은 미국 캘린더연도 법인의 4회차 법인세 예납 기한일이다. 연말 결제와 겹치는 시기라는 서술의 근거이며, 금액은 이 지도에서 다루지 않는다.
- tier: primary(IRS Publication 509) / daily-02 원장 F-45
- url: https://www.irs.gov/publications/p509

**M-29** 이 지도가 본문에서 링크한 추가 URL(모두 2026-12-05 HTTP 200 확인): 엔비디아 3분기 보도자료 `https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27pr.htm`, 복귀 보도자료 `https://www.sec.gov/Archives/edgar/data/1045810/000104581026000090/nov23pressrelease.htm`, 연준 H.4.1 `https://www.federalreserve.gov/releases/h41/current/`, FRBNY SOFR API `https://markets.newyorkfed.org/api/rates/secured/sofr/last/12.json`, Anthropic 게시본 `https://www.anthropic.com/news/joint-statement-post-quantum-cryptography`, CNBC 럿닉(12/02) `https://www.cnbc.com/2026/12/02/howard-lutnick-nvidia-china-senate-banking.html`, Yahoo NVDA `https://finance.yahoo.com/quote/NVDA/`.
- tier: primary/secondary 구분은 해당 F·M 항목을 따른다.

---

## F. 본문에 쓰는 핵심 산술 (검산 완료)

| 항목 | 계산 | 결과 |
|---|---|---|
| SRF 이틀 합계 | 23.150 + 41.668 | **$64.8B** |
| 11/30 MBS 비중 | 33.451 / 41.668 | **80.3%** |
| SOFR − SRF 금리(11/30) | 4.03 − 4.00 | **+3bp** |
| 지준 감소(7/15→11/25) | 3,143 − 2,964 | **−$179B** |
| 비트코인 12/2→12/4 | 45,038.94 / 58,867.99 − 1 | **−23.5%** |
| 이더리움 12/2→12/4 | 1,417.01 / 1,645.02 − 1 | **−13.9%** |
| 비트코인 12/3 종가→12/5 오전 | 44,598.5 / 52,760.89 − 1 | **−15.5%** |
| S&P 12/4 | 7,297.07 / 7,405.98 − 1 | **−1.47%** |
| 나스닥 12/4 | 24,186.78 / 24,773.02 − 1 | **−2.37%** |
| VIX 변화 | 21.67 / 18.46 − 1 | **+17.4%** |
| NVDA 12/4 | 138.81 / 150.57 − 1 | **−7.81%** |
| NVDA 52주 최고 대비 | 138.81 / 243.37 − 1 | **−43.0%** |
| 11/30 담보 중 MBS(본문 표기 80.3%) | 33.451 / 41.668 | **80.28%** |
| 11/30 집행(본문 표기 417억 달러) | 41.668B | **417억 달러** |
| MBS 낙찰(본문 표기 334억 달러) | 33.451B | **334억 달러** |
| 12/2 대비 비트코인(본문 45,039 달러) | 45,038.94 → 절삭 | **$45,039** |
| 10년물 변화(12/3→12/4) | 5.022 − 5.076 | **−5.4bp** |
| 엔비디아 매출 증가 | 115,844 / 57,006 − 1 | **+103.2%** |

## G. 미확인·발표 예정 (본문에서 사실로 쓰지 않음)

- **MU-01** 12월 8~9일 FOMC 결정. 이 지도는 회의 전에 쓰였다.
- **MU-02** 12월 9일까지 엔비디아 10-Q가 제출되는지, 그 안에 특수관계자 공시·대만 관련 회계 영향이 담기는지.
- **MU-03** 12월 17일 럿닥 청문회의 실제 형식(은행위 단독인지 합동인지)과 증언 내용.
- **MU-04** 비트코인 하락에서 '양자 암호 우려'와 'OpenAI 매출 미달·금리'가 각각 얼마를 설명하는지. 이 지도는 분해하지 않는다.
- **MU-05** 메가스피드 문서가 보여주지 않는 것 — 최종 사용자, 칩의 중국 도달 여부(M-22의 한정).
- **MU-06** SRF 이용 은행의 이름과 사유. 거래상대방별 자료는 공개되지 않는다.
- **MU-07** 대만 선적 재평가의 규모와 회계 영향.

## H. 출처 위계 요약

- **1차**: FRBNY SRF 집행·금리, 연준 H.4.1·FRED 계열, FOMC 일정, ONCD·NSA·CISA 공동성명, 기업 공동성명 3개 게시본, 비트코인 개발자 성명, SEC 공시 4건(NT 10-Q·8-K 3건), 상원 은행위 청문회 페이지·진술서, 상원 상무위 서한.
- **2차**: CNBC, Reuters(스트레이츠타임스 전재), WSJ(CNBC 전재), news.bitcoin.com, Yahoo Finance 시세.
- **단일출처**: 비트코인 장중 저점(코인메트릭스, CNBC 인용), 메가스피드 계약 규모(로이터), NVDA 거래량(집계기관별 차이).

## I. 검증 이력

- 2026-12-05: 원장 봉인. 세 축의 사실은 각 호 원장(Daily No.02·03, Weekly No.09)의 F 번호로 되짚을 수 있게 했다. 이 지도에서 새로 인용한 URL(FRBNY, FRED, FOMC 일정, Yahoo 시세, 스트레이츠타임스, CNBC)은 직접 열어 HTTP 200과 본문을 확인했다.

### I-2. 2026-12-05 무맥락 독립 감사(제작 맥락 미전달, 원장+HTML만 대조)

- 판정: **수정 후 통과**. 발견 5건을 KO/EN 본문에서 고쳤다.
  1. 머리말 ‘신선도’의 “12월 2일 연준 SRF 집행” — M-01대로 집행일은 **11월 27일·11월 30일**이다. “11월 27·30일”로 수정.
  2. 같은 줄 “12월 3일 … SEC 신고서” — NT 10-Q 제출일은 **12월 4일**(M-13), 12월 3일은 이사회 감사위 결정일(M-15)이다. “12월 4일(금) 미국 종가·SEC 신고서”, “12월 3일 상원 청문회와 이사회 감사위 결정”으로 분리 표기.
  3. 리드의 “미국 정부의 54단어짜리 성명” — 54단어는 **기업 공동성명**(M-08)이고 정부 성명(M-07)과 다른 문서다. 정부 성명 인용으로 고치고, 비트코인 −12%는 ‘그 다음 날’(12/3)로 시점을 명시.
  4. 본문 ②의 “다음 날 빅테크 기업들의 공동성명” — 정부 성명과 기업 성명은 **모두 12월 2일**(M-07·M-08)이므로 “같은 날”로 수정.
  5. 부제·메타의 “세계에서 가장 비싼 회사” — 원장에는 시가총액 **약 $3.35조(계산값, F-53)**만 있을 뿐 규모 순위 근거가 없다. 상급 표현을 빼고 “AI 인프라의 대표 기업인 엔비디아”로 수정.
- 감사에서 확인했으나 수정 불필요: SRF 이틀 $64.818B·MBS 80.3%·SOFR 4.03% 대 SRF 4.00%, NVDA 138.81/−7.81%/334,956,173주/52주 고가 243.37, S&P·나스닥·VIX·10년물, BTC·ETH 종가와 −23.5%·−13.9%(Yahoo 일봉 캐시로 재계산 일치). 단, FRBNY `last/12` API는 최근 12행만 돌려주어 11/27·11/30 집행분은 당일 재조회가 불가능했다(원장의 1차 확인 기록을 그대로 둔다).
- 감사 기록 원본: `work/weekly-2026-12-05/independent-audit-20261205.md`
