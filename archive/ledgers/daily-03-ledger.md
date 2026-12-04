# Daily No.03 — 1차 출처 원장 (Ledger)

- **슬러그**: `daily-03` / `daily-03-en`
- **제목(KO)**: 그 공격은 비트코인이 쓰지 않는 암호를 향했다 — 54단어 성명, 8개사 서명, 그리고 −12%로 답한 시장
- **제목(EN)**: The Attack Was on Cryptography Bitcoin Doesn't Use — a 54-Word Statement, Eight Signatures, and a Market That Answered −12%
- **주 영역**: 기술 (Technology) `#2A5CA8`
- **발행일**: 2026-12-04 (KST) / 기준 시점: 2026-12-04 10:00 KST (미 동부 12월 3일 20:00 ET 이후)
- **봉인 시각**: 2026-12-04 10:20 KST
- **인출일**: 아래 URL은 2026-12-04(KST)에 직접 열어 원문을 확인했다. `F` = 원문 대조 완료, `U` = 미확인·발표 예정.
- **작성**: 제작 에이전트 (글 쓰는 범고래 / ORCA)
- **규칙**: 본문은 이 원장의 F 항목만 사실로 쓴다. F가 아닌 것은 해석(I) 또는 미확인으로 표시한다. 실명 비노출.

> 표기: 금액은 달러. `$1B` = 10억 달러. `as_of`는 수치의 기준 시점. 시각은 명시하지 않으면 UTC.

---

## A. 정부 문서 — 2026-12-02 (3기관 공동성명·NSA 권고)

**F-01** 2026-12-02, 미국 ONCD(Office of the National Cyber Director, 국가사이버국장실 — 백악관 직속)·NSA(국가안보국)·CISA(사이버보안·인프라보안국)가 공동성명 「Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities」를 발표했다. 제목부: "Importance of Coordination Across Industries to Protect our Digital Infrastructure and the American People". CISA 게시일 표기 "Released December 02, 2026".
- tier: primary
- source: CISA, Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities, 2026-12-02
- url: https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities
- url: https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/ (NSA 게시본, "Press Release | Dec. 2, 2026", 동일 전문)

**F-02** 공동성명의 핵심 문단(원문): "The latest generation of SI models—so-called “frontier” models—developed by U.S. companies has demonstrated the capability to solve some of the most complex and previously unsolved problems in the field of mathematics. These problem-solving capabilities have real implications for the digital security systems—often referred to as “cryptographic” systems—that secure our communications systems and other digital infrastructure."
- tier: primary
- 비고: 문서는 'AI'가 아니라 **SI(Super Intelligence)**라는 표기를 쓴다. 문서 안에 'quantum computer'라는 표현은 등장하지 않는다(전문 대조).

**F-03** 같은 성명의 평가 문장(원문): "Recently, American SI companies have disclosed discoveries that impact the security of some cryptography currently in use. Our current assessment, in consultation with these technology companies, is that recent SI advances do not present an immediate and widespread threat to that cryptography." 이어 "it is incumbent upon industry and the government to work together to expeditiously upgrade our digital infrastructure"라고 썼다.
- tier: primary
- 비고: 어느 암호 체계가 영향을 받았는지는 명시하지 않았다.

**F-04** 같은 성명의 행정명령 언급(원문): "In June, President Trump signed Executive Order 14412 (“Securing the Nation Against Advanced Cryptographic Attacks”) to accelerate the nation’s transition to a post-quantum cryptography readiness posture. As SI capabilities have advanced, the Administration has further accelerated this effort…"
- tier: primary
- 비고: 이 문장이 성명에서 '가속'의 유일한 구체적 근거다. 새 마감일·새 표준·새 지침은 이 성명에 없다.

**F-05** EO 14412는 2026-06-22 서명, 2026-06-25 연방관보 게재(91 FR 38483, 문서번호 2026-12909). 주요 일정: (i) 고가치자산(HVA)·고영향 시스템의 **키 설정(key establishment) PQC 전환 2030-12-31**까지, (ii) **전자서명 PQC 전환 2031-12-31**까지, (iii) NIST 내부 파일럿 2027-12-31까지, (iv) CISA의 암호 자재명세(CBOM) 최소요소 공개지침 명령 후 270일 이내, (v) FAR 개정 제안규칙 180일 이내·계약자 2030-12-31 준수.
- tier: primary
- source: The White House, Executive Order 14412, "Securing the Nation Against Advanced Cryptographic Attacks", 2026-06-22
- url: https://www.whitehouse.gov/presidential-actions/2026/06/securing-the-nation-against-advanced-cryptographic-attacks/
- url: https://www.federalregister.gov/documents/2026/06/25/2026-12909/securing-the-nation-against-advanced-cryptographic-attacks
- 원문 발췌: "(ii) transition all HVAs and high impact systems to use PQC for key establishment by December 31, 2030; (iii) transition all HVAs and high impact systems to use PQC for digital signatures by December 31, 2031"

