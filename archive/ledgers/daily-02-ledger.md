# Daily No.02 — 1차 출처 원장 (Ledger)

- **슬러그**: `daily-02` / `daily-02-en`
- **제목(KO)**: 담보가 창구를 골랐다 — 연준 SRF 이틀 $648억, 월요일 담보의 80%가 MBS였던 이유
- **제목(EN)**: The Collateral Chose the Window — $64.8 Billion at the Fed's SRF in Two Days, 80% of Monday's Collateral in Mortgages
- **주 영역**: 자본 (Capital) `#1C6E5A`
- **발행일**: 2026-12-02 (KST) / 기준 시점: 2026-12-01 (미 동부시간) 폐장 후
- **봉인 시각**: 2026-12-02 10:20 KST
- **개정**: 2026-12-02 독립 검증 지적 반영 — 제목(80%의 대상=월요일 담보), 연말 전례 날짜, 12/2~4 검증 창, 낙찰 수익률·만기 용어, 평시 기준선(WLCFLPCL), TGA 고점 표기 수정 및 F-37~F-44 추가. 2차 검증 후속 — 4월 1일 SRF 예외(서술상 '최대 $3억'), KO 4.5개월 산술 문장 삭제, 12월 법인세 예납일 F-45 추가 및 본문 인과 완화
- **인출일**: 아래 URL은 2026-12-02(KST)에 직접 열어 원문을 확인했다. `F` = 원문 대조 완료, `U` = 미확인·발표 예정.
- **작성**: 제작 에이전트 (글 쓰는 범고래 / ORCA)
- **규칙**: 본문은 이 원장의 F 항목만 사실로 쓴다. F가 아닌 것은 해석(I) 또는 미확인으로 표시한다. 실명 비노출.

> 표기: 금액은 달러. $1B = 10억 달러, $1T = 1조 달러. `as_of`는 수치의 기준 시점(미 동부시간).

---

## A. 뉴욕 연준 상설 레포 창구(SRF) 집행 결과

**F-01** 2026-11-27(금) SRF 오전 회차 낙찰액은 **$23,150,000,000**이며, 담보 구성은 국채 $22,750,000,000 + MBS $400,000,000 + 기관채 $0이다. 오후 회차는 $0. 금리는 두 회차 모두 4.00%, 전량 낙찰(Full Allotment). 결제 11/27, 만기 11/30(3일물).
- tier: primary
- source: Federal Reserve Bank of New York, Markets Data API — Repo operations results, `RP 112726 25` / `RP 112726 26`, 2026-11-27
- url: https://markets.newyorkfed.org/api/rp/all/all/results/last/12.json (2026-12-02 조회)
- 원문 발췌: `"operationDate": "2026-11-27", "operationId": "RP 112726 25", "termCalenderDays": 3, "totalAmtAccepted": 23150000000`, `{"securityType": "Treasury", "amtAccepted": 22750000000, "percentOfferingRate": 4.00}`, `{"securityType": "Mortgage-Backed", "amtAccepted": 400000000, ...}`

**F-02** 2026-11-30(월) 오전 회차 낙찰액은 **$24,750,000,000**(국채 $4,750,000,000 + MBS $20,000,000,000 + 기관채 $0), 오후 회차는 **$16,918,000,000**(국채 $3,466,000,000 + 기관채 $1,000,000 + MBS $13,451,000,000). 합계 **$41,668,000,000**. 금리 4.00%, 전량 낙찰, 1일물(만기 12/1).
- tier: primary
- source: FRBNY, Repo operations results, `RP 113026 25` / `RP 113026 26`, 2026-11-30
- 합계 담보 구성: 국채 $8,216,000,000(19.7%), MBS $33,451,000,000(**80.28%**), 기관채 $1,000,000(0.002%)
- 확인: 33,451 / 41,668 = 0.80277 → **80.3%**

**F-03** 2026-12-01(화) 오전 회차 낙찰액은 **$34,009,000,000**(국채 $22,353,000,000 + 기관채 $3,000,000 + MBS $11,653,000,000), 오후 회차 **$1,000,000**(국채). 금리 4.00%, 1일물(만기 12/2).
- tier: primary
- source: FRBNY, Repo operations results, `RP 120126 25` / `RP 120126 26`, 2026-12-01

