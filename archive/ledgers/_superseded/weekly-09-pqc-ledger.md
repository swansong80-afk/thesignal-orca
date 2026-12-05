> **대체됨(2026-12-05)** — 이 원장은 Weekly No.09 후보 주제(PQC 전환령)를 위해 작성됐으나, 사용자가 2026-12-05 Weekly No.09 주제를 「엔비디아 NT 10-Q」로 선택하면서 쓰이지 않게 됐다. PQC 소재는 Daily No.03(`daily-03-ledger.md`)으로 발행됐다. 이 호의 실제 원장은 `weekly-09-nt10q-ledger.md`다. 원문은 보존한다.

# Weekly No.09 — 1차 출처 원장 (Ledger)

- **슬러그**: `weekly-09` / `weekly-09-en`
- **주제**: 양자내성암호(PQC) 긴급 전환령 — AI의 암호 균열 경고와 디지털 자산·클라우드의 갈림길
- **주 영역**: 지정학 (Geopolitics) `#B23A2E`
- **발행일**: 2026-12-05 (KST)
- **기준 시점**: 2026-12-05 10:00 KST (미 동부 12월 4일 폐장 후)
- **봉인 시각**: 2026-12-05 10:40 KST
- **인출일**: 아래 URL은 2026-12-05(KST)에 직접 열어 원문을 확인했다. `F` = 원문 대조 완료, `U` = 미확인·발표 예정, `I` = 해석.
- **작성**: 제작 에이전트 (글 쓰는 범고래 / ORCA)
- **규칙**: 본문은 이 원장의 F 항목만 사실로 쓴다. F가 아닌 것은 해석(I) 또는 미확인(U)으로 표시한다. 실명 비노출. 개인 보유 종목·계좌 정보는 쓰지 않는다.
- **구조 원칙**: 이번 주 발행된 Daily 2편(`daily-02` 12/02, `daily-03` 12/04)을 하나의 구조적 흐름으로 연결하고, PQC 전환령을 그 흐름의 중심축으로 삼는다.

> 표기: 금액은 달러. `$1B` = 10억 달러. 시각은 명시하지 않으면 UTC. 날짜는 KST 기준.

---

## 0. 이번 주의 축 — Daily 2편

**F-00a** Weekly No.09의 주간 창은 2026-11-30(월)~12-05(토)다. 이 창에 발행된 Daily는 **2편**이다: `daily-02`(2026-12-02)와 `daily-03`(2026-12-04). 직전 `daily-01`은 2026-11-27 발행으로 이번 주 창 밖이다.
- tier: primary(사이트 발행 기록)
- source: `deliverables/website-unified/signals.json` items — published_at 2026-12-04 daily-03, 2026-12-02 daily-02, 2026-11-27 daily-01
- url: https://thesignal-orca.pages.dev/daily-03
- url: https://thesignal-orca.pages.dev/daily-02

**F-00b** `daily-02` 제목: 「담보가 창구를 골랐다 — 연준 SRF 이틀 $648억, 월요일 담보의 80%가 MBS였던 이유」. 핵심 수치: 11/27 SRF $23.150B, 11/30 $41.668B(담보의 80.3%가 기관 MBS), 12/1 $34.010B, 이틀 합계 $64.818B. 지준 $2.9637T(11/25), TGA $1.0318T(11/30), ON RRP $0.242B(11/30), RMP 8/14 이후 4구간 연속 0.
- tier: primary(뉴욕 연준 API)
- source: FRBNY Markets Data API, repo operation results, `RP 112726 25/26`, `RP 113026 25/26`, `RP 120126 25/26`
- url: https://markets.newyorkfed.org/api/rp/all/all/results/last/12.json
- 비고: 상세 F 항목과 원문 JSON 필드는 `archive/ledgers/daily-02-ledger.md` F-01~F-04, F-09~F-17, F-38에 봉인되어 있다.

**F-00c** `daily-03` 제목: 「그 공격은 비트코인이 쓰지 않는 암호를 향했다 — 54단어 성명, 8개사 서명, 그리고 −12%로 답한 시장」. 12/2 3기관 공동성명, 11/30 Anthropic 격자 논문 4편, 12/3 비트코인 $50,910 저점, 개발자 9인 성명을 다뤘다.
- tier: primary(사이트 발행 기록)
- url: https://thesignal-orca.pages.dev/daily-03
- 비고: 상세 F 항목은 `archive/ledgers/daily-03-ledger.md` F-01~F-50에 봉인되어 있다.

**F-00d** 이번 주 Daily 2편의 공통 구조: `daily-02`는 **담보(collateral)** 가 어느 창구에서 어떤 가격으로 거래됐는지를, `daily-03`은 **열쇠(key)** 가 어떤 조건에서 신뢰를 잃는지를 다룬다. 두 편 모두 "보이지 않는 신뢰의 배관"이 같은 주에 다시 값을 매겼다는 사실을 기록한다.
- tier: I(해석)
- 비고: 본문에서 이 연결은 해석으로 명시하고, 인과로 쓰지 않는다.

---

## A. 12/2 공동성명 · EO 14412 · NIST

**F-01** 2026-12-02, 미국 ONCD(Office of the National Cyber Director, 국가사이버국장실 — 백악관 직속)·NSA(국가안보국)·CISA(사이버보안·인프라보안국)가 공동성명 「Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities」를 발표했다. 부제: "Importance of Coordination Across Industries to Protect our Digital Infrastructure and the American People". CISA 게시일 표기 "Released December 02, 2026".
- tier: primary
- source: CISA, 2026-12-02
- url: https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities
- 원문 발췌: "The latest generation of SI models—so-called “frontier” models—developed by U.S. companies has demonstrated the capability to solve some of the most complex and previously unsolved problems in the field of mathematics."