**F-06** 2026-12-02 NSA는 별도 보도자료 「NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems」와 사이버보안 권고(CSA) 「Immediate Actions to Push Toward Post-Quantum」(문서번호 PP-26-4956, v1.0)를 냈다. 보도자료 원문: "NSA advises National Security Systems (NSS) owners, operators, and vendors to immediately accelerate the transition to post-quantum cryptography (PQC)." "Frontier SI companies have engaged with the U.S. government to responsibly disclose recent discoveries that impact the security of some cryptographic systems currently in use. This threat, alongside the existing concerns about quantum computing, presents a significant threat to cryptographic systems protecting sensitive information." "Adversaries are already collecting encrypted information to decrypt once the capabilities become available."
- tier: primary
- url: https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/
- 비고: 3기관 공동성명보다 강한 어조("significant threat", "immediately")를 쓰지만, 대상은 NSS(국가안보시스템) 운영자·공급자다. NSS 정의는 연방기관을 위해 운용되는 정보·지휘통제·무기체계·암호 업무 시스템(Ars Technica 설명, 2차).

**F-07** 같은 보도자료가 요구한 즉시 조치: 암호 의존성 목록화, 펌웨어 서명·하드웨어 신뢰 루트 우선, 조달 시 CNSA 2.0 요구, 필드 장비 전환계획(필요시 하드웨어 교체), 암호 민첩성(향후 알고리즘 교체를 위한 처리능력·메모리), 취약 시스템 추적·보고. 권고 문서는 TLS 1.3·PQC 인증서·코드서명 교체 등 6개 조치를 담았다.
- tier: primary(NSA 보도자료) / 2차(권고 세부는 ISOClive 정리)
- url: https://isoclive.substack.com/p/nsa-post-quantum (CSA PP-26-4956 세부 정리, 2026-12-03)

**F-08** CNSA 2.0(Commercial National Security Algorithm Suite 2.0)에 따라 국가안보 분야 신규 조달은 2027-01-01부터 양자내성 알고리즘을 요구한다. NSA 권고는 그 30일 전에 나왔다.
- tier: secondary
- source: CyberScoop, "NSA urges faster move to quantum-resistant encryption", 2026-12-02
- url: https://cyberscoop.com/nsa-post-quantum-cryptography-advisory/

**F-09** 2026-12-03 NIST 성명 「NIST Statement on Implications of Recent Research on Cryptographic Security」: "NIST has assessed the recent research results reported by Anthropic and remains confident in the security of our post-quantum cryptography standards." 두 가지 행동을 요구 — (1) 고위험·핵심 시스템 우선으로 PQC 전환을 "aggressively accelerate", (2) 양자취약 암호의 유효기간 전망을 재평가. "NIST is assessing the adequacy of current quantum-vulnerable encryption standards and will soon release a revised and more aggressive deprecation timeline that emphasizes PQC deployment."
- tier: primary
- url: https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security
- 비고: "곧 더 공격적인 폐기 일정"은 아직 발표되지 않았다(U-06).

**F-10** NIST는 2024-08-13 PQC 표준 3종을 확정했다 — FIPS 203(ML-KEM, 범용 키 설정), FIPS 204(ML-DSA, 전자서명), FIPS 205(SLH-DSA, 해시 기반 서명). 명칭은 CRYSTALS-Kyber→ML-KEM, CRYSTALS-Dilithium→ML-DSA, Sphincs+→SLH-DSA.
- tier: primary
- source: NIST, "NIST Releases First 3 Finalized Post-Quantum Encryption Standards", 2024-08-13
- url: https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards

---

## B. 기술 — Anthropic 논문 4편 (2026-11-30)과 외부 평가

**F-11** 2026-11-30 Anthropic은 격자 암호(lattice cryptography)에 관한 이론 논문 4편을 공개했다. 공식 발표(X @AnthropicAI, 2026-11-30 23:01 UTC) 원문 발췌: "The results do not have practical, real-world consequences for today’s security systems. The main result from one paper is an algorithm that, in theory, solves some of the math problems behind two “post-quantum” standards (ML-KEM and ML-DSA) on quantum computers asymptotically faster than previously-known methods. But it does so only for very large key sizes… For real-world key sizes, the method is still dramatically slower than the methods that already exist. We tested whether it could be extended to pose a practical threat to widely-deployed security schemes—it could not."
- tier: primary
- url: https://x.com/AnthropicAI/status/2127538548119339339 (전문은 nitter 미러에서 대조: https://nitter.gq/AnthropicAI/status/2127538548119339339)