**F-04** 11/27 + 11/30 집행액 합계는 **$64,818,000,000**. 이는 두 거래일 집행액의 합이며 동시 잔액이 아니다(11/27분은 11/30 만기, 11/30분은 12/1 만기).
- tier: primary(산술) + secondary(해석)
- 확인: 23.150 + 41.668 = 64.818

**F-05** SRF 운영 파라미터: 오전 08:15~08:30 ET, 오후 13:30~13:45 ET. 회차당 총한도 $500B(오후는 오전 낙찰액 차감), 보안유형별 2건·건별 $20B 상한, 최저입찰금리 **4.00%**, 당일 결제(BNY 3자 레포 관행). 적격 거래상대방은 **프라이머리딜러와 SRF 거래상대방(예금취급기관 포함)**. 적격 담보는 **미 국채·기관채·기관 MBS**.
- tier: primary
- source: FRBNY, "FAQs: Standing Repo Facility", 2025-11-14 (현행 파라미터)
- url: https://www.newyorkfed.org/markets/repo-agreement-ops-faq-251114
- 원문 발췌: `"Aggregate operation limit: $500 billion"`, `"Proposition limit: Two propositions per eligible security type per auction, subject to a $20 billion per proposition limit"`, `"Minimum bid rate: 4.00 percent"`, `"Eligible counterparties: Primary dealers and SRF counterparties, which include depository institutions"`

**F-06** SRF 거래상대방 명단은 전원 은행·저축기관·외은 지점이며, 머니마켓펀드는 포함되지 않는다.
- tier: primary
- source: FRBNY, "Standing Repo Counterparties" (2026-08-14 갱신)
- url: https://www.newyorkfed.org/markets/standing-repo-counterparties
- 비고: 명단 47개사 전부 은행/저축기관/외은 지점. MMF 부재는 명단 구성에서 확인되는 사실.
- 보강: 명단에는 신용조합·저축은행도 포함된다 — Navy Federal Credit Union, USAA Federal Savings Bank. 자격 요건 원문은 "a state or federally chartered bank or savings association (or a state or federally licensed branch or agency of a foreign bank)".

**F-07** 2026년 SRF 일별 집행 이력(금액 $0.5억 초과일): 1/2 $22.800B, 2/17 $30.500B, 3/2 $9.000B, 4/1 $0.750B, 4/15 $10.463B, 9/30 $1.200B, 11/27 $23.150B, 11/30 $41.668B, 12/1 $34.010B. 그 외 일자는 $0 또는 $1억 안팎의 기술적 집행. **10월 말(10/30)은 $0**.
- tier: primary (FRBNY 결과) / FRED 재확인
- source: FRBNY Repo operations results(2026-07-09~12-01, 100거래일) + FRED `RPONTTLD` (Source: FRBNY)
- url: https://fred.stlouisfed.org/series/RPONTTLD
- 원문(FRED): `2026-11-30: 41.668`, `2026-11-27: 23.150`, `2026-11-25: 0.000`

**F-08** 2025-12-31 SRF 집행액은 **$74.600B**, 2025-12-29 $25.950B, 2026-01-02 $22.800B. 11/30의 $41.668B는 2025-12-31 이후 최대 일일 집행.
- tier: primary(FRED/FRBNY)
- source: FRED `RPONTTLD`, 2025-12-20~2026-12-02
- 원문: `2025-12-31,74.600`

---

## B. 연준 대차대조표 (H.4.1, 2026-11-27 발표 / 2026-11-25 기준)

**F-09** 지급준비금(Reserve balances with Federal Reserve Banks): 주평균 **$2,963,667M ($2.9637T)**, 수요일(11/25) **$2,928,659M ($2.9287T)**.
- tier: primary
- source: Board of Governors, H.4.1, "Factors Affecting Reserve Balances", released 2026-11-27
- url: https://www.federalreserve.gov/releases/h41/current/
- 원문: `Reserve balances with Federal Reserve Banks | 2,963,667 | - 15,989 | + 67,081 | 2,928,659`