**F-02** 같은 성명의 평가 문장(원문): "Recently, American SI companies have disclosed discoveries that impact the security of some cryptography currently in use. Our current assessment, in consultation with these technology companies, is that recent SI advances do not present an immediate and widespread threat to that cryptography." 이어 "it is incumbent upon industry and the government to work together to expeditiously upgrade our digital infrastructure and cybersecurity capabilities".
- tier: primary
- 비고: 어느 암호 체계가 영향을 받았는지는 명시하지 않는다. 문서에 'quantum computer'라는 표현은 등장하지 않는다(전문 대조).

**F-03** 같은 성명의 행정명령 문단(원문): "In June, President Trump signed Executive Order 14412 (“Securing the Nation Against Advanced Cryptographic Attacks”) to accelerate the nation’s transition to a post-quantum cryptography readiness posture. As SI capabilities have advanced, the Administration has further accelerated this effort…". 새 마감일·새 표준·새 지침은 이 성명에 없다.
- tier: primary
- 비고: 이 문장이 성명에서 '가속'의 유일한 구체적 근거다. 따라서 12/2에 바뀐 것은 **법이 아니라 속도**다.

**F-04** EO 14412는 2026-06-22 서명, 2026-06-25 연방관보 게재(91 FR 38483, 문서번호 2026-12909).
- tier: primary
- source: The White House / Federal Register
- url: https://www.whitehouse.gov/presidential-actions/2026/06/securing-the-nation-against-advanced-cryptographic-attacks/
- url: https://www.federalregister.gov/documents/2026/06/25/2026-12909/securing-the-nation-against-advanced-cryptographic-attacks
- 원문 발췌: "Executive Order 14412 of June 22, 2026 — Securing the Nation Against Advanced Cryptographic Attacks"

**F-05** EO 14412 §4(b)는 OMB에 90일 내 지침을 내도록 하고, 각 기관에 (i) HVA·고영향 시스템 인벤토리 검토, (ii) **키 설정(key establishment) PQC 전환 2030-12-31까지**, (iii) **전자서명 PQC 전환 2031-12-31까지**, (iv) 이행 계획 제출을 요구한다.
- tier: primary
- url: 위 F-04 (91 FR 38483, §4(b))
- 원문 발췌: "(ii) transition all HVAs and high impact systems to use PQC for key establishment by December 31, 2030; (iii) transition all HVAs and high impact systems to use PQC for digital signatures by December 31, 2031"

**F-06** EO 14412 §5(b): 국무장관이 NIST·DHS·국가사이버국장·전쟁부장관·DNI와 함께 **외국 정부와 산업계를 상대로 NIST가 표준화한 PQC로의 전환을 권고**하도록 규정한다. 즉 행정명령 안에 표준 외교 조항이 들어 있다.
- tier: primary
- url: 위 F-04 (§5(b))
- 원문 발췌: "The Secretary of State shall work with the Director of NIST, the Secretary of Homeland Security, the National Cyber Director, the Secretary of War, and the Director of National Intelligence (DNI) to identify and engage foreign governments and industry groups in key countries to encourage their transition to PQC algorithms standardized by NIST."

**F-07** EO 14412 §5(d): DHS(CISA)가 NIST와 협력해 **암호 자재명세(CBOM, cryptographic bill of materials) 최소요소** 공개지침을 명령 후 270일 이내에 발표한다. 목적은 하드웨어·소프트웨어 요소가 쓰는 암호 자산의 자동 평가다.
- tier: primary
- url: 위 F-04 (§5(d))
- 원문 발췌: "release public guidance describing the agencies' considered view as to the minimum elements for a cryptographic bill of materials. These elements shall enable the automated assessment of the cryptographic assets utilized by a hardware or software element."

**F-08** EO 14412 §6(c): FAR(연방조달규정) 개정 제안규칙을 180일 내 발표하고, **적용 계약자는 2030-12-31까지 NIST FIPS(PQC 포함)를 준수**하도록 요구한다.
- tier: primary
- url: 위 F-04 (§6(c))
- 원문 발췌: "publish a proposed rule amending the Federal Acquisition Regulation (FAR) to require covered contractors to comply by December 31, 2030, with NIST's FIPS, including all applicable FIPS incorporating PQC compliant algorithms."

**F-09** OMB M-26-15 「Execution of the Migration to Post-Quantum Cryptography」, 2026-06-24. 목표는 "mitigating as much quantum risk as feasible by December 31, 2030". 5단계: Phase 1 전략·발굴(2026–2027), Phase 2 파일럿·조기 전환(2027–2028), Phase 3 우선 전환(2028–2030, 키 설정), Phase 4 서명 전환(2031), Phase 5 전면 전환(2035). NIST IR 8547과 정렬.
- tier: primary
- source: OMB, M-26-15, 2026-06-24
- url: https://whitehouse.gov/wp-content/uploads/2026/06/m-26-15-execution-of-the-migration-to-post-quantum-cryptography.pdf
- 원문 발췌: "Phase 4 (Signature Migration – 2031)… Phase 5 (Full Migration – 2035)… complete the migration of remaining systems… by 2035."

**F-10** NIST IR 8547(2026) 「Transition to Post-Quantum Cryptography Standards」: NIST는 2030년 이후 양자취약 공개키 암호를 **deprecate**, 2035년 이후 **disallow**한다. 2030–2035 창은 저위험·레거시 시스템을 위한 것이며, EO 14412·M-26-15의 HVA·고영향 시스템 이른 마감(2030/2031)을 바꾸지 않는다.
- tier: primary
- source: NIST IR 8547 (2026)
- url: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf
- 원문 발췌: "NIST will deprecate quantum-vulnerable public-key cryptography after 2030 and disallow its use under NIST standards and guidelines after 2035… this window does not alter the earlier deadlines that apply to high value assets, high impact systems…"

**F-11** 2026-12-03 NIST 성명: "NIST has assessed the recent research results reported by Anthropic and remains confident in the security of our post-quantum cryptography standards." 두 행동: (1) 고위험·핵심 시스템 우선으로 PQC 전환을 "aggressively accelerate", (2) 양자취약 암호의 유효기간 전망 재평가. "NIST is assessing the adequacy of current quantum-vulnerable encryption standards and will soon release a revised and more aggressive deprecation timeline that emphasizes PQC deployment."
- tier: primary
- source: NIST, 2026-12-03
- url: https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security