**F-12** 같은 발표에서 Anthropic이 밝힌 신뢰도 변화(원문): "These results do, however, lower our long-term confidence in structured lattices, on which both schemes rely; we see the results as a limited signal that weaknesses in structured lattices could be found in the future. Notably, though, the other three papers we’re releasing today raise our overall confidence in unstructured lattices." 공개 절차: "We shared these results, which were found using unreleased Claude models, in draft form with a group of outside cryptographers and the US government." 권고: "We recommend continuing the transition to post-quantum cryptography, using hybrid setups and agile systems that can be switched quickly if flaws are found in any given method."
- tier: primary
- 같은 발표의 링크: CIRG 성명(cirg.org/statements/1/), 논문 저장소(github.com/anthropics/formal-math, lattices 폴더)

**F-13** 논문 1편의 초록(원문): "We give quasi-polynomial-time quantum algorithms for several lattice problems… For module lattices of polylogarithmic rank over power-of-two cyclotomic rings, we approximate SVP, SIVP and CVP within a factor linear in the dimension. In this setting we also solve random instances of search Module-LWE with short secret and error… The algorithms are galactic: the bounds on their running times are asymptotic, and the algorithms are not practical for the parameter sets of ML-KEM and ML-DSA."
- tier: primary
- source: Anthropic, "Galactic quasi-polynomial quantum algorithms for integral and module lattices", 2026-11
- url: https://raw.githubusercontent.com/anthropics/formal-math/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf

**F-14** CIRG(Cryptography Incident Review Group, 암호 사고 검토 그룹) 성명 「Initial Assessment of Anthropic’s Findings on Lattice Cryptography」, 2026-11-30. "On November 16th, Anthropic shared with several of us a collection of mathematical results…" "Anthropic said it found no improvement in classical (non-quantum) attacks on any mainstream lattice cryptosystems of either flavor, or in quantum attacks on the unstructured ones. Moreover, other findings in its report strengthen the theoretical foundation for cryptography based on unstructured lattices." NIST 표준에 대해서는 "Anthropic’s attack algorithm requires vastly more computation than the best previously known attacks… the scale of the new attack is galactic." 각주 2: "even (say) 2^1000 quantum operations would be far below its cost for the smallest parameter sets (ML-KEM-512 and ML-DSA-44), even under assumptions favorable to the attacker."
- tier: primary
- url: https://cirg.org/statements/1/

**F-15** CIRG 권고(원문): "We recommend continuing the transition to post-quantum cryptography." + "We recommend that those adopting the current NIST standards choose the highest security level each application can support. We also encourage hybrids that combine schemes based on different mathematical foundations, and we recommend designing agile systems so that individual schemes can be replaced quickly if the need arises." + "we strongly recommend that NIST and other bodies prioritize standardizing additional public-key cryptosystems based on diverse designs, even at some cost in efficiency."
- tier: primary
- url: https://cirg.org/statements/1/

**F-16** CIRG 구성원 수는 21명으로 보도됐다. 성명 자체는 "several of us"라고만 쓴다.
- tier: secondary
- source: Decrypt, "Morning Minute: Bitcoin Plummets as The NSA Warns Post-Quantum Crypto Needed Now", 2026-12-03
- url: https://decrypt.co/384468/morning-minute-bitcoin-plummets-as-the-nsa-warns-post-quantum-crypto-needed-now

**F-17** 스콧 애런슨(텍사스대 오스틴, 양자컴퓨팅 이론) 블로그 「Now It Can Be Told」, 2026-11-30 18:17. 핵심 기술 지적(원문): "even while the scaling of the attack is n^O(log n) (where n is the “structure degree”) for any fixed lattice rank r, it’s also exponential in poly(r)." 같은 글의 각주적 지적: "Noah Stephens-Davidowitz points out… that the NIST standard ML-KEM-512 uses only r=2—so in that case, the new attack is considered to be impractical “merely” because the constant factors are galactic. Personally, I’m deeply uncomfortable with any cryptosystem whose security rests only on constant factors… astronomical constants can be and often are astronomically improved."
- tier: primary
- url: https://scottaaronson.blog/?p=10405

**F-18** 애런슨은 11월 27일 글에서 "I have specific information that the labs will soon release a major breakthrough in theoretical cryptanalysis"라며 "will not lead to imminent danger for any currently deployed cryptosystems"라고 썼다. 사흘 뒤 논문이 나왔다.
- tier: secondary
- source: The Quantum State, "Aaronson: AI cryptanalysis breakthrough soon", 2026-11-27
- url: https://quantumstate.news/news/2026/11/27/scott-aaronson-says-ai-labs-will-soon-release-theoretical-cryptanalysis