**F-10** 같은 주 TGA: 주평균 **$902,038M**, 수요일 **$923,563M**. 역레포(Others): 주평균 $366M, 수요일 $300M. 유통화폐: $2,503,651M / $2,512,364M.
- tier: primary / source: H.4.1 (위와 같음)
- 원문: `U.S. Treasury, General Account | 902,038 | - 14,575 | - 1,356 | 923,563`, `Reverse repurchase agreements ... Others | 366 | + 68 | - 2,439 | 300`

**F-11** 연준 보유증권 $6,471,631M. 내역: 국채 $4,589,732M(이 중 단기채 Bills $582,917M, 전년 대비 **+$387,424M**), MBS $1,879,552M(전년 대비 **−$183,301M**).
- tier: primary / source: H.4.1
- 원문: `Bills 2 | 582,917 | + 2,257 | + 387,424 | 585,927`, `Mortgage-backed securities 4 | 1,879,552 | - 3,945 | - 183,301 | 1,869,590`

**F-12** 할인창구 프라이머리 크레딧(WLCFLPCL): 주평균 **$8,810M**, 수요일 **$8,886M**. 2026년 최고는 10/14 $11,044M.
- tier: primary / source: H.4.1 + FRED `WLCFLPCL`
- url: https://fred.stlouisfed.org/series/WLCFLPCL

**F-13** H.4.1 발표 일정: 매주 목요일 16:30 ET(연방공휴일이면 다음 영업일). 11/27 발표 후 다음 발표는 **2026-12-03(목)**, 기준일 12/2.
- tier: primary / source: Board, H.4.1 Release Dates
- url: https://www.federalreserve.gov/releases/h41/

**F-14** 지급준비금 주간 시계열: 2026-07-15 **$3,143B**(연중 고점) → 2026-10-28 $2.894T → 2026-11-18 $2.980T → 2026-11-25 **$2.964T**. 7/15 대비 **−$179B**.
- tier: primary(FRED = Board H.4.1 계열) / source: FRED `WRESBAL`
- url: https://fred.stlouisfed.org/series/WRESBAL

**F-15** TGA 주간 시계열: 2026-10-28 **$999,727M**, 2026-11-04 $957,175M, 11-25 $902,038M.
- tier: primary / source: FRED `WTREGEN` (H.4.1)
- url: https://fred.stlouisfed.org/series/WTREGEN

**F-16** ON RRP(Others) 일별: 2026-11-30 **$0.242B**, 2026-12-01 **$0.570B**, 2026-11-25 $0.300B.
- tier: primary / source: FRED `RRPONTSYD` (FRBNY)
- url: https://fred.stlouisfed.org/series/RRPONTSYD

---

## C. 재무부 일별 잔액(DTS) 및 발행 달력

**F-17** TGA 일별 마감: 11/24 $958,390M → 11/25 $923,563M → **11/27 $965,602M** → **11/30 $1,031,763M**. 11/30 하루 증가 **+$66,161M**(예금 $273,789M, 인출 $207,628M).
- tier: primary
- source: U.S. Treasury, Fiscal Data, Daily Treasury Statement — Operating Cash Balance (Table I)
- url: https://fiscaldata.treasury.gov/datasets/daily-treasury-statement/operating-cash-balance
- 비고: 12/1 DTS는 2026-12-02 10:00 KST 현재 **미발표**.

**F-18** 11/30 국채 결제(발행일 기준): 2년 $69B(4.700%), 5년 $70B(4.719%), 7년 $44B(4.708%), 20년 $16B(5.459%), 10년 TIPS 리오픈(9년8개월) $19B(실질 2.903%). **쿠폰·TIPS 합계 $218B**. (2년 FRN $30B는 11/2 결제분이다.)
- tier: primary
- source: U.S. Treasury, TreasuryDirect Auction Results API (`securities/auctioned`), 2026-12-02 조회
- url: https://www.treasurydirect.gov/TA_WS/securities/auctioned?format=json&days=45

**F-19** 10월 쿠폰 결제는 **11/2**에 몰렸다: 2년 $69B + 2년 FRN $30B + 5년 $70B + 7년 $44B = **$213B**. 10/30 결제분은 5년물 $26B뿐.
- tier: primary / source: TreasuryDirect (F-18과 같음)