**F-12** NSA는 2026-12-02 별도 보도자료·권고(CSA PP-26-4956, v1.0)에서 NSS(국가안보시스템) 운영자·공급자에게 PQC로의 전환을 "immediately accelerate"하라고 권고했다. "Frontier SI companies have engaged with the U.S. government to responsibly disclose recent discoveries that impact the security of some cryptographic systems currently in use. This threat, alongside the existing concerns about quantum computing, presents a significant threat to cryptographic systems protecting sensitive information." "Adversaries are already collecting encrypted information to decrypt once the capabilities become available."
- tier: primary(문서) / secondary(접근; nsa.gov가 자동 요청에 403을 반환해 CyberScoop 보도로 전문 대조)
- source: CyberScoop, "NSA urges faster move to quantum-resistant encryption", 2026-12-02
- url: https://cyberscoop.com/nsa-post-quantum-cryptography-advisory/
- 비고: nsa.gov 원문 URL(https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/)은 존재하나 자동 검증에서 403. 본문 인용은 보도 전문과 daily-03 원장 F-06 대조분을 따른다.

**F-13** NIST는 2024-08-13 PQC 표준 3종을 확정했다 — FIPS 203(ML-KEM, 키 설정), FIPS 204(ML-DSA, 전자서명), FIPS 205(SLH-DSA, 해시 기반 서명). CRYSTALS-Kyber→ML-KEM, CRYSTALS-Dilithium→ML-DSA, Sphincs+→SLH-DSA.
- tier: primary
- url: https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards

**F-14** 2026-12-02 기업 공동성명(54단어): "We strongly support the guidance issued by the U.S. government urging organizations to move to the algorithms in the National Institute of Standards and Technology (NIST) Post-Quantum Cryptography (PQC) standards and to accelerate the migration as soon as possible. We are working to support organizations and governments in implementing this change across the internet." 서명 8개사: Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, Oracle. (Anthropic 게시본에만 Meta 포함 9개사 표기.)
- tier: primary
- url: https://openai.com/index/joint-statement-post-quantum-cryptography/
- url: https://www.anthropic.com/news/joint-statement-post-quantum-cryptography
- 비고: 8 대 9 불일치는 `daily-03` 원장 U-03에 기록. 본문은 8개사(보도·OpenAI·Google 기준)로 쓰고 Meta는 확인되지 않는다고 밝힌다.

---

## B. 왜 '열쇠'가 먼저인가 — 선수집 후해독

**F-15** Cloudflare는 전환 순서의 이유를 이렇게 쓴다(원문): "Someone can record encrypted traffic today and store it until they find a way to break it, so traffic that has to stay private for years needs post-quantum encryption now. Authentication is different. Breaking it in the future doesn't expose conversations that have already happened. So authentication could come second, as long as it was done before anyone could break it. AI-accelerated research changed that… so we're hitting the gas on post-quantum authentication."
- tier: primary
- source: Cloudflare Blog, "Project Quantum Leap", 2026-12-03
- url: https://blog.cloudflare.com/project-quantum-leap/

**F-16** Apple iMessage PQ3(2024-02-21)는 "Level 3" 보안을 주장하며, 초기 키 설정과 지속적 재키잉 모두에 PQC를 적용한다. 다만 **발신자 인증**은 여전히 클래식 알고리즘을 쓴다: "these mechanisms can't be attacked retroactively with future quantum computers." 하이브리드 설계로 "the new cryptography is purely additive".
- tier: primary
- source: Apple Security Research, 2024-02-21
- url: https://security.apple.com/blog/imessage-pq3/
- 원문 발췌: "With PQ3, iMessage continues to rely on classical cryptographic algorithms to authenticate the sender… because these mechanisms can't be attacked retroactively with future quantum computers."

**F-17** Google Cloud PQC 로드맵(2026-08-11): SNDL(Store Now, Decrypt Later) 완화는 **2027년 말**, 무결성·부인방지(서명·PKI)는 **2028년 말**, 기반·키관리는 **2028년 말** 목표. 전체 PQC 준비는 **2029년**. Cloud KMS는 ML-KEM·ML-DSA·SLH-DSA를 GA로 제공.
- tier: primary
- source: Google Cloud Blog, 2026-08-11
- url: https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap

**F-18** NIST IR 8547도 장기 기밀성이 필요한 데이터를 보호하는 시스템에 가장 이른 전환을 요구한다.
- tier: primary
- url: 위 F-10
- 원문 발췌: "Systems that protect data with long-term confidentiality needs warrant the earliest transitions"

**I-01** (해석) EO의 두 마감(2030 키, 2031 서명)은 기술 난이도 순서가 아니라 **공격 시점의 비대칭**을 반영한다. 키 설정은 과거 트래픽을 소급해 해독할 수 있으므로 지금 노출되고, 서명은 미래의 위조만 막으면 되므로 1년 늦출 수 있다. Apple·Cloudflare·Google의 실제 전환 순서가 같은 논리를 따른다.
- tier: I
- 비고: 본문에서 해석으로 표시. EO 문서 자체가 이 이유를 명시하지는 않는다.

---

## C. 클라우드·플랫폼 — 민간은 이미 2027~2029

**F-19** Cloudflare: 2026-12-03 기준 "73% of browser-generated connections to Cloudflare are post-quantum encrypted today." 2029년 완전 PQC 계획을 **2027년으로 앞당겼다**: "We are accelerating that plan to complete the work next year, 2027." 일정: 2026년 내 내부 CA 등 핵심 구성요소, 2027 Q1 MTC(머클트리 인증서) 발급 준비, Q2 2027 PQC JWT·TLS·SSH, 2027년 말 전 제품 PQC 및 핵심 공급업체 요구.
- tier: primary
- url: https://blog.cloudflare.com/project-quantum-leap/