**F-19** 논문 4편 중 RSA를 다룬 것은 없다. 11월 말 SNS에서 돌던 'RSA가 깨졌다'는 주장은 논문 내용과 다르다.
- tier: secondary
- source: VibeMathLab, "Anthropic's quantum attack on post-quantum encryption (ML-KEM)", 2026-11-30
- url: https://vibemathlab.com/news/anthropic-post-quantum-ml-kem-announcement-2026-11
- 비고: 원 논문 초록(F-13)과 CIRG 성명(F-14) 어디에도 RSA가 등장하지 않는 것으로 교차 확인.

**F-20** 논문·증명은 동료평가를 거치지 않았고, 저장소에는 AI 모델이 작성한 컴퓨터 검증 버전이 함께 있다.
- tier: secondary
- source: VibeMathLab, 2026-11-30 (위 URL), Nature, "Anthropic releases quantum code-breaking algorithm — but the Internet is safe for now", 2026-12-01
- url: https://www.nature.com/articles/d41586-026-03913-3

**F-21** MIT 암호학자 Yael Kalai(네이처 인용): "Nothing in the world we live in has changed at all." (알고리즘이 '이론의 나라'에 있다는 뜻)
- tier: secondary
- source: Nature, 2026-12-01 (위 URL)

---

## C. 기업 공동성명 (2026-12-02) — 서명자 명단의 8 대 9

**F-22** 기업 공동성명 전문(54단어): "We strongly support the guidance issued by the U.S. government urging organizations to move to the algorithms in the National Institute of Standards and Technology (NIST) Post-Quantum Cryptography (PQC) standards and to accelerate the migration as soon as possible. We are working to support organizations and governments in implementing this change across the internet."
- tier: primary
- 확인: 단어 수 54(직접 계수). 문단 1개. 날짜·의무·기술적 주장·대상 시스템은 없다.

**F-23** Anthropic 게시본(2026-12-02)의 서명자 명단은 **9개사**: "A joint statement from Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI, and Oracle".
- tier: primary
- url: https://www.anthropic.com/news/joint-statement-post-quantum-cryptography

**F-24** OpenAI 게시본(2026-12-02)의 서명자 명단은 **8개사**: "A joint statement from Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, and Oracle." (Meta 없음)
- tier: primary
- url: https://openai.com/index/joint-statement-post-quantum-cryptography/

**F-25** Google 게시본(2026-12-03)도 같은 8개사 표기: "we've signed on to the following statement, alongside Amazon, Anthropic, Apple, Cloudflare, Microsoft, OpenAI, and Oracle". (Meta 없음) 같은 글에서 Google은 "We’ve been championing this transition since 2015 — and we accelerated our timeline to 2029"라고 밝혔다.
- tier: primary
- source: Google Security Blog(Heather Adkins, VP Security Engineering), "Supporting the U.S. government's guidance on post-quantum cryptography", 2026-12-03
- url: https://blog.google/innovation-and-ai/technology/safety-security/post-quantum-cryptography-statement/

**F-26** 주요 보도는 모두 8개사로 셌다(Reuters, CNA, Euronews, AA, Al Jazeera, The Block).
- tier: secondary
- url: https://www.channelnewsasia.com/business/anthropic-others-support-us-post-quantum-encryption-guidance-6601261 (CNA, 2026-12-03)
- url: https://www.euronews.com/2026/12/03/big-tech-backs-us-call-for-post-quantum-cryptography-as-soon-as-possible-amid-ai-driven-cy (Euronews, 2026-12-03)
- 비고: 9개사 표기는 Anthropic 게시본에서만 확인됐다. Meta가 실제로 서명했는지는 확인되지 않는다(U-03).

**F-27** Cloudflare CEO Matthew Prince, 2026-12-02 밤 X 게시(원문): "Do not ignore this. Do not underestimate it. Yes, we were briefed on something. Yes, it’s a big deal. No, we can’t give you all the details yet. But it is urgent to move encrypted systems to post-quantum (maybe more appropriately called post-AI) standards."
- tier: primary(게시물) / 2차(인용 경유)
- url: https://simonwillison.net/2026/Dec/3/matthew-prince/ (전문 인용, 2026-12-03)
- url: https://www.aljazeera.com/economy/2026/12/3/tech-giants-urge-shift-to-post-quantum-encryption-after-us-govt-warning