**F-20** 11/27 결제분 $349B(6주 $90B·13주 $95B·26주 $82B·52주 $54B·1년11개월 $28B), 12/1 결제분 **$280B**(4주 $105B·8주 $100B·17주 $75B), 12/3 결제분 **$267B**(6주 $90B·13주 $95B·26주 $82B). 11/27~12/3 총액 **$1,114B**.
- tier: primary / source: TreasuryDirect (F-18과 같음)

**F-21** 12/1 발행 단기채 투자수익률(investment rate): 4주 **4.186%**, 8주 **4.204%**, 17주 **4.370%**. 12/3 발행분: 6주 **4.218%**, 13주 **4.325%**, 26주 **4.531%**.
- tier: primary / source: TreasuryDirect (F-18과 같음)
- 비고: 같은 경매의 할인율(highRate)은 4.115/4.120/4.250 및 4.140/4.220/4.370. 본문은 투자수익률을 쓴다.

**F-22** 재무부 분기 refunding(2026-11-04): $125B 차환(만기 $97B, 신규 현금 $28B). **"TGA가 11월 말과 1월 말에 $1.025조(±$500억)까지 오를 수 있다"**고 예고. 12월 말 잔액 가정 **$850B**. 12월에는 단기채(짧은 만기) 경매 규모를 줄이고, 1월에는 단기물 전 구간을 늘린다. 7년물은 2027년 3월부터 분기 신규발행으로 전환.
- tier: primary
- source: U.S. Treasury, "Quarterly Refunding Statement of Assistant Secretary for Financial Markets Hunter McMaster", 2026-11-04
- url: https://home.treasury.gov/news/press-releases/sb0678
- 원문: `"Treasury is assuming an $850 billion cash balance at the end of December. However, based on current projections for the upcoming refunding quarter, Treasury estimates that the size of the Treasury General Account (TGA) could peak at $1.025 trillion (plus or minus $50 billion) in late November and late January."`
- 원문: `"Treasury expects to implement reductions to shorter-dated bill auction sizes during the month of December. In January, Treasury anticipates increasing auction sizes across the bill curve"`

---

## D. 정책금리·FOMC·데스크 운영

**F-23** 2026-10-28 FOMC: 정책금리 목표범위 **3.75~4.00%** 유지, **10-2** 표결. 반대표는 Lisa D. Cook·Beth M. Hammack으로 **25bp 인상**을 선호. 성명은 "물가 상승이 여전히 높다(inflation remains elevated)"고 적었다.
- tier: primary
- source: Board, "Federal Reserve issues FOMC statement", 2026-10-28
- url: https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm
- 원문: `"Voting against the monetary policy action were Lisa D. Cook and Beth M. Hammack, who preferred to raise the target range for the federal funds rate by 1/4 percentage point at this meeting."`

**F-24** 2026-10-28 Implementation Note: IORB **3.90%**(10/29 발효), 상설 레포 **4.0%**, 상설 역레포 3.75%(거래상대방당 $160B), "필요 시 단기채 매입으로 지준을 ample 수준으로 유지", 국채 원금 전액 롤오버, 기관채 원금은 단기채로 재투자. 프라이머리 크레딧 4.0%.
- tier: primary
- source: Board, "Implementation Note issued October 28, 2026"
- url: https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a1.htm

**F-25** 2026-10-28 회의 의사록(11/18 공개)의 데스크 보고: EFFR은 IORB보다 2bp 낮았고 레포금리는 IORB를 약간 밑돌았다. **"9월 법인세 납부일과 3분기 말은 별일 없이 지나갔다"**, 지준은 ample 공급과 일치하는 범위, 이에 데스크는 **"현 매입 구간의 RMP를 0으로 유지"**했다. SFOS상 지준 수요는 최근 크게 변하지 않았다.
- tier: primary
- source: Board, "Minutes of the Federal Open Market Committee, October 27-28, 2026" (2026-11-18)
- url: https://www.federalreserve.gov/monetarypolicy/fomcminutes20261028.htm
- 원문: `"The September corporate tax date and the September quarter-end passed uneventfully."`, `"the Desk decided to keep reserve management purchases (RMPs) at zero in the current purchase period."`