**F-20** Google: "We've been championing this transition since 2015 — and we accelerated our timeline to 2029." 2029년 PQC 전환 완료 목표. Chrome·인프라·클라우드에 NIST 표준 알고리즘 통합.
- tier: primary
- source: Google Security Blog, 2026-12-03
- url: https://blog.google/innovation-and-ai/technology/safety-security/post-quantum-cryptography-statement/
- url: https://blog.google/innovation-and-ai/technology/safety-security/cryptography-migration-timeline/ (2026-03-25, 2029 타임라인)

**F-21** Microsoft는 2029년까지 제품·서비스를 PQC로 전환하는 것을 목표로 타임라인을 앞당겼다. Azure CTO Mark Russinovich는 "the goal is to transition products and services to PQC by 2029"라고 썼고, BleepingComputer에 2029 대상이 "the entire portfolio of Microsoft's products and services"라고 답했다.
- tier: primary(블로그) / secondary(접근; microsoft.com이 자동 요청에 403)
- source: BleepingComputer, "Microsoft accelerates quantum-safe roadmap as risks grow", 2026-06-30
- url: https://www.bleepingcomputer.com/news/microsoft/microsoft-accelerates-quantum-safe-roadmap-as-risks-grow/
- 비고: microsoft.com 원문은 https://www.microsoft.com/en-us/security/blog/2026/06/30/microsoft-advances-quantum-safe-security-as-the-risk-timeline-shifts/ (403).

**F-22** Ethereum Foundation Protocol: "aiming for Ethereum L1 to be quantum-resistant across all three layers (execution, consensus, and data) by December 2029… Ethereum L1 should plan for Q-day happening as early as 2030." 이 목표는 "Google, Cloudflare, and Microsoft"의 2029 목표와 정렬한다고 명시했다.
- tier: primary
- source: Ethereum Foundation Blog, 2026-09-07
- url: https://blog.ethereum.org/2026/09/07/protocol-priorities

**F-23** 이더리움은 네 영역(합의 BLS 서명, 데이터 가용성, 계정 ECDSA, …)을 PQC로 바꾼다. EIP-8530(2026-12-03 생성)은 BLS를 XMSS(해시 기반 서명)로 교체하고, 집계는 STARK 증명으로 대체한다. EIP-8483 사전 등록 키가 없으면 포크 시 검증자에서 제외된다.
- tier: primary
- url: https://eips.ethereum.org/EIPS/eip-8530
- url: https://ethereum.org/roadmap/security/quantum-resistance/
- 비고: BLS 서명 ~96바이트 vs XMSS ~3,000바이트, leanVM이 250배 압축한다는 설명은 ethereum.org 로드맵 페이지.

**F-24** Ethereum Foundation은 "We do not believe a cryptographically relevant quantum computer is imminent"이라고 명시한다. 전환은 단일 사건이 아니라 다층·다년 마이그레이션이다.
- tier: primary
- url: https://pq.ethereum.org/

**I-02** (해석) 민간 클라우드의 완료 시점(2027~2029)이 연방 HVA 마감(2030~2031)보다 **빠르다**. 전환령이 속도를 정한 것이 아니라, 이미 앞서가던 민간의 일정에 정부가 뒤늦게 맞춘 셈이다. 이 역전이 이번 주 구조의 핵심이다.
- tier: I

---

## D. 디지털 자산 — 노출된 열쇠, 고치기 어려운 거버넌스

**F-25** 비트코인은 ECDSA와 슈노르 서명을 **secp256k1** 타원곡선 위에서 쓴다. BIP-340 슈노르 서명은 64바이트, 공개키는 32바이트(x-only). 기존 ECDSA는 DER 인코딩 최대 72바이트, 압축 공개키 33바이트.
- tier: primary
- source: BIP-340
- url: https://bips.dev/340/

**F-26** 2026-11-29 스냅샷(블록 978,029) 기준, 공개키가 이미 드러난 주소에 있는 비트코인은 **7,223,596 BTC = 유통량 20,121,042 BTC의 35.9%**. 내역: P2PK(항상 노출) 1,714,726 BTC(주소 39,463), P2WPKH 재사용 2,189,449 BTC, P2PKH 재사용 1,158,993 BTC, P2SH 재사용 1,147,926 BTC, P2WSH 재사용 796,412 BTC, P2TR(항상 노출) 216,089 BTC.
- tier: secondary(온체인 분석, 방법론 공개)
- source: ChainQuery, "Bitcoin Quantum Exposure", 2026-11-29
- url: https://chainquery.com/reports/quantum-exposure
- 비고: 같은 페이지가 BIP-361(2026-03) "over 34%", Wicked Smart Bitcoin 34.55%를 교차 언급. 방법론 v1.2 수정 이력 공개.

**F-27** 2026-12-03 기준 독립 집계는 **7,269,963 BTC = 36.1%**. 2009~2010년 블록 보상 21,953개 중 21,922개(1,096,100 BTC)가 아직 미사용 P2PK로 남아 있다. 이 초기 채굴자가 사토시라는 것은 '가설'이며 온체인으로 증명되지 않는다.
- tier: secondary(온체인 분석)
- source: Bitcoin Years, "The Quantum Ledger", 2026-12-03
- url: https://bitcoinyears.com/quantum/

**F-28** 2026-12-03 비트코인 개발자 9명 공동성명: "We are making the availability of post-quantum signatures in Bitcoin our top priority." "We intend to draft a set of proposals by the end of January 2027 for transacting safely on Bitcoin without relying solely on elliptic curve cryptography. They will include a post-quantum signature scheme, its integration into Bitcoin Script, and at least one new output type." "We are not aware of any concrete attacks, and have no non-public information, but feel the time to act is now."
- tier: primary(성명) / secondary(전문 인용)
- source: news.bitcoin.com, 2026-12-03
- url: https://news.bitcoin.com/technology/9-bitcoin-developers-make-joint-statement-prioritizing-quantum-defense/
- 비고: 서명자 Antoine Poinsot, Cory Fields, Greg Sanders, Jonas Nick, Matt Corallo, Michael Ford, Murch, Pieter Wuille, Tim Ruffing. 개인 자격이며 단체를 대표하지 않는다.