**F-28** Cloudflare 블로그 「Project Quantum Leap: Cloudflare will be fully post-quantum in 2027」, 2026-12-03 12:13 UTC. 핵심: "Earlier this year we announced we planned to be fully post-quantum by 2029. We are accelerating that plan to complete the work next year, 2027." 이유(원문): "When we started upgrading to post-quantum cryptography in 2016, the reason was quantum computers. AI-accelerated research has given us a second reason, and a reason to move faster." "For us, that means moving every system that depends on RSA or elliptic curve cryptography (together, sometimes called classical cryptography) to post-quantum cryptography, two years sooner than we’d planned." 현재 상태: "73% of browser-generated connections to Cloudflare are post-quantum encrypted today." 일정: 2026년 내 내부 CA 등 핵심 구성요소, 2027 Q1 MTC(머클트리 인증서) 발급 준비, Q2 2027 PQC JWT·TLS·SSH, 2027년 말 전 제품 PQC 및 핵심 공급업체 요구.
- tier: primary
- url: https://blog.cloudflare.com/project-quantum-leap/

**F-29** Cloudflare 블로그는 'briefed'라는 단어를 쓰지 않고, 어떤 AI 회사·연구·발견인지도 명시하지 않는다. RSA·타원곡선이 깨졌다고도 쓰지 않는다.
- tier: primary(원문 부재 확인)
- url: 위 F-28

---

## D. 시장 — 2026-12-03

**F-30** 비트코인은 2026-12-03(목) 장중 $50,910.18까지 밀렸다(코인메트릭스, CNBC 인용). 2024년 8월 이후 최저. 같은 시각 12% 하락한 $52,124.24.
- tier: secondary(거래소 집계)
- source: CNBC, "Bitcoin drops 12% as quantum security worries grow", 2026-12-03 10:19 UTC(갱신)
- url: https://www.cnbc.com/2026/12/03/bitcoin-btc-crypto-quantum-security-risks.html

**F-31** 로이터 집계로는 장중 $50,861, 낙폭 "nearly 14%". 이더리움 −4.44% $1,583. 전 세계 암호화폐 시가총액이 24시간에 약 $2,000억 줄어 $2조 아래로 내려갔다(2024년 9월 이후 처음, 코인게코). 코인글라스 집계 청산 $18억6,000만, "almost entirely" 롱.
- tier: secondary
- source: Reuters(livemint 게재), "Crypto market value plunges below $2 trillion after big tech encryption warning", 2026-12-03
- url: https://www.livemint.com/market/cryptomarket-value-plunges-below-2-trillion-after-big-tech-encryption-warning-11796325827068.html

**F-32** 코인데스크: 비트코인 10% 이상 하락해 $53,000 아래, 11월의 2년 저점($55,500 부근)을 뚫었다. 24시간 청산 $14억 이상, 90%가 롱. 최대 단일 청산은 하이퍼리퀴드의 BTC 롱 $4,200만. ZEC −10%, HYPE −9%, SOL −8%, ETH −6%($1,540 부근), XRP 90센트 아래. "Rates aren't helping. Talk of a half-point Fed hike has resurfaced, and the 10-year Treasury yield is back above 5%."
- tier: secondary
- source: CoinDesk live blog, 2026-12-03
- url: https://www.coindesk.com/markets/2026/12/03/live-updates-bitcoin-nosedives-below-usd53-000-as-quantum-fears-grip-crypto

**F-33** 더블록: 24시간 청산 $20억 이상, 롱 $19억, 청산된 트레이더 24만7,000명 이상, BTC 포지션 $13억, 최대 $4,210만 하이퍼리퀴드 BTC-USD 롱. BTC 약 15% 하락해 $51,000 부근, ETH −11%, SOL −13%, XRP −9%, GMCI30 −11.5%.
- tier: secondary
- source: The Block, "Bitcoin plunges 15% amid renewed cryptography warnings as liquidations top $2 billion", 2026-12-03 12:21 UTC
- url: https://www.theblock.co/news/markets/2026-12-03-bitcoin-plunges-15-amid-renewed-cryptography-warnings-as-liquidations-top-2-billion-449627
- 비고: 매체별 청산 총액이 $13억~$20억7,000만으로 갈린다(U-05).

**F-34** 코인게코 시세(2026-12-04 10:03 KST 조회): BTC $52,941, 24시간 −10.72%, 시가총액 $1조655억. ETH $1,610.42, 24시간 −3.01%, 시가총액 $1,970억.
- tier: secondary(시장 데이터)
- url: https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true&include_market_cap=true

**F-35** 코인베이스 BTC-USD 1시간봉(2026-12-02 00:00 ~ 12-04 02:00 UTC): 12-03 00:00 UTC 시가 $58,857, 12-03 12:00 UTC 봉 저가 **$50,730.05**, 12-03 16:00 UTC 봉 고가 $55,003.61, 12-04 00:00 UTC 종가 $52,776.37, 12-04 01:00 UTC $52,998.
- tier: secondary(거래소 데이터)
- url: https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=3600&start=2026-12-02T00:00:00Z&end=2026-12-04T02:00:00Z
- 비고: 저점은 거래소·집계기관별로 $50,730~$51,289로 갈린다(U-04).