**F-26** 2026-10-28 의사록의 경기 판단: 9월 PCE 12개월 **3.6%**, 근원 PCE **3.1%**(스태프 추정), 실업률 4.2%, 3개월 평균 비농업 고용 약 5만 명. 고금리가 주가를 누르고 신용스프레드를 넓혔으며, 데이터센터 건설 금융 하이일드 채권 스프레드 확대가 특히 두드러졌다.
- tier: primary / source: FOMC minutes (F-25와 같음)

**F-27** 데스크의 월간 국채 매입 계획(공표표): 11/16~12/11 **재투자 $14.0B·RMP 0**, 10/15~11/13 $14.6B·0, 9/15~10/14 $15.6B·0, 8/14~9/14 $17.0B·0, 7/14~8/13 $17.6B + **RMP $10B**. 즉 RMP는 8월 14일 이후 네 구간 연속 0.
- tier: primary
- source: FRBNY, "Treasury Securities Operational Details"
- url: https://www.newyorkfed.org/markets/domestic-market-operations/monetary-policy-implementation/treasury-securities/treasury-securities-operational-details
- 원문: `"11/16/2026 - 12/11/2026 | The Desk plans to conduct approximately $14.0 billion in reinvestment purchases and no reserve management purchases over the noted monthly period."`

**F-28** 다음 FOMC는 **2026-12-08~09**(경제전망 요약 포함). 이후 2027-01-26~27.
- tier: primary / source: Board, FOMC meeting calendars
- url: https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm

**F-29** SOMA 관리자 Roberto Perli(2026-03-26 연설)는 ample 레짐에서 "SRP 운영은 repo 금리가 SRP 금리를 때때로 웃돌기 때문에 **이따금 사용이 나타나는 것**"이 정상이라고 설명했다.
- tier: primary
- source: FRBNY, "Reflections on the Early Days of Reserve Management Purchases and the Maintenance of Ample Reserves", 2026-03-26
- url: https://www.newyorkfed.org/newsevents/speeches/2026/per260326
- 원문: `"the Fed's SRP operations should see occasional usage because volatility in repo rates is likely to push repo rates above the SRP rate at times."`

---

## E. 시장 금리

**F-30** SOFR: 2026-11-27 **3.98%**(거래량 $3,110B), 2026-11-30 **4.03%**($3,445B), 2026-11-25 3.95%. 12/1 SOFR은 12/2 08:00 ET 발표 예정으로 **미확인**.
- tier: primary / source: FRBNY, Secured Overnight Financing Rate data
- url: https://markets.newyorkfed.org/api/rates/secured/sofr/last/12.json

**F-31** EFFR: 11/27 **3.88%**, 11/30 **3.89%**. TGCR/BGCR: 11/27 3.95%, 11/30 **3.99%**.
- tier: primary / source: FRBNY reference rates (EFFR·TGCR·BGCR)
- url: https://markets.newyorkfed.org/api/rates/unsecured/effr/last/6.json

**F-32** (2차) 11/30 GC repo 장중 최고 **4.13%**, 마감 4.00%. 11/27 장중 최고 4.10%. 출처는 Curvature Securities 집계를 인용한 로이터.
- tier: secondary
- source: Reuters, "US banks tap Fed repo facility for $65 billion as month-end funding pressure weighs", 2026-11-30
- url: https://www.investing.com/news/economy-news/us-banks-tap-fed-repo-facility-for-65-billion-as-monthend-funding-pressure-weighs-5057074
- 원문: `"the general collateral or GC repo rate ... rose to a high of 4.13% on Monday, according to Curvature Securities. It closed the session at 4.0%. On Friday, the repo rate climbed to a peak of 4.10%."`

**F-33** (2차) 로이터: 11/27·11/30 이틀 합계는 "지난해 12월 말 이후 가장 큰" 규모. 11/30 국채 결제로 은행권에서 **$82B**가 빠져나갔다고 보도. ING 패드라익 가비 "4%를 내고 연준에서 조달했다는 것은 기저 repo 여건이 조여졌다는 뜻", 커버처 스콧 스키름 "시장 예상보다 큰 월말 압력, 금요일에 시작됐다".
- tier: secondary / source: Reuters(위와 같음)