**F-29** BIP-360(Pay-to-Merkle-Root, P2MR, 상태 Draft)은 키 경로 지출을 제거해 **장기 노출(long exposure)** 공격에 저항한다. 다만 멤풀에서 공개키가 드러나는 **단기 노출(short exposure)** 은 PQC 서명 도입이 필요하다고 명시한다.
- tier: primary
- url: https://bips.dev/360/
- 원문 발췌: "proposed P2MR outputs are only resistant to 'long exposure attacks'… Protection against more sophisticated quantum attacks, including protection against private key recovery from public keys exposed in the mempool… may require the introduction of post-quantum signatures."

**F-30** 시장: 12/3 비트코인 장중 $50,910(코인메트릭스, 2024-08 이후 최저), 12% 하락. 12/4에는 $50,000 아래로 내려가 장중 $42,716까지 밀렸고 종가 **$45,038.94**. 이더리움은 12/4 장중 $1,351.96, 종가 **$1,417.01**.
- tier: secondary(거래소 집계·시세)
- source: Yahoo Finance chart API, BTC-USD/ETH-USD 일봉, 2026-12-04
- url: https://query1.finance.yahoo.com/v8/finance/chart/BTC-USD
- url: https://query1.finance.yahoo.com/v8/finance/chart/ETH-USD
- 비고: 거래소별 저점 차이. 12/3 저점은 $50,730(코인베이스)~$50,910(코인메트릭스)로 갈린다(`daily-03` U-04).

**F-31** 12/4 하락의 촉매는 복합적이다. ① WSJ 보도로 OpenAI의 11월 연환산 매출이 약 **$50B**로 내부 4분기 목표보다 약 **20%** 낮았다. ② 엔비디아가 10-Q를 기한 내 제출하지 못한다는 보도. ③ 11월 비농업 고용 **−6,000명**(예상 +86,000~90,000). ④ 달러지수 105 상회. 나스닥 −2.3%, S&P −1.0%.
- tier: secondary
- source: CNBC, 2026-12-04 / Yahoo Finance(AP), 2026-12-04
- url: https://www.cnbc.com/2026/12/04/fears-over-openais-revenue-target-weighs-on-nasdaq-futures.html
- url: https://finance.yahoo.com/markets/crypto/articles/cryptocurrencies-tumble-bitcoin-falls-below-134508383.html

**F-32** 12/4 청산은 $2.05B(코인글라스, 마크드차트 17:52 ET)에서 $3.47B(18:16 ET)로 집계가 갈렸고, 대부분 롱이었다. BTC 현물 ETF는 12/4 하루 **−$715.6M** 순유출(SoSoValue). 11월 ETF 순유출은 **−$6.2B**.
- tier: secondary(집계기관별 차이)
- source: FXStreet, 2026-12-04 / Marked Chart Wire, 2026-12-04
- url: https://www.fxstreet.com/cryptocurrencies/news/crypto-today-bitcoin-ethereum-xrp-extend-losses-amid-lingering-quantum-fears-202612042337
- url: https://markedchart.com/wire/crypto

**F-33** Citi의 Alex Saunders: 양자 리스크는 "a direct challenge to Bitcoin's investment case in a way it is not for Ether." 코인셰어즈 James Butterfill: "There has been no demonstrated attack that compromises Bitcoin, nor any evidence that its cryptographic security has suddenly failed."
- tier: secondary
- source: Yahoo Finance(AP), 2026-12-04 (F-31 URL)

**F-34** 12/4 장중 암호화폐 커뮤니티에서 '양자컴퓨터 없이 타원곡선을 공격하는 고전적 방법이 발견됐다'는 소문이 돌았다. 정부·기업·개발자 성명 어디에도 그런 발표는 없다. FXStreet는 "Rumors are circulating…"으로만 전했다.
- tier: secondary(소문)
- 비고: 본문에서 사실로 쓰지 않는다. U-04.

**I-03** (해석) 비트코인의 취약점은 수학만이 아니라 **거버넌스**다. 공개키가 이미 드러난 35.9%는 소유자가 서명 방식 변경에 동의해야 옮길 수 있고, 사토시 시대 코인·분실 지갑은 영원히 동의하지 않는다. 이더리움은 재단과 검증자 등록(EIP-8483)이라는 전환 주체가 있지만, 비트코인은 그 주체가 없다.
- tier: I
- 비고: Citi의 "BTC에 더 직접적"이라는 평가(F-33)와 BIP-360의 구조(F-29)를 연결한 해석.

---

## E. AI의 현금 장부 — 같은 주에 감사받은 매출

**F-35** WSJ 보도(12/4): OpenAI의 11월 말 연환산 매출은 약 **$50B**로, 내부 4분기 목표보다 약 **20%** 낮다. 최신 모델 GPT-6.2의 부진한 출시가 원인 중 하나로 전해졌다. 회사는 $1.25T 밸류에이션으로 $20B 조달을 진행 중이며 상장 계획을 내년으로 미뤘다.
- tier: secondary(WSJ 인용 보도)
- source: CNBC, 2026-12-04 (F-31 URL)
- url: https://www.cnbc.com/2026/12/04/fears-over-openais-revenue-target-weighs-on-nasdaq-futures.html
- 비고: OpenAI의 1차 공시가 아니라 보도다. 본문에서 "보도됐다"로 쓴다.