**F-36** 코인게코 시간별 집계로 ETH 저점은 약 $1,506(12-03 14:00 UTC), 12-03 17:00 UTC $1,635까지 반등.
- tier: secondary
- url: https://api.coingecko.com/api/v3/coins/ethereum/market_chart?vs_currency=usd&days=2

**F-37** 비트코인은 온체인 실현가격(realized price, 전체 유통 물량이 마지막으로 이동한 가격의 가중평균) $52,800~$52,900을 터치했다. 2023년 3월 이후 처음. 글래스노드·크립토퀀트 판독. 같은 자료: 12월 2일(수) 미국 현물 비트코인 ETF 순유입 $1억9,000만(10거래일 연속 유출 종료), 금리선물은 12월 9일 25bp 인상 확률 91.8%.
- tier: secondary(단일 매체)
- source: InsideBitcoins, "Bitcoin touches realized price for first time since 2023", 2026-12-04 00:25 UTC
- url: https://insidebitcoins.com/news/bitcoin-realized-price-nsa-quantum-warning

**F-38** 같은 날 사이버보안·양자 관련 주식은 개장 전 6~10% 올랐다 — CrowdStrike, Palo Alto Networks, IBM, IonQ.
- tier: secondary
- source: CNBC(F-30)

**F-39** 코인셰어즈 리서치 헤드 James Butterfill: "My reading is that today’s selling is being driven in significant part by fears around cryptographic security following the NSA’s call to accelerate post-quantum upgrades." "There has been no demonstrated attack that compromises Bitcoin, nor any evidence that its cryptographic security has suddenly failed."
- tier: secondary
- url: CNBC(F-30), CoinDesk 2026-12-03 「Bitcoin slid on a cryptography warning that never said which systems were at risk」 https://www.coindesk.com/business/2026/12/03/bitcoin-slid-on-a-cryptography-warning-that-never-said-which-systems-were-at-risk

**F-40** QCP 그룹 세일즈 트레이더 Jayke Kyndrede: "no public evidence that this encryption has been broken." "Bitcoin and Ethereum both rely on elliptic curve cryptography, so the sector does need to prepare for post-quantum cryptography."
- tier: secondary
- source: CNBC(F-30)

**F-41** UCSD 암호학자 Daniele Micciancio: "Without knowing what specific nonpublic briefings prompted today’s statements, it is hard to say exactly what sits behind them." "When the NSA, CISA and ONCD issued their guidance earlier today, one possibility was that they simply wanted to reassure organisations…" / "The 'unusually urgent tone'… suggested tech firms and the U.S. government could have 'more concrete concerns', such as AI advances that could 'shorten the timeline'."
- tier: secondary
- url: https://www.aljazeera.com/economy/2026/12/3/tech-giants-urge-shift-to-post-quantum-encryption-after-us-govt-warning

**F-42** 영국 NCSC CTO Ollie Whitehouse: "Our advice to organisations remains unchanged." 연구가 "realistic machine"을 훨씬 넘는 연산능력을 가정한다고 말했다.
- tier: secondary
- source: CoinDesk(F-39)

**F-43** 비트코인 슈노르 서명 표준(BIP-340) 공저자 Jonas Nick: "I think that evidence is very thin." "NSA says there is no 'immediate and widespread threat' and speaks of decrypting 'once the capabilities become available.'"
- tier: secondary
- source: CoinDesk(F-39)

**F-44** 스완 비트코인 CEO Cory Klippsten은 프린스의 발언을 "fear-based marketing"이라고 평가했다.
- tier: secondary
- source: CoinDesk(F-39)

---

## E. 비트코인 — 개발자 성명과 표준

**F-45** 2026-12-03, 비트코인 개발자 9명이 '양자내성 서명을 최우선 과제로 삼는다'는 공동성명을 냈다(덜빙 비트코인 게시, X 유포). 서명자: Antoine Poinsot, Cory Fields, Greg Sanders, Jonas Nick, Matt Corallo, Michael Ford, Murch, Pieter Wuille, Tim Ruffing. 원문: "We are making the availability of post-quantum signatures in Bitcoin our top priority." "We intend to draft a set of proposals by the end of January 2027 for transacting safely on Bitcoin without relying solely on elliptic curve cryptography. They will include a post-quantum signature scheme, its integration into Bitcoin Script, and at least one new output type." "Recent events, including the discoveries referred to by the U.S. government on December 2nd, raise the priority of this work and accelerate its timeline. We are not aware of any concrete attacks, and have no non-public information, but feel the time to act is now."
- tier: primary(성명) / 2차(보도)
- url: https://news.bitcoin.com/technology/9-bitcoin-developers-make-joint-statement-prioritizing-quantum-defense/ (전문 인용, 2026-12-03)
- url: https://www.coindesk.com/markets/2026/12/03/bitcoin-core-developers-promise-quantum-fix-proposals-by-end-january-2027
- 비고: 서명자들은 "개인 자격"이며 어떤 단체·프로젝트를 대표하지 않는다. 활성화 날짜나 특정 알고리즘을 정한 문서가 아니다.