---

## F. 은행 파산 (별건)

**F-34** United Fidelity Bank, fsb(인디애나 에번스빌)가 2026-11-27(금) OCC에 의해 폐쇄되고 FDIC가 관리인이 됐다. First-Citizens Bank & Trust(노스캐롤라이나)가 예금 전액과 자산 대부분을 인수했다. 9/30 기준 자산 **$5.9B**, 예금 **$5.4B**. DIF 비용 추정 **$1.83B**. 지점 22곳(인디애나·일리노이·플로리다·콜로라도·미령 버진아일랜드).
- tier: primary
- source: FDIC, press release 2026-11-27 / OCC News Release 2026-106 / FDIC failed bank page
- url: https://www.fdic.gov/news/press-releases/2026/first-citizens-bank-trust-company-raleigh-north-carolina-assumes
- url: https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-106.html

**F-35** (2차) 2026년 일곱 번째 은행 파산이며 2024년 4월 Republic First 이후 최대. 3분기 부실채권비율 약 71%, 대출의 약 90%가 다세대 주택(multifamily) 부동산. 2024년 6월 연준·2023년 10월 OCC의 cease-and-desist. CET1 11%→4.7%(2분기→3분기). JP모건·트루이스트·제프리스 애널리스트는 "개별 요인(idiosyncratic)"으로 평가.
- tier: secondary
- source: Banking Dive, "First Citizens acquires assets of failed Indiana bank", 2026-11-30
- url: https://www.bankingdive.com/news/indiana-bank-failure-united-fidelity-first-citizens-fdic/875877/

**F-36** 시간 순서: 11/27 SRF 오전 회차는 08:15~08:30 ET에 마감됐고, OCC 보도자료는 17:55 UTC(12:55 ET) 표기다. 따라서 금요일 SRF 집행은 폐쇄 발표보다 앞선다. 파산과 SRF 급증의 인과는 공개 자료로 확인되지 않는다.
- tier: primary(시각) + 해석
- source: OCC release timestamp(2026-11-27T17:55:41Z), FRBNY operation releaseTime 08:15
- **미확인**: 파산 은행이 SRF를 이용했는지, 할인창구를 이용했는지는 공개되지 않는다. 12/3 H.4.1(12/2 기준)이 첫 확인창.

---

## F-2. 독립 검증 보강 항목 (F-37~F-45)

**F-37** 2022-12-30 역레포(Others, ON RRP) 잔액 **$2,553,716M($2.55T)**. 2026-11-30 **$242M**, 12-01 **$570M**.
- tier: primary(FRBNY 원계열, FRED 재게시)
- source: Federal Reserve Bank of New York via FRED, `RRPONTSYD` (Overnight Reverse Repurchase Agreements: Treasury Securities Sold by the Federal Reserve in the Temporary Open Market Operations)
- url: https://fred.stlouisfed.org/series/RRPONTSYD (2026-12-02 조회)
- 원문: `2022-12-30,2553.716`, `2026-11-30,0.242`, `2026-12-01,0.570`

**F-38** 지준 관리 매입(RMP) 월별 계획: **2025-12-12~2026-04-13 네 구간 각 약 $400억/월**. 이후 축소 — 2026-04-14~05-13 $250억, 05-14~06-11 $100억, 06-12~07-13 $100억, 07-14~08-13 $100억, 08-14 이후 네 구간 연속 0.
- tier: primary
- source: FRBNY, "Treasury Securities Operational Details" — Operation Period Details (월간 계획표)
- url: https://www.newyorkfed.org/markets/domestic-market-operations/monetary-policy-implementation/treasury-securities/treasury-securities-operational-details
- 원문: `12/12/2025 - 1/14/2026 | ... an additional approximately $40 billion in reserve management purchases`, `3/13/2026 - 4/13/2026 | ... $40 billion`, `4/14/2026 - 5/13/2026 | ... $25 billion`, `8/14/2026 - 9/14/2026 | ... no reserve management purchases`