**F-36** 엔비디아는 2026-12-04(금) 분기(2026-10-25 종료) 10-Q를 기한 내 제출할 수 없다며 **Form 12b-25(NT 10-Q)** 를 제출했다. 사유: 2026-11-08 이사회가 CEO 젠슨 황과 Megaspeed International 전 임직원의 관계, 미국 법·사내규정 위반 여부, 수출통제 위반 여부에 대한 **독립 조사**를 개시했고, 그와 관련해 재무보고 내부통제(ICFR)의 **중대한 취약점**을 확인했다는 것. 조사는 진행 중이다.
- tier: primary
- source: NVIDIA, Form 12b-25 (NT 10-Q), 2026-12-04
- url: https://www.sec.gov/Archives/edgar/data/1045810/000104581026000095/q3fy27nt10-q.htm
- 비고: 이 공시는 AI 수요나 PQC와 무관하다. 본문에서 인과로 연결하지 않고, 같은 주에 공개된 별개의 '감사'로만 배치한다.

**I-04** (해석) 이번 주 AI는 세 번 감사받았다: ① 능력(수학적으로 무엇을 깰 수 있는가), ② 현금(매출이 capex를 정당화하는가), ③ 통제(재무보고가 신뢰할 수 있는가). PQC 전환령은 ①의 결과이고, OpenAI 보도는 ②, 엔비디아 NT 10-Q는 ③이다. 세 사건을 하나의 인과로 묶지는 않는다.
- tier: I

---

## F. 다른 배관 — 담보(collateral)와 금리

**F-37** 11/27 SRF $23.150B(국채 $22.75B + MBS $0.4B), 11/30 $41.668B(국채 $8.216B + MBS $33.451B + 기관채 $0.001B), 12/1 $34.010B. 11/27+11/30 합계 **$64.818B**. 11/30 담보의 **80.28%** 가 기관 MBS.
- tier: primary
- source: FRBNY repo results (F-00b)
- url: https://markets.newyorkfed.org/api/rp/all/all/results/last/12.json
- 확인: 33.451/41.668 = 0.8028

**F-38** 지준은 2026-07-15 $3.143T → 11/25 **$2.9637T**(−$179B). TGA는 11/30 **$1.0318T**(11/27 $965.6B → 하루 +$66.2B). ON RRP(Others) 11/30 **$0.242B**. RMP는 8/14 이후 네 구간 연속 0.
- tier: primary
- source: Federal Reserve H.4.1, FRBNY
- url: https://www.federalreserve.gov/releases/h41/
- 비고: 상세는 `daily-02` 원장 F-09~F-17, F-38.

**F-39** 12/4 시장 온도: 10년물 **5.022%**, 30년물 5.378%, VIX **21.67**(12/3 18.46 → +17.4%), 11월 고용 −6,000명. 12/9 FOMC에서 25bp **인상**이 컨센서스다.
- tier: secondary(시장 데이터·컨센서스)
- source: Yahoo Finance ^TNX/^VIX, 2026-12-04; CME·보도 컨센서스
- url: https://query1.finance.yahoo.com/v8/finance/chart/%5ETNX
- url: https://query1.finance.yahoo.com/v8/finance/chart/%5EVIX
- 비고: 인상 컨센서스는 `daily-02` 원장 F-23·F-28과 이번 주 보도 기준. 확정이 아니다.

**F-40** 2026-10-28 FOMC 의사록(11/18 공개): 고금리가 주가를 누르고 신용스프레드를 넓혔으며, **데이터센터 건설 금융의 하이일드 채권 스프레드 확대**가 특히 두드러졌다.
- tier: primary
- source: FOMC minutes, 2026-10-28
- url: https://www.federalreserve.gov/monetarypolicy/fomcminutes20261028.htm
- 비고: 상세는 `daily-02` 원장 F-26.

**F-41** 11/27 SRF 집행은 같은 날 OCC의 United Fidelity Bank 폐쇄 발표(17:55 UTC)보다 앞섰다. 파산과 SRF 급증의 인과는 공개 자료로 확인되지 않는다. 12월 초 SRF 급증의 주된 배경은 월말·국채 결제·TGA 증가다.
- tier: primary(시간 순서) + I(배경 해석)
- source: `daily-02` 원장 F-34~F-36
- 비고: 본문에서 "인과는 확인되지 않는다"고 명시한다.

**I-05** (해석) 열쇠와 담보는 서로 다른 시장이지만 같은 것을 값 매긴다 — **지급·신뢰가 반드시 이행된다는 보증의 가격**. 열쇠는 그 보증의 수학적 증거이고, 담보는 그 보증의 법적·금융적 증거다. 이번 주 두 시장이 동시에 할인한 이유는 하나로 증명되지 않는다. 다만 두 곳 모두 'AI의 검증된 산출'이 문제였다는 점은 같다.
- tier: I
- 비고: 인과 단정 금지. 본문에서 "같은 주, 같은 질문"으로만 쓴다.

---

## G. 한국 — 가장 늦은 마감, 가장 이른 의무

**F-42** 국가정보원은 2026-09-17 CSK 2026에서 「양자내성암호(PQC) 전환 종합 추진계획」을 공유했다. 2대 전략·6대 과제·59개 세부과제. 2027년부터 국가·공공 사이버보안 실태 평가에 PQC 전환을 반영하고, **2029년 1월 일부 PQC 알고리즘 탑재를 의무화**한다.
- tier: secondary
- source: ZDNet Korea, 2026-09-20
- url: https://zdnet.co.kr/view/?no=20260920204430

**F-43** 검증 대상 7종: 전자서명 4종(ALMer, HAETAE, ML-DSA, SLH-DSA), KEM 3종(ML-KEM, NTRU+, SMAUG-T). KEM은 2027년 1월 검증대상 선정 → 2028년 1월 검증 → 2029년 1월 탑재 의무. DSA는 2028년 1월 선정 후 2년 뒤 탑재 의무. 목표는 **2035년** 국가 전반 전환이며, 앞당기는 방안을 관련 부처와 협의 중이라고 밝혔다.
- tier: secondary
- source: ZDNet Korea, 2026-09-20 (F-42 URL)