**F-46** 성명 발표 뒤 비트코인은 저점에서 약 $2,000 반등해 $53,450을 기록했다(코인데스크, 2026-12-03 21:42 UTC).
- tier: secondary
- url: 위 코인데스크

**F-47** 비트코인은 ECDSA(타원곡선 전자서명)와 슈노르 서명을 secp256k1 곡선 위에서 쓴다. BIP-340 슈노르 서명은 64바이트, 공개키는 32바이트(x-only)다. 기존 ECDSA는 DER 인코딩으로 최대 72바이트, 압축 공개키 33바이트.
- tier: primary
- source: BIP-340, "Schnorr Signatures for secp256k1", 2020-01-19
- url: https://bips.dev/340/

**F-48** BIP-360(Pay-to-Merkle-Root, P2MR, 상태 Draft)은 장기 노출(long exposure) 공격에 취약한 출력 유형을 표로 제시한다 — P2PK 예, P2TR(bc1p) 예, 재사용 출력 예; P2PKH·P2SH·P2WPKH·P2WSH·P2MR은 스크립트가 공개키를 드러낼 때 취약. BIP는 "NIST IR 8547에 따라 미국 연방정부에서 타원곡선암호는 2035년 이후 허용되지 않을 예정(하이브리드 예외)"이며 "CNSA 2.0은 소프트웨어·네트워킹 장비를 2030년까지, 브라우저·운영체제를 2033년까지 PQC로 전환하도록 요구"한다고 적는다.
- tier: primary
- url: https://bips.dev/360/

**F-49** BIP-361은 레거시 서명의 단계적 폐기를 다룬다(2026년 4월 제안, Jameson Lopp 등). 아직 표준이 아니다.
- tier: secondary
- source: news.bitcoin.com(F-45), 인용 문헌
- 비고: 본문에서는 '초안이 존재한다'는 수준으로만 쓴다.

**F-50** 코인데스크는 12월 3일, 2010년 무렵 이후 움직이지 않던 지갑 4개가 각 50 BTC를 공개키가 드러나지 않는 새 주소로 옮겼다고 보도했다. 양자 공격이 노리는 것은 노출된 공개키다.
- tier: secondary(단일 매체·온체인 미검증)
- source: CoinDesk live blog(F-32)
- 비고: 온체인에서 직접 확인하지 않았다(U-07). 본문에서는 '보도됐다'로만 쓴다.

---

## F. 본문에 쓰는 핵심 산술 (검산 완료)

| 항목 | 계산 | 결과 |
|---|---|---|
| 성명 단어 수 | 직접 계수 | **54단어** |
| BTC 24시간 변동(코인게코) | — | **−10.72%** |
| BTC 저점→현재 반등 | 52,941 − 50,910 | **+$2,031** |
| BTC 12-03 00:00 UTC 시가→12-04 00:00 UTC | 58,857 → 52,776 | **−10.3%** |
| ETH 24시간 변동 | — | **−3.01%** |
| ML-DSA-65 서명 ÷ 슈노르 서명 | 3,309 ÷ 64 | **51.7배** |
| ML-DSA-65 공개키 ÷ x-only 공개키 | 1,952 ÷ 32 | **61배** |
| ML-KEM-768 공개키 ÷ P-256 공개키 | 1,184 ÷ 64 | **18.5배** |
| CIRG 비용 하한(최소 파라미터) | 2^1000 양자 연산보다 큼 | **그 이상** |

## G. 미확인·발표 예정 (본문에서 사실로 쓰지 않음)

- **U-01** 정부·기업이 브리핑받은 내용의 실체. 3기관 성명·NSA 권고·기업 성명 어디에도 '무엇이 발견되었는지'가 없다. 프린스의 "briefed on something"은 경영진 발언이며 문서가 아니다.
- **U-02** 영향을 받은 암호 체계의 범위. 성명은 "some cryptography currently in use"라고만 쓴다.
- **U-03** Meta가 실제로 서명했는지. Anthropic 게시본에만 이름이 있고 OpenAI·Google 게시본과 보도에는 없다.
- **U-04** 12월 3일 비트코인 장중 저점의 단일 값. 코인베이스 $50,730 / 코인메트릭스 $50,910.18 / 로이터 $50,861 / 코인게코 시간별 $51,289. 거래소·집계기관 차이다.
- **U-05** 청산 총액. 코인글라스 계열 집계가 $13억~$20억7,000만으로 갈린다. 집계 창(24시간 롤링)과 거래소 범위가 다르다.
- **U-06** NIST의 "revised and more aggressive deprecation timeline" — 발표 예정, 날짜 미정.
- **U-07** 2010년대 지갑 4개의 이동 — 코인데스크 보도만 있고 온체인 직접 확인은 하지 않았다.
- **U-08** 논문 4편의 독립 검증. CIRG는 "초기 평가"라고 스스로 밝혔고, 동료평가 전이다. 저장소의 형식 검증은 AI가 작성했다.
- **U-09** 9명 개발자의 2027년 1월 초안이 실제로 나올지, 소프트포크로 채택될지.
- **U-10** 한국의 PQC 전환 일정·국내 금융권 영향. 이 글은 확인하지 않았으므로 쓰지 않는다.