**F-39** FOMC 블랙아웃 기간: 12/8~9 회의 기준 **2026-11-28~12-10**. 규정상 "회의 전 두 번째 토요일 00:00 ET 시작, 회의 다음 날 23:59 ET 종료".
- tier: primary
- source: Board, "FOMC Policy on External Communications of Committee Participants" (2026-01-27 재확인), FOMC Rules and Authorizations / FRB Atlanta, "Blackout Periods" (2026 일정)
- url: https://www.federalreserve.gov/monetarypolicy/files/FOMC_ExtCommunicationParticipants.pdf
- url: https://www.atlantafed.org/news-and-events/press-room/blackout-periods
- 원문(Atlanta): `2026 ... November 28–December 10`

**F-40** 지준 주간 값 — **2025-12-31 $2,957,410M($2.957T)**, **2026-09-30 $2,948,090M($2.948T)**.
- tier: primary(FRED = Board H.4.1 계열 재게시) / source: FRED `WRESBAL`
- url: https://fred.stlouisfed.org/series/WRESBAL
- 원문: `2025-12-31,2957410`, `2026-09-30,2948090`

**F-41** TGA 주간 값 — **2026-09-30 $948,674M($948.7B)**.
- tier: primary(FRED = Treasury/H.4.1 계열 재게시) / source: FRED `WTREGEN`
- url: https://fred.stlouisfed.org/series/WTREGEN
- 원문: `2026-09-30,948674`

**F-42** 할인창구 프라이머리 크레딧(WLCFLPCL) 평시 기준선: **2024-01~2025-12 105주 주평균 $4,275M(≒$4.3B), 최저 $1,365M(2024-09-25, ≒$1.4B)**, **2026년 47주 최저 $3,498M(2026-01-21, ≒$3.5B)**, 최고 $11,044M(2026-10-14).
- tier: primary(FRED = Board H.4.1 계열 재게시) / source: FRED `WLCFLPCL`
- url: https://fred.stlouisfed.org/series/WLCFLPCL
- 확인: 2024-01-01~2025-12-31 105개 관측 평균 4,275.2 / 최소 1,365.0 / 2026년 47개 관측 평균 6,363.6 · 최소 3,498.0

**F-43** 연말 전례 일별값: **2025-12-29 $25.950B, 2025-12-30 $3.000B, 2025-12-31 $74.600B**.
- tier: primary(FRED/FRBNY) / source: FRED `RPONTTLD`
- url: https://fred.stlouisfed.org/series/RPONTTLD
- 원문: `2025-12-29,25.950`, `2025-12-30,3.000`, `2025-12-31,74.600`

**F-44** 발행일 기준 결제 달력: **2026-12-02·12-04에는 국채 결제가 없다**. 2026-12-03 결제는 단기채 **$267B**.
- tier: primary
- source: U.S. Treasury, TreasuryDirect Auction Results API (issueDate 기준 집계), 2026-12-02 조회
- url: https://www.treasurydirect.gov/TA_WS/securities/auctioned?format=json&days=45
- 확인: 2026-11-30 Note $202B + Bond $16B, 2026-12-01 Bill $280B, 2026-12-03 Bill $267B. 12/02·12/04 발행분 없음

**F-45** 2026-12-15는 미국 캘린더연도 법인의 **4분기 법인세 예납(estimated tax) 납부 기한**이다. 연방법인세 예납은 과세연도의 4·6·9·12월 15일에 네 차례 나뉘어 납부하며, 4회차가 12월 15일이다. 12월 중순에 법인세 예납과 원천징수 납부가 겹치는 시기라는 서술의 근거다.
- tier: primary
- source: Internal Revenue Service, Publication 509 (2026), Tax Calendars — “Corporations and S Corporations / Estimated tax payments”
- url: https://www.irs.gov/publications/p509 (2026-12-02 조회)
- 원문: `Estimated tax payments. Payments are due on the 15th day of the 4th, 6th, 9th, and 12th months of the corporation’s tax year.`
- source: 26 U.S.C. § 6655(c), “Number of required installments; due dates”
- url: https://www.govinfo.gov/content/pkg/USCODE-2023-title26/html/USCODE-2023-title26-subtitleF-chap68-subchapA-sec6655.htm (2026-12-02 조회)
- 원문: `1st April 15 / 2nd June 15 / 3rd September 15 / 4th December 15`
- 한계: 이 항목은 12월 15일이 법인세 예납 기한이라는 제도적 사실만 뒷받침한다. 2026년 12월 예납으로 TGA가 얼마 늘고 지준이 얼마 줄지는 발표 전이므로 본문에 수치로 쓰지 않았다(G항 U 참조). 본문은 발행 일정이 이 시기와 겹친다는 서술까지만 둔다.