**F-44** 과기정통부·KISA는 2026년 PQC 시범전환을 통신·금융·교통·국방·우주 **5개 분야**로 확장했다. 분야별 1개 컨소시엄, 총예산 **45억원**(분야별 9억원). 2025년 1차 사업은 에너지·의료·행정 3개 분야였다. 2030년까지 PQC 전주기 기술 자립, 2035년까지 민간 전환 독려가 목표다.
- tier: secondary(정부 보도자료 인용 보도)
- source: 연합뉴스, 2026-05-06 / 바이라인네트워크, 2026-01-28
- url: https://www.yna.co.kr/view/AKR20260506053400017
- url: https://byline.network/2026/01/28-578/

**F-45** KISA는 2026년 말까지 1차 PQC 전환 가이드를 공개할 계획이다. 핵심은 '암호 민첩성'과 암호 자산 목록(크립토 인벤토리)이며, 폐쇄망·프로그램 설치 제약 때문에 자동 탐지와 수동 분석을 병행해야 한다고 설명했다.
- tier: secondary(인터뷰·설명회)
- source: 데일리시큐, 2026-11-02 / 바이라인네트워크, 2026-01-28 (F-44 URL)
- url: https://www.dailysecu.com/news/articleView.html?idxno=209261

**I-06** (해석) 한국의 공식 완료 목표(2035)는 미국 연방(2030/2031), EU(2030/2035), 클라우드(2027~2029)보다 늦다. 그러나 **2029년 1월 KEM 탑재 의무**는 미국 연방의 2030년보다 이르다. 즉 한국은 '전체 완료'는 늦게 잡고, '특정 알고리즘 의무화'는 앞당기는 이중 일정이다.
- tier: I
- 비고: F-42·F-43과 F-05·F-19~F-22의 날짜 비교.

---

## H. 월가 시선 (Wall Street Lens) — 개인 계좌 제외

**F-46** BlackRock Investment Institute, 「2027 Global Investment Outlook」, 2026-12-02: 6년간 이어진 공급제약 국면이 2026년에 대부분 가격에 반영됐고, 초점이 **AI 인프라에서 AI를 채택하는 기업**으로 옮겨간다. 미국 주식 비중확대(O/W). "토큰 사용량은 경제적 가치가 아니다 — 컴퓨트 1달러당 창출되는 경제적 가치를 측정해야 한다." 높아진 금리로 **채권을 인컴 원천으로 복원**(단기 미 국채·우량 크레딧·EM 국채·사모크레딧 선호).
- tier: primary(IB 리포트) / secondary(당일 Vigil 주간 리포트 요약 경유)
- source: BlackRock Investment Institute, 2027 Outlook
- url: https://www.blackrock.com/us/individual/insights/blackrock-investment-institute/outlook
- 비고: 원문 전체를 직접 열람하지는 않았고, 2026-12-05 08:30 Vigil 주간 리포트의 요약과 대조했다. 본문에서는 '보고서가 그렇게 본다'로 쓴다.

**F-47** J.P. Morgan Asset Management, 「Review of markets over November 2026」, 2026-12-01: 11월 AI 신뢰 위기의 배경은 ① 중간선거 블루 스윕에 따른 데이터센터 건설 반대 우려, ② 엔비디아 리더십 불확실성, ③ Anthropic IPO 호조에도 남은 밸류에이션 우려. capex 둔화 우려는 반도체를 가장 세게 때렸고 하이퍼스케일러는 상대적으로 선방. 같은 달 **코어 채권이 테크 변동성의 분산자** 역할. 상품 −9.4%, 유가 −19%, 금은 유동성 확보 매도로 하락.
- tier: primary(IB 리포트) / secondary(Vigil 요약 경유)
- source: J.P. Morgan Asset Management, Monthly Market Review
- url: https://am.jpmorgan.com/gb/en/asset-management/adv/insights/market-insights/market-updates/monthly-market-review/
- 비고: F-46과 같은 방식.

**F-48** 위 두 건은 `work/weekly-2026-12-05/vigil-reports/weekly-2026-12-05.json`의 8절에서 추린 것이다. 이 리포트에는 개인 보유 8종목·계좌·크립토 수량이 포함되어 있으나, Weekly No.09의 '월가 시선'은 **거시·자본·산업 흐름 2건만** 쓰고 개인 보유·계좌·수익률은 전부 제외한다.
- tier: primary(편집 규칙)
- 비고: brief의 절대 규칙.

---

## I. 본문에 쓰는 핵심 산술 (검산 완료)

| 항목 | 계산 | 결과 |
|---|---|---|
| 2026-12-05 → 2030-12-31 | 달력 일수 | **1,487일 (4.07년)** |
| 2026-12-05 → 2031-12-31 | 달력 일수 | **1,852일 (5.07년)** |
| 2026-12-05 → 2027-12-31 | 달력 일수 | **756일 (2.07년)** |
| 2026-12-05 → 2029-12-31 | 달력 일수 | **1,122일 (3.07년)** |
| SRF 이틀 합계 | 23.150 + 41.668 | **$64.818B** |
| 11/30 MBS 비중 | 33.451 ÷ 41.668 | **80.28%** |
| BTC 노출 비중 | 7,223,596 ÷ 20,121,042 | **35.90%** |
| P2PK 비중 | 1,714,726 ÷ 20,121,042 | **8.52%** |
| ML-DSA-65 서명 ÷ 슈노르 | 3,309 ÷ 64 | **51.7배** |
| BLS ÷ XMSS(대략) | 96 ÷ 3,000 | **1/31 (31배 큼)** |
| 2030 키 마감까지 남은 비율(오늘 기준) | 1,487일 | **약 4년 1개월** |

## J. 미확인·발표 예정 (본문에서 사실로 쓰지 않음)