## H. 출처 위계 요약

- **1차(primary)**: CISA/NSA 3기관 공동성명, NSA 보도자료·CSA, EO 14412(백악관·연방관보 91 FR 38483), NIST 성명·FIPS 203/204/205 발표문, Anthropic 논문·발표, CIRG 성명, Scott Aaronson 블로그, Anthropic/OpenAI/Google 게시본, BIP-340·BIP-360, 비트코인 개발자 9인 성명.
- **2차(secondary)**: CNBC, Reuters, CoinDesk, The Block, Decrypt, Nature, Al Jazeera, CyberScoop, InsideBitcoins, news.bitcoin.com, VibeMathLab, The Quantum State, Simon Willison 인용.
- **단일출처**: CIRG 구성원 21명(Decrypt), 실현가격 터치·ETF 유입·금리선물 확률(InsideBitcoins), 2010년 지갑 4개(CoinDesk), Micciancio·Whitehouse·Klippsten 발언(각 1개 매체).

## I. 감사 반영 이력 (2026-12-04, 외부 독립 검증 A·B·C 13건)

| # | 수정 항목 | 대상 | 처리 |
|---|---|---|---|
| 1 | Cloudflare 인용 오역 “작년” → **“올해 초”** / “Earlier this year” | daily-03.html, daily-03-en.html, ledger F-28 | 반영 |
| 2 | 54단어 성명 “문단 둘” → **“한 문단”** | daily-03.html, daily-03-en.html, ledger F-22 | 반영 |
| 3 | “Cloudflare의 게시본” 제거(8개사 명단은 OpenAI·Google 게시본·보도) | daily-03.html, daily-03-en.html, signals.json key_metrics, ledger U-03·H | 반영 (Cloudflare는 서명자로 유지) |
| 4 | 영문판 등급 배지 영문화(1차·2차·단일출처 25곳) | daily-03-en.html | Primary / Secondary / Single-source |
| 5 | “자기 날짜를 공개한 것은 이 둘” → **“이 글에서 확인한 것은 이 둘”** | daily-03.html, daily-03-en.html | 반영 |
| 6 | 이더리움 낙폭 −3~6% → **집계 시점에 따라 −3~11%**(F-33 −11%와 정합) | daily-03.html, daily-03-en.html | 반영 |
| 7 | 출처 3건 추가 — CyberScoop(F-08), InsideBitcoins(F-37), Decrypt(F-16) | daily-03.html, daily-03-en.html 2차 목록 | 반영 |
| 8 | “같은 문장에서” → **“같은 성명에서”**(EO 14412는 다른 문단) | daily-03.html 본문·og:description, signals.json subtitle, archive.html 요약 | 반영 |
| 9 | “미 국방·정보·사이버 3부처” → **“백악관·정보·사이버 3기관”** | daily-03.html og:description·본문, ledger의 ‘3부처’ 표기 4곳 | 반영 |
| 10 | 청산 범위 정합화(본문 $18억6,000만~$20억 유지, 약한 고리 ⑤에 $13억~$20억7,000만 편차 명시) | daily-03.html, daily-03-en.html | 반영 |
| 11 | 코인데스크 기사 “그날 저녁” → **“그날 낮”**(12:03 ET) | daily-03.html, daily-03-en.html | 반영 |
| 12 | 약어 첫 등장 풀이 — SVP·SIVP·CVP 괄호 풀이, 본문 첫 RSA·ECC에 짧은 풀이 | daily-03.html, daily-03-en.html | 반영 |
| 13 | “해석이 만들었다” → **“해석이 상당 부분 만들었다”** | daily-03.html, daily-03-en.html | 반영 |

- 수정 후 git push·Cloudflare 배포는 하지 않았다. 새 독립 검증 창의 재감사를 기다리는 상태다.
- 파일 무결성: HTML 태그 균형·JSON 파싱·내부 링크 검사 통과(2026-12-04, 로컬).