---

## G. 미확인·발표 예정 (본문에서 사실로 쓰지 않음)

- **U-01** 2026-12-01 DTS(12/1 TGA 마감) — 미발표.
- **U-02** 2026-12-02 SRF 오전·오후 회차 결과 — 미발표(한국시간 12/2 22:15, 12/3 03:30 예정).
- **U-03** 2026-12-01 SOFR — 12/2 08:00 ET 발표 예정.
- **U-04** 2026-12-03 H.4.1(12/2 기준) — 지준·TGA·할인창구·RMP/재투자 반영.
- **U-05** SRF 11/30 오전 MBS 낙찰액이 정확히 $20.0B인 것은 건별 상한($20B)과 일치하나, 상한은 거래상대방당 2건까지 허용되므로 **상한 도달로 단정하지 않는다**.
- **U-06** 12/1 집행 $34.0B의 동기(월말 이월인지, 12/1 단기채 결제 $280B 때문인지)는 거래상대방별 자료가 공개되지 않아 구분할 수 없다.
- **U-07** 로이터의 "$82B 유출"은 시장 집계이며, DTS의 TGA 증가분은 +$66.2B다. 두 수치는 대상과 범위가 다르다.
- **U-08** 연준의 RMP 재개 여부·규모는 12/8~9 FOMC 전까지 공식 발표가 없다.
- **U-09** 2027년 1월 말 TGA 재정점($1.025조)은 재무부 전망치이며 확정치가 아니다.

---

## H. 본문에 쓰는 핵심 산술 (검산 완료)

| 항목 | 계산 | 결과 |
|---|---|---|
| 이틀 SRF 집행 | 23.150 + 41.668 | **$64.818B** |
| 11/30 MBS 비중 | 33.451 / 41.668 | **80.28%** |
| 이틀 MBS 비중 | (0.400 + 33.451) / 64.818 | **52.2%** |
| 11/27 국채 비중 | 22.750 / 23.150 | 98.27% |
| 11/30 오전 MBS 비중 | 20.000 / 24.750 | 80.81% |
| 12/1 국채 비중 | 22.353 / 34.009 | 65.72% |
| 지준 감소(7/15→11/25) | 3,143 − 2,964 | **−$179B** |
| 11/30 TGA 증가 | 1,031.763 − 965.602 | **+$66.161B** |
| 11/30 쿠폰 결제 | 69 + 70 + 44 + 16 + 19 | **$218B** |
| 11/27~12/3 결제 총액 | 349 + 218 + 280 + 267 | **$1,114B** |
| SOFR−IORB (11/30) | 4.03 − 3.90 | **+13bp** |
| SOFR−SRF금리 (11/30) | 4.03 − 4.00 | **+3bp** |
| 26주 단기채−IORB | 4.531 − 3.90 | **+63bp** |

## I. 출처 위계 요약

- **1차(primary)**: FRBNY repo results·reference rates·operational details·SRF FAQ·counterparty list·Perli speech, Board H.4.1·FOMC statement·implementation note·minutes·calendar, Treasury DTS·TreasuryDirect auctions·quarterly refunding statement, FDIC/OCC releases.
- **2차(secondary)**: Reuters(GC repo·$82B·인용), Banking Dive(파산 배경), FRED(1차 계열 재게시).
- **단일출처**: GC repo 4.13%(Curvature 단일 집계, 로이터 인용), $82B 유출(로이터), 파산 은행 애널리스트 평가(Banking Dive 인용 노트).