- **U-01** 12/2에 무엇이 발견되었는지. 3기관 성명·NSA 권고·기업 성명 어디에도 구체적 내용이 없다.
- **U-02** 영향을 받은 암호 체계의 범위. 성명은 "some cryptography currently in use"라고만 쓴다.
- **U-03** Meta가 실제로 서명했는지. Anthropic 게시본에만 이름이 있고 OpenAI·Google 게시본·보도에는 없다.
- **U-04** '양자컴퓨터 없이 타원곡선을 깨는 고전적 공격' 소문. 어떤 기관·회사도 발표하지 않았다(12/4 FXStreet).
- **U-05** NIST의 "revised and more aggressive deprecation timeline" — 발표 예정, 날짜 미정(F-11).
- **U-06** 사토시 시대·분실 지갑의 정확한 규모. P2PK 미사용 1.096M BTC는 확인되지만, 그중 '영구 분실'이 얼마인지는 증명되지 않는다.
- **U-07** 한국의 전환 목표 단축 여부. 국정원은 "관련 부처와 협의 중"이라고만 밝혔다(F-43).
- **U-08** Microsoft 2029의 정확한 범위. 원문 블로그가 자동 접근 403이라 BleepingComputer 인용에 의존한다.
- **U-09** 비트코인 개발자 제안이 실제 소프트포크로 채택될지. 2027년 1월 초안은 아직 나오지 않았다.
- **U-10** 12/4 청산 총액($2.05B~$3.47B)과 ETF 유출($715.6M)의 단일 값. 집계기관·기준 시각이 다르다.
- **U-11** OpenAI 매출 수치의 1차 공시. WSJ 보도이며 OpenAI가 공시한 수치가 아니다.
- **U-12** 이번 주 암호화폐 하락에서 '양자 공포'와 'AI 매출·금리'의 기여도 분해. 어떤 기관도 분해하지 않았다.

## K. 출처 위계 요약

- **1차(primary)**: CISA 3기관 공동성명, EO 14412(백악관·연방관보 91 FR 38483), OMB M-26-15, NIST IR 8547·NIST 성명·FIPS 203/204/205, Cloudflare Project Quantum Leap, Google Security Blog·Google Cloud PQC 로드맵, Apple PQ3, Ethereum Foundation Protocol Priorities·EIP-8530·pq.ethereum.org, BIP-340·BIP-360, NVIDIA Form 12b-25, FRBNY repo results·H.4.1·FOMC minutes, BlackRock 2027 Outlook, J.P. Morgan Monthly Market Review.
- **2차(secondary)**: ZDNet Korea, 연합뉴스, 바이라인네트워크, 데일리시큐, CyberScoop, BleepingComputer, 반도체·시장 보도(CNBC, Yahoo/AP, FXStreet, TradingView), 온체인 분석(ChainQuery, Bitcoin Years), news.bitcoin.com.
- **단일출처·주의**: Meta 서명 여부(Anthropic 게시본), 사토시 가설(Bitcoin Years), OpenAI 매출(WSJ 인용), 12/4 청산 총액(집계기관별 편차).

## L. 집필 논지와 구성 (I)

**논지**: 이번 주 AI는 두 개의 장부에서 동시에 감사받았다. 하나는 **능력의 장부**(무엇을 깰 수 있는가 — 11/30 격자 논문 → 12/2 전환령 → 12/3~4 디지털 자산 재가격), 다른 하나는 **현금의 장부**(매출이 capex를 정당화하는가 — 12/4 OpenAI 매출 미달 보도 → AI주·위험자산 매도 → 금리·담보 배관). PQC 전환령은 첫 번째 장부의 결론이고, SRF $64.8B는 두 번째 장부의 그림자다. 둘을 하나의 인과로 묶지 않되, 같은 주에 같은 질문이 제기됐다는 사실을 구조로 쓴다.

**구성**:
1. 리드 — 12/2 성명, 12/3 $50,910, 12/4 $45,039, 11/27~30 SRF $64.818B. 네 장면.
2. 이번 주의 네 장면 (표) — Daily-02·Daily-03 링크.
3. 바뀐 것은 법이 아니라 속도 — EO는 6월에 있었고, 12/2 성명은 '가속'만 말했다. NIST의 '더 공격적인 폐기 일정' 예고.
4. 전환령의 실제 요구 (표) — 2030 키·2031 서명·CBOM·FAR·국무부 표준 외교.
5. 왜 열쇠가 먼저인가 — SNDL, Cloudflare·Apple·Google의 순서.
6. 클라우드 2027~2029 — 민간이 연방보다 빠르다. 인벤토리·암호 민첩성·하드웨어.
7. 디지털 자산 — 35.9% 노출, P2PK 1.71M, 개발자 9인, BIP-360, 이더리움 XMSS, 거버넌스.
8. 현금 장부 — OpenAI $50B(−20%), 엔비디아 NT 10-Q, 고용 −6,000, 10년 5.02%, SRF 80.3% MBS.
9. 한국 — 2029 KEM 의무, 2035 완료, 45억원 시범, 이중 일정.
10. Signal assessment (5 markers).
11. What to watch — 12/9 FOMC, NIST 폐기 일정, 2027-01 비트코인 초안·NIS KEM 선정, 2027 Cloudflare, 2029 Google·MS·Ethereum, 2030/2031 연방, 2030/2035 EU, 2035 NIST·한국.
12. 약한 고리 — 9~10개.
13. Sources — 1차/2차.
14. Wall Street Lens — BlackRock·JPM 2건, 개인 계좌 제외.
15. One line.

**영역 선택**: 지정학 `#B23A2E`. 이유 — ① 행정명령 자체에 국무부의 대외 표준 확산 조항(F-06)이 있다. ② 미국·EU·한국의 마감이 갈리고(F-09·F-42), 민간 클라우드는 그보다 빠르다(F-19~F-22). ③ '누가 암호의 기준을 정하는가'가 이번 주의 실제 쟁점이다. 기술 영역(`#2A5CA8`)은 Daily-03이 이미 썼다.

## M. 감사 반영 이력

- (집필 전) 원장 봉인. 독립 검증 후 수정 사항을 이 표에 추가한다.
