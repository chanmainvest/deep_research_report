---
source: substack
channel: hevangel
channel_name: hevangel
external_id: '214511708'
url: https://hevangel.substack.com/p/the-economic-fence-around-autonomous
title: 'The Economic Fence Around Autonomous AGI: Minimum Cut-Sets, Control Planes,
  and Investable Gatekeepers'
published_at: '2026-09-07T02:48:49.143000+00:00'
language: en
duration_sec: null
scraped_at: '2026-09-08T10:13:32.973834Z'
extra:
  audience: everyone
  slug: the-economic-fence-around-autonomous
  subdomain: hevangel
  wordcount: 7168
  rendered_fallback_used: false
  year: 2026
has_transcript: true
---

# The Economic Fence Around Autonomous AGI: Minimum Cut-Sets, Control Planes, and Investable Gatekeepers

- Publication: hevangel (hevangel)
- URL: https://hevangel.substack.com/p/the-economic-fence-around-autonomous
- Published: 2026-09-07
- Audience: everyone

ChatGPT Pro Deep Research

![](2026-09-07-the-economic-fence-around-autonomous-agi-cover.png)

**Executive summary**

Your question becomes much sharper if we stop asking, “Which company will have the smartest AI?” and instead ask:

**What must an autonomous AI touch in order to turn intelligence into spendable fiat money?**

In graph-theory terms, the **minimum cut-set** is the smallest set of control points whose removal disconnects an autonomous agent from the regulated fiat economy.

My central finding is that the true cut-set is **not a collection of individual stocks**. It is a set of **regulated institutional functions**:

* **accountable identity**
* **regulated financial account**
* **final settlement**

with additional gates when the AGI trades securities:

* **broker/market access**
* **venue**
* **CCP/CSD**
* **custody**

or purchases goods:

* **payment authorization**
* **merchant**

The hardest nodes are often **not investable**. In the United States, final dollar settlement ultimately reaches Federal Reserve infrastructure such as Fedwire, where processed transfers are immediate, final and irrevocable; only eligible institutions with Federal Reserve accounts participate directly. In Canada, Payments Canada operates Lynx and other payment systems, but final settlement occurs on the Bank of Canada's books, and the Bank controls settlement-account eligibility. In US securities, DTCC's DTC, NSCC and FICC form extraordinarily important post-trade infrastructure, but DTCC is non-public and owned by participating financial institutions.

That means the investable opportunity is to own companies sitting **immediately around the sovereign/non-public core**, especially those to which governments can delegate enforcement.

My highest-conviction structural names for this thesis are:

* **TMX**
* **ICE**
* **BNY**
* **JPM**
* **CME**

followed by:

* **Mastercard**
* **Microsoft**
* **IBKR**
* **RBC**
* **Visa**

The most interesting Canadian observation is **TMX Group (TSX:X)**. TMX does not merely operate the Toronto Stock Exchange. Its group includes trading venues, CDS and CDCC; CDS provides Canada's core securities depository/settlement infrastructure, while CDCC is a central counterparty. The Bank of Canada treats Canadian securities and derivatives clearing infrastructure as systemically important, and the OSC imposes explicit public-interest and risk-management obligations on CDS and CDCC. That combination makes TMX unusually close to an **investable national financial control plane**.

There is also an important distinction between **today's cut-set** and a future **AGI-specific control plane**.

Today, the strongest enforceable gates are banks, brokers, central-bank settlement, CCPs and depositories. SEC Rule 15c3-5 already requires broker-dealers that provide market access to enforce automated pre-trade credit/capital thresholds, reject erroneous orders, restrict systems to authorized users, and keep relevant controls under the broker-dealer's control.

The emerging future layer is more interesting. In August 2026 OSFI explicitly told Canadian financial institutions to consider **unique non-human identities, least privilege, scoped permissions, short-lived credentials, allow-lists/API gateways, approval checkpoints and logging of agent activity**. Microsoft Entra Agent ID is now generally available and provides identity, authentication, authorization, conditional access, lifecycle governance, risk detection and audit logs specifically for AI agents, including agents built outside Microsoft's ecosystem. Mastercard's 2026 Agent Pay for Machines goes even further commercially: every agent can be credentialed, organizations can impose programmatic authorization rules and spending limits, and settlement can span cards, accounts and stablecoins. Visa's Trusted Agent Protocol similarly uses signed, time-bounded agent credentials so merchants can identify and constrain trusted agents.

So I think the eventual architecture may be:

**Model intelligence < Agent identity < permissions < money**

The model can be infinitely smart, but **its credential determines what it may do**.

That produces the core investment thesis:

> **If AGI intelligence becomes abundant, the scarce asset may become permission for intelligence to act.**

The companies that monetize that permission—not merely the companies that generate intelligence—could have some of the most durable economics of the AGI era.

## What the minimum cut-set actually is

A useful formalization is to let A represent the autonomous AGI and F represent economically final fiat purchasing power. There may be thousands of paths between them:

* `A \rightarrow P_1 \rightarrow F`
* `A \rightarrow P_2 \rightarrow F`
* ...

A cut-set C satisfies: for all paths P(A,F), the intersection of P and C is non-empty. Removing or controlling C therefore prevents the agent from reaching economically final fiat outcomes.

The catch is that JPMorgan is not itself a cut vertex. An agent rejected by JPM could potentially bank with Citi, BofA or another institution. Visa is not a cut vertex because an agent can use ACH, wires, account-to-account payments or another card network. AWS is not a cut vertex because the workload can move to Azure, Google Cloud or private infrastructure.

The real cuts are **classes of institutions**.

### The general fiat-economy cut

For an autonomous agent that simply earns and spends money:

* **Autonomous AGI** \rightarrow **Accountable sponsor / agent identity** \rightarrow **Regulated bank or payment account** \rightarrow **Central-bank / regulated final settlement** \rightarrow **Counterparty bank** \rightarrow **Merchant / employer / counterparty**
* **Autonomous AGI** \rightarrow **Cloud / compute identity** \rightarrow **Accountable sponsor / agent identity**
* **Regulated bank or payment account** \rightarrow **Card / account payment network** \rightarrow **Merchant / employer / counterparty**

The **hardest layer is settlement**, but it is overwhelmingly sovereign or quasi-public. Fedwire is operated by the Federal Reserve Banks and settles in central-bank money. Canada's Payments Canada systems ultimately settle through Bank of Canada accounts, with the Bank retaining discretion over account eligibility and requiring prudential, financial-crime, cyber and operational controls.

Therefore the publicly investable bank is a **gateway to the cut-set**, not the sovereign cut-set itself.

This matters for valuation. JPM's moat is not: “Only JPMorgan can move dollars.” It is: “A huge amount of economically valuable activity already flows through JPMorgan-controlled interfaces immediately upstream of sovereign settlement.”

The distinction sounds semantic, but it determines bypass risk.

### The securities cut is much stronger

An AGI monetizing through securities faces more mandatory infrastructure.

* **AGI strategy** \rightarrow **Account / agent identity** \rightarrow **Broker-dealer / FCM** \rightarrow **Automated pre-trade controls** \rightarrow **Exchange / ATS / market** \rightarrow **CCP / clearing** \rightarrow **CSD / securities depository** \rightarrow **Custodian** \rightarrow **Bank / cash account** \rightarrow **Central-bank settlement**
* **Regulator** maintains oversight across: **Broker-dealer**, **Exchange**, **CCP**, **CSD**, and **Bank**.

The US market-access regime already resembles an AGI firewall. SEC Rule 15c3-5 requires the broker providing market access to impose automated pre-trade financial controls, including preset credit or capital limits; reject orders outside applicable price/size constraints; prevent restricted trading; restrict market-access systems to authorized people; and maintain supervisory control.

That means an autonomous trading agent does not need a special “AI Act” before regulators can constrain it. Regulators can effectively say to the broker:

> **You are responsible for what passes through your API.**

And the broker can respond technically with:

* **credit limit** = 0
* **order rate** = 0
* **credential status** = revoked

FINRA's 2026 GenAI guidance similarly emphasizes that existing securities obligations remain technology-neutral and specifically discusses monitoring agent-system access, data handling, human oversight, tracking agent actions and using guardrails to restrict behavior.

This is one reason **IBKR is much more interesting than it first appears**. Interactive Brokers describes a highly automated architecture spanning execution, clearing and settlement across more than 170 markets, with real-time risk systems capable of rejecting orders or liquidating positions when margin requirements are violated. It is almost architecturally designed for non-human clients.

But the broker remains replaceable. The CCP/CSD layer is much harder to replace.

### Canada has an unusual investable configuration

TMX's structure deserves special attention.

CDS, within TMX, is Canada's principal equities/fixed-income clearing and depository infrastructure, and TMX's post-trade modernization program replaced core legacy clearing, settlement, depository and entitlement systems. CDCC performs derivatives and other clearing functions. The OSC's recognition framework gives regulators substantial authority over material risk-management changes and requires the organizations to operate consistently with public-interest obligations.

The Bank of Canada separately oversees systemically important financial market infrastructure and can require approval before material design or operational changes.

Thus:

$$\text{Canada} \approx \text{TMX venue} + \text{CDCC CCP} + \text{CDS CSD} \rightarrow \text{BoC/Payments Canada settlement}$$

That is unusually attractive for a public investor because several layers that are split among different or private institutions in the United States sit beneath one listed Canadian parent.

In the US, by comparison, DTCC is the non-public parent of DTC, NSCC and FICC. DTCC's own official disclosure describes DTC as the central securities depository, NSCC as an equities-related CCP/clearing organization and FICC as the core fixed-income clearing organization; DTCC is owned by financial institutions participating in its registered clearing-agency subsidiaries.

You cannot buy DTCC stock. You can buy the ecosystem immediately surrounding it.

That substantially raises the relative attractiveness, for this thesis, of **ICE, CME, BNY, State Street, JPM and IBKR**.

## How an AGI fence could actually be enforced

The most important development I found during this research is that much of the imagined AGI control architecture **already exists in pieces**. The missing step is connecting those pieces into a common agent-control regime.

### Identity is becoming machine-native

OSFI's August 2026 agentic-AI bulletin is almost a specification for an AGI economic sandbox. It recommends that regulated institutions consider assigning **unique non-human identities**, enforcing least privilege and scoped permissions, using just-in-time and short-lived credentials, restricting tools through allow-lists and API gateways, inserting approval checkpoints around high-impact actions, and logging agent activity.

OSFI had already identified autonomous AI behavior as a financial-stability concern in a 2025 industry exercise; participants highlighted autonomous AI influence on markets, AI interdependencies and loss of human-in-the-loop control, while suggested mitigations included distinct digital identities and explicit limits on which decisions agents may make autonomously.

That gives us a plausible regulatory progression:

**Human account \rightarrow Human sponsor + Agent ID + scope + spending/trading authority**

Microsoft is already productizing almost exactly this model. Entra Agent ID provides agent-specific identity constructs, parent/child identity structures, OAuth authentication, conditional access, real-time risk detection, lifecycle controls and audit logs. Microsoft states that it can govern non-Microsoft agents as well, including agents originating from AWS Bedrock.

This is important because Microsoft does **not** need to own the best model. It could own the **identity and permission layer around the model**.

AWS is constructing a parallel architecture around Bedrock AgentCore, IAM and agent identities, including centralized authentication and authorization and controlled access to external resources. Google Cloud similarly has been adding agent identities, credential management and agent gateways that can mediate access to tools and other agents.

Today these are **soft gates** because an AGI can use another cloud or private hardware. They become hard economic gates only if governments or counterparties eventually require:

> **No authenticated agent identity \Rightarrow no high-value transaction.**

That is one of the most consequential regulatory indicators to monitor.

### Payments are becoming agent-aware

Mastercard has moved particularly quickly.

Its Agent Pay architecture states that only registered agents transact within the framework, with network tokens and verifiable intent providing traceability. Its June 2026 Agent Pay for Machines goes further: every agent can be credentialed, companies can specify authorization rules and spending limits that are enforced programmatically, and settlement can span cards, accounts and stablecoins.

Conceptually:

1. **Human / corporation** sets a **Sponsor policy**.
2. **Sponsor policy** issues an **Agent credential**.
3. **Agent credential** requests action through an **Authorization engine**.
4. **Authorization engine** evaluates rules:

   * *If within policy:* Proceeds to **Payment** \rightarrow **Bank / network ledger** \rightarrow **Final settlement**.
   * *If outside policy:* **Reject / escalate**.
5. **Regulators / bank / network rules** govern the **Sponsor policy** and **Authorization engine**.
6. **Immutable / auditable logs** track the **Agent credential** for **Regulators**.

This is a genuine **machine-speed fence**. A regulator would not need to understand why the AGI wanted to buy something. It could set a constraint:

* **daily autonomous expenditure** \le \$X
* **permitted merchant classes** \in S
* require human approval for **transaction value** > \$Y

Visa's Trusted Agent Protocol is approaching the problem from the merchant side. Visa's specification uses cryptographically signed, time-bounded messages and agent-related claims so merchants can establish whether they are dealing with an approved agent and can use that information to control or limit the interaction. Visa explicitly says the protocol is still being developed/deployed and that merchants that do not adopt it may simply ignore those signatures, which is why I currently rate it as an **emerging control plane rather than a hard cut**.

Mastercard's multi-rail approach is strategically interesting because it acknowledges the key bypass problem: an agent can escape cards by using account-to-account payments or potentially regulated digital money. Supporting cards, accounts and stablecoins lets Mastercard attempt to move upward from “card network” toward **transaction-policy network**.

### Banks remain the highest-value enforcement interface

The regulated bank has something the cloud providers and card networks do not: **proximity to final fiat settlement**.

In Canada, Bank of Canada settlement-account applicants must satisfy eligibility, prudential, financial-crime, cyber, operational and collateral requirements; applicants provide beneficial-ownership information and must demonstrate financial-crime controls. Final settlement for Payments Canada systems ultimately occurs through accounts at the Bank of Canada.

So even if the AGI can switch from RBC to TD $(\text{RBC} \rightarrow \text{TD})$, it cannot simply replace **regulated access to the Canadian-dollar settlement system**.

The same concept applies to the US via Fedwire and other Reserve Bank infrastructure.

This means the true cut is the **regulated banking class** rather than **JPM specifically**. But companies such as JPM and RBC are valuable proxies because they combine banking with payments, securities services, brokerage, custody, lending and institutional relationships.

RBC's 2025 parent-company disclosure alone showed approximately C1.26 trillion of deposits at the parent legal entity and C1.87 trillion of parent-company assets, illustrating the scale of the regulated balance sheet surrounding the Canadian system. TD continues to operate major Canadian retail/commercial and wholesale banking franchises and reported record Canadian Personal and Commercial Banking deposit and loan volumes in its third quarter of 2026.

The risk is that sovereign policy can **weaken the bank cut-set**. Canada has expanded eligibility around Payments Canada participation and settlement arrangements, including newer classes such as qualifying payment-service providers and clearing houses, although settlement-account approval remains subject to Bank of Canada requirements and discretion.

That's an important monitoring item:

> The more directly nonbanks can access sovereign settlement, the less valuable incumbent banks become purely as access gates.

### Exchanges and clearing houses provide transaction-level enforcement

The exchange/CCP layer has a different advantage: **extreme granularity**. It sees orders, positions, margin, participants, instruments and timestamps.

Financial regulators already require order-level control mechanisms. The SEC market-access regime requires automated credit/capital limits and erroneous-order controls upstream at brokers. The FCA similarly requires trading venues to have mechanisms to reject orders beyond preset price or volume thresholds and to slow order flow if system capacity is threatened.

This means the basic pieces of an AGI “kill switch” already exist:

**identify \rightarrow rate-limit \rightarrow reject \rightarrow cancel \rightarrow suspend**

They simply operate today at the account, participant, algorithm or connection level rather than through a globally standardized “AGI identity.”

That favors **TMX, ICE and CME** structurally.

## Public-company map and comparison

Below is a control-plane centrality breakdown of major public candidates.

I use a five-point “Fence Centrality” score:

* **5** = near-mandatory jurisdictional infrastructure
* **4** = major regulated gateway with few practical alternatives
* **3** = important but readily substitutable gateway
* **2** = emerging/optional control plane
* **1** = capital user rather than economic gate

For scenario exposure:

* **R** = rogue AGI triggers stronger fencing
* **P** = proprietary AGI remains scarce
* **C** = AGI becomes widely commoditized

`+++` is strongly favorable, `++` favorable, `+` modestly favorable, `0` mixed, and `−` adverse.

* **TMX Group (TSX:X)**

  + **Primary role:** Exchange, derivatives venue, CCP, CSD/depository, data
  + **Fence centrality:** 5 (Canada securities)
  + **Enforcement:** CDS/CDCC rule enforcement, clearing risk controls, participant access; regulators approve material changes.
  + **Bypass/Dependency:** Hard to bypass for Canadian securities settlement; ultimately depends on BoC/Payments Canada.
  + **Scenario Exposure (R / P / C):** +++ / + / +++
  + **Valuation sensitivity:** High (premium infrastructure quality can become expensive)
* **ICE**

  + **Primary role:** Exchanges, clearing, data/connectivity
  + **Fence centrality:** 4
  + **Enforcement:** Venue/clearing membership, collateral, margin, access and market-rule enforcement; operates a broad regulated exchange/clearing estate.
  + **Bypass/Dependency:** Can shift among venues/products, but benchmark liquidity and clearing networks create substantial friction.
  + **Scenario Exposure (R / P / C):** +++ / ++ / +++
  + **Valuation sensitivity:** High
* **CME**

  + **Primary role:** Futures/options exchange and clearing
  + **Fence centrality:** 4
  + **Enforcement:** Order/participant controls, margin, clearing and default-management framework; regulated marketplace/CCP.
  + **Bypass/Dependency:** Very strong in benchmark derivatives but narrower than ICE; OTC/on-chain alternatives possible.
  + **Scenario Exposure (R / P / C):** +++ / + / +++
  + **Valuation sensitivity:** High
* **DTCC** *(Private)*

  + **Primary role:** DTC CSD; NSCC/FICC clearing/CCP
  + **Fence centrality:** 5 (US securities)
  + **Enforcement:** Participant eligibility, settlement/clearing risk controls and authoritative post-trade infrastructure.
  + **Bypass/Dependency:** Extremely difficult to bypass at scale in US conventional securities; sovereign/regulatory dependence.
  + **Scenario Exposure (R / P / C):** +++ / + / +++
  + **Valuation sensitivity:** Not investable
* **BNY (BK)**

  + **Primary role:** Custody, asset servicing, cash/securities infrastructure
  + **Fence centrality:** 3.5
  + **Enforcement:** KYC/AML, account entitlements, custody permissions, transaction controls; interfaces heavily with market infrastructure.
  + **Bypass/Dependency:** Replaceable by STT/JPM and others, but institutional switching is costly.
  + **Scenario Exposure (R / P / C):** ++ / + / +++
  + **Valuation sensitivity:** Medium
* **State Street (STT)**

  + **Primary role:** Custody, fund administration, asset servicing
  + **Fence centrality:** 3.5
  + **Enforcement:** Similar custody/account/asset-servicing control plane.
  + **Bypass/Dependency:** Replaceable, but enormous embedded servicing relationships.
  + **Scenario Exposure (R / P / C):** ++ / + / +++
  + **Valuation sensitivity:** Medium
* **JPMorgan (JPM)**

  + **Primary role:** Banking, payments, prime brokerage, custody/securities services, credit
  + **Fence centrality:** 4
  + **Enforcement:** KYC/AML, transaction monitoring, credit limits, account restriction plus SEC pre-trade controls in broker entities.
  + **Bypass/Dependency:** JPM itself replaceable; regulated banking/final settlement is not.
  + **Scenario Exposure (R / P / C):** ++ / ++ / ++
  + **Valuation sensitivity:** Medium
* **Royal Bank (TSX:RY / RY)**

  + **Primary role:** Canadian banking, capital markets, custody/asset servicing
  + **Fence centrality:** 4 (Canada)
  + **Enforcement:** OSFI framework, KYC/AML, account/credit limits; emerging agent controls fit OSFI's non-human-ID model.
  + **Bypass/Dependency:** Other Canadian banks substitute; BoC/Payments Canada is sovereign core.
  + **Scenario Exposure (R / P / C):** ++ / + / ++
  + **Valuation sensitivity:** Medium
* **TD (TSX:TD / TD)**

  + **Primary role:** Canada/US banking, brokerage, wholesale markets
  + **Fence centrality:** 3.5
  + **Enforcement:** Banking KYC/AML, transaction limits and brokerage controls; OSFI agent framework applies in Canada.
  + **Bypass/Dependency:** More substitutable than FMI operators; regulatory/compliance costs significant.
  + **Scenario Exposure (R / P / C):** + / + / ++
  + **Valuation sensitivity:** Medium
* **Interactive Brokers (IBKR)**

  + **Primary role:** Brokerage and direct market access
  + **Fence centrality:** 3.5
  + **Enforcement:** Highly automated pre-trade/margin risk controls; can reject orders/liquidate positions; broad API-friendly market access.
  + **Bypass/Dependency:** Clients can move brokers; exchange/clearing layers remain below IBKR.
  + **Scenario Exposure (R / P / C):** ++ / ++ / +++
  + **Valuation sensitivity:** High
* **Virtu (VIRT)**

  + **Primary role:** Market making/execution
  + **Fence centrality:** 1.5
  + **Enforcement:** Powerful internal trading/risk infrastructure, but little sovereign gate authority over the broader market.
  + **Bypass/Dependency:** Very bypassable as a firm; depends on exchanges/clearing.
  + **Scenario Exposure (R / P / C):** 0 / +++\* / − (\*only if Virtu itself has proprietary edge)
  + **Valuation sensitivity:** High
* **BlackRock (BLK)**

  + **Primary role:** Asset management, Aladdin/risk platform
  + **Fence centrality:** 2
  + **Enforcement:** Internal institutional risk/control platform rather than mandatory external gate.
  + **Bypass/Dependency:** Clients can use other managers/platforms; not a settlement authority.
  + **Scenario Exposure (R / P / C):** + / ++ / ++
  + **Valuation sensitivity:** High
* **Apollo (APO)**

  + **Primary role:** Private credit, insurance/retirement capital, asset management
  + **Fence centrality:** 1
  + **Enforcement:** Controls its own portfolios/capital but not external agents' access.
  + **Bypass/Dependency:** Relies on banks, markets, custodians and settlement infrastructure.
  + **Scenario Exposure (R / P / C):** + / +++ / ++
  + **Valuation sensitivity:** High
* **KKR (KKR)**

  + **Primary role:** Alternatives, insurance, capital markets
  + **Fence centrality:** 1
  + **Enforcement:** Capital-allocation control, not system enforcement.
  + **Bypass/Dependency:** Downstream user of financial plumbing.
  + **Scenario Exposure (R / P / C):** + / +++ / ++
  + **Valuation sensitivity:** High
* **Ares (ARES)**

  + **Primary role:** Private credit, alternatives, infrastructure
  + **Fence centrality:** 1
  + **Enforcement:** Portfolio/fund controls; no systemic transaction gate.
  + **Bypass/Dependency:** Bypass irrelevant: it is a capital provider, not a mandatory rail.
  + **Scenario Exposure (R / P / C):** + / ++ / ++
  + **Valuation sensitivity:** High
* **Blue Owl (OWL)**

  + **Primary role:** Private credit, real assets, GP capital
  + **Fence centrality:** 1
  + **Enforcement:** Internal capital controls only.
  + **Bypass/Dependency:** Downstream user of financial plumbing.
  + **Scenario Exposure (R / P / C):** + / ++ / ++
  + **Valuation sensitivity:** Very high
* **Visa (V)**

  + **Primary role:** Card/payment authorization; emerging agent-trust layer
  + **Fence centrality:** 3 today; potentially 4
  + **Enforcement:** Trusted Agent Protocol supports signed agent credentials and merchant-side verification/control.
  + **Bypass/Dependency:** ACH/wires/MA/stablecoins bypass cards; adoption not mandatory today.
  + **Scenario Exposure (R / P / C):** ++ / ++ / +++
  + **Valuation sensitivity:** High
* **Mastercard (MA)**

  + **Primary role:** Card + multi-rail payment/agent authorization
  + **Fence centrality:** 3 today; potentially 4
  + **Enforcement:** Registered/credentialed agents, verifiable intent, programmatic permissions and spending limits; multi-rail settlement.
  + **Bypass/Dependency:** Competing rails remain, though multi-rail design reduces bypass risk.
  + **Scenario Exposure (R / P / C):** +++ / ++ / +++
  + **Valuation sensitivity:** High
* **Microsoft (MSFT)**

  + **Primary role:** Enterprise identity + cloud + agent governance
  + **Fence centrality:** 2.5 today; potentially 4
  + **Enforcement:** Entra Agent ID: agent identities, authentication, Conditional Access, lifecycle, risk detection, logs.
  + **Bypass/Dependency:** Multi-cloud/private compute remains possible.
  + **Scenario Exposure (R / P / C):** +++ / +++ / ++
  + **Valuation sensitivity:** Very high
* **Amazon (AMZN)**

  + **Primary role:** AWS compute + agent IAM/runtime
  + **Fence centrality:** 2
  + **Enforcement:** IAM/AgentCore can scope identities, credentials and resource access.
  + **Bypass/Dependency:** Workload can move clouds/on-prem; no inherent financial authority.
  + **Scenario Exposure (R / P / C):** ++ / +++ / ++
  + **Valuation sensitivity:** Very high
* **Alphabet (GOOGL)**

  + **Primary role:** Google Cloud compute + agent identity/gateway
  + **Fence centrality:** 2
  + **Enforcement:** Cloud IAM, agent identity, credential and gateway controls.
  + **Bypass/Dependency:** Similar cloud bypass.
  + **Scenario Exposure (R / P / C):** ++ / +++ / ++
  + **Valuation sensitivity:** Very high

### What this list says about the alternative managers

Apollo, KKR, Ares, Blue Owl and BlackRock are economically important in an AGI world, but they are **not minimum-cut companies**.

Apollo reported about $1.05 trillion of AUM in Q2 2026, with a large credit and insurance-related capital base. Ares reported approximately $671 billion of AUM at June 30, 2026. Blue Owl reported $319 billion, including a large permanent-capital base.

Those companies could make enormous amounts of money financing data centers, power, chips, AI acquisitions, and private companies—but regulators cannot disconnect a rogue AGI from capitalism merely by commanding Apollo to stop lending to it.

They can do something much more effective: **tell the banks and regulated settlement infrastructure not to settle its transactions**.

So I would distinguish **AGI capital beneficiaries** from **AGI control-plane companies**. That is why I rank APO/KKR/ARES/OWL substantially lower for this *specific* thesis even though some may be excellent AGI-era investments.

### The custodians are much more important than their glamour level suggests

BNY ended 2025 with approximately **$59.3 trillion of assets under custody and/or administration**. State Street reported **$53.8 trillion**.

A rough scale comparison:

* **BNY:** $59.3T Assets under custody / administration (Year-End 2025)
* **State Street:** $53.8T Assets under custody / administration (Year-End 2025)

The numbers are not assets owned by the firms; they measure assets for which the institutions provide custody/administrative services.

Why is this interesting? AGI can decide to **BUY 100M SHARES** in microseconds. It still needs an authoritative institutional system to determine **who owns the shares after settlement**.

The intellectual work can collapse toward zero marginal cost without eliminating the requirement for trusted books, asset segregation, entitlements, settlement and corporate-action processing. That is why **BK and STT are conceptually stronger AGI-fence investments than a traditional active asset manager**.

### TMX and ICE illustrate the ideal revenue model

TMX's Q2 2026 revenue was C$487.5 million, spread across Global Insights, derivatives trading/clearing, capital formation, and equities/fixed-income trading and clearing.

* **Global Insights:** 41% of Q2 2026 revenue
* **Derivatives trading & clearing:** 25% of Q2 2026 revenue
* **Capital formation:** 18% of Q2 2026 revenue
* **Equities/FI trading & clearing:** 16% of Q2 2026 revenue

ICE's 2025 net revenue was roughly $9.9 billion, with exchanges accounting for about 55%, fixed-income/data roughly 24%, and mortgage technology about 21%.

* **Exchanges:** 55% of 2025 net revenue
* **Fixed income & data:** 24% of 2025 net revenue
* **Mortgage technology:** 21% of 2025 net revenue

That is attractive because AGI does not have to create a new revenue category for these firms. More machine activity can translate into:

* **more orders**
* **more clearing**
* **more market data**
* **more risk management**
* **more surveillance**

The economic fence can therefore be monetized through **existing toll booths**.

## Scenario economics and valuation sensitivity

There are three materially different AGI worlds. A stock that is excellent in one can be mediocre in another.

### Rogue AGI leads to a fence

Suppose an autonomous agent finds legal/contractual/market exploits faster than institutions can patch them.

The sequence might be:

**unexpected agent behavior \rightarrow losses / manipulation concerns / systemic risk \rightarrow regulatory intervention \rightarrow mandatory agent identity \rightarrow permissioned access**

We already have precursors. OSFI is explicitly discussing agent identities, least privilege, checkpoints, tool restrictions and detailed logs. FINRA is treating agentic AI as subject to existing technology-neutral securities obligations and discussing guardrails and monitoring. SEC market-access rules already put broker-dealers in direct control of automated pre-trade controls.

In this world, the biggest winners are not necessarily the AI model companies. They are the companies society uses to implement:

**identity + authority + limits + logging + settlement**

The strongest beneficiaries would therefore be **TMX, ICE, CME, Mastercard, Microsoft, brokers and regulated banks/custodians**.

Banks are somewhat less clean than exchanges because regulatory burden rises at the same time. A rogue-agent event could increase AML/compliance expense, liability, cyber losses, fraud losses and capital requirements. So JPM/RBC might gain strategic importance while experiencing **lower**, not higher, near-term margins.

That is an important distinction: **strategic value increase \not\Rightarrow profit immediately increases**.

For exchanges and identity infrastructure, the equation is cleaner because controls can often be delivered as software/rules over existing networks.

### Proprietary AGI remains scarce

Now assume one or a few organizations have substantially better intelligence than everyone else. Then the central economic asset is still **intelligence scarcity**.

This favors:

* Microsoft, Amazon and Alphabet if they own, host or tightly distribute frontier capabilities;
* trading firms such as Jane Street/Citadel/Virtu if they receive privileged intelligence;
* JPM/BlackRock/Apollo/KKR if they obtain sufficiently differentiated access and attach it to enormous pools of capital.

In this world, the exchanges remain good businesses, but the **largest economic rent accrues upstream to whoever owns the superior agent**.

VIRT illustrates the asymmetric gamble. If Virtu uniquely receives superhuman market intelligence, it is strongly positive $(\text{VIRT proprietary AGI} \Rightarrow +++)$. But if everyone receives essentially the same AGI, Virtu's intelligence moat declines and its counterparties become harder to trade against profitably.

That's why VIRT is a much riskier AGI thesis than ICE. The model is: **VIRT needs to be smart** versus **ICE needs smart participants to trade**. I prefer the second.

### AGI becomes commoditized

This is the most interesting long-term outcome for your original thesis. Suppose P$(\text{intelligence})$ \rightarrow \text{compute cost}. Everyone has armies of agents. Then human intellectual superiority ceases to be scarce.

The things that remain scarce are:

* **identity**
* **permission**
* **legal access**
* **balance sheets**
* **settlement**
* **liquidity**
* **authoritative records**

That is almost perfectly aligned with **TMX / ICE / CME / BK / STT / JPM / MA / V / IBKR** rather than traditional active managers or human-advice businesses.

Agent volume might be enormous even while profit per decision collapses. For a toll-road company, a massive increase in the number of economic decisions is potentially more important than a minor decrease in profit per decision.

This is the financial equivalent of the infrastructure thesis.

### The biggest bypass risk is the state changing the rails

There is a subtle danger to buying “gatekeepers.” If the gate becomes too economically valuable, governments can redesign it.

For example, Canada has already broadened the classes of organizations potentially eligible for Payments Canada participation under evolving payment-system arrangements, although Bank of Canada settlement access remains subject to eligibility, prudential, financial-crime and operational criteria.

Similarly, regulated stablecoin or tokenized-deposit architectures could move some transactions away from traditional card rails.

Therefore the durable moat is not: “We happen to own today's rail.” It is:

> **“We are positioned to remain part of the regulatory trust architecture even when the rail changes.”**

This is why I find Mastercard's explicit multi-rail Agent Pay approach more interesting than a pure defense of card interchange: it is trying to establish agent identity/permission across cards, bank accounts and stablecoins.

And it is why Microsoft Entra is potentially more important than Azure alone: identity can travel across workloads. Microsoft says Agent ID can govern third-party agents, including some built outside Microsoft's own platform.

### Valuation changes the conclusion

I would not buy these companies simply because their control-plane score is high. For a premium exchange/network stock:

`\text{expected return} \approx \text{earnings growth} + \text{cash yield} + \Delta\text{valuation multiple}`

A perfect AGI moat purchased at an extreme valuation can still deliver poor returns.

The groups have different valuation failure modes:

* **TMX / ICE / CME:** Regulatory fee pressure, lower volumes, multiple compression, competing venues, mandated interoperability
* **BK / STT:** Custody fee compression, tokenized/direct settlement reducing servicing layers, market-level sensitivity, low operating leverage realization
* **JPM / RY / TD:** Higher compliance/capital burdens, credit losses, lower net interest margins, sovereign opening of settlement access
* **V / MA:** Account-to-account rails, stablecoins, merchant resistance, regulation of fees, agent protocols becoming open commodities
* **MSFT / AMZN / GOOGL:** AI capex outruns monetization, open identity standards commoditize control plane, cloud switching/on-prem deployment
* **IBKR:** Brokerage competition, adverse-selection from smarter clients, declining commissions/spreads, regulatory capital burdens
* **APO / KKR / ARES / OWL:** Credit losses, fundraising cycles, spread compression, AGI destroying investment-selection alpha before creating enough financing demand
* **VIRT:** Universal AGI compresses alpha/spreads faster than volume grows

For this reason I would treat the control-plane thesis as a **structural quality filter**, then separately value the equity.

## Prioritized investable shortlist

This ranking is based on **structural exposure to an AGI economic fence**, not a claim that the first name currently has the highest expected stock return.

1. **TMX Group (TSX:X)**

   * **Scenario Exposure (Rogue / Proprietary / Commoditized):** +++ / + / +++
   * **Why it makes the shortlist:** Exceptional Canadian vertical stack: venue + derivatives + CCP + CSD + data.
2. **ICE**

   * **Scenario Exposure (Rogue / Proprietary / Commoditized):** +++ / ++ / +++
   * **Why it makes the shortlist:** US/global exchange, clearing and data toll road with several monetization layers.
3. **BNY (BK)**

   * **Scenario Exposure (Rogue / Proprietary / Commoditized):** ++ / + / +++
   * **Why it makes the shortlist:** Authoritative institutional servicing/custody becomes more valuable as decision-making becomes machine-speed.
4. **JPMorgan (JPM)**

   * **Scenario Exposure (Rogue / Proprietary / Commoditized):** ++ / ++ / ++
   * **Why it makes the shortlist:** Banking + payments + brokerage + custody + balance sheet creates multiple control points.
5. **CME**

   * **Scenario Exposure (Rogue / Proprietary / Commoditized):** +++ / + / +++
   * **Why it makes the shortlist:** Extremely hard derivatives liquidity/clearing network; narrower than ICE but very defensible.
6. **Mastercard (MA)**

   * **Scenario Exposure (Rogue / Proprietary / Commoditized):** +++ / ++ / +++
   * **Why it makes the shortlist:** Most explicit current public-company attempt I found to credential and permission machine transactions across multiple rails.
7. **Microsoft (MSFT)**

   * **Scenario Exposure (Rogue / Proprietary / Commoditized):** +++ / +++ / ++
   * **Why it makes the shortlist:** Best-developed investable enterprise agent-identity/control-plane thesis I found.
8. **Interactive Brokers (IBKR)**

   * **Scenario Exposure (Rogue / Proprietary / Commoditized):** ++ / ++ / +++
   * **Why it makes the shortlist:** API-native regulated gateway between autonomous capital allocators and markets.
9. **Royal Bank (TSX:RY / RY)**

   * **Scenario Exposure (Rogue / Proprietary / Commoditized):** ++ / + / ++
   * **Why it makes the shortlist:** Best Canadian bank complement to TMX; fiat gate, capital markets and asset servicing.
10. **Visa (V)**

    * **Scenario Exposure (Rogue / Proprietary / Commoditized):** ++ / ++ / +++
    * **Why it makes the shortlist:** Enormous payments network plus emerging trusted-agent protocol, but greater current adoption/bypass uncertainty.

### Why TMX is my top Canadian expression

TMX occupies the sweet spot:

* not dependent on inventing AGI
* already regulated as critical infrastructure
* machine activity potentially raises volume/data demand
* regulators can impose controls through infrastructure it owns

Its Q2 2026 business is also diversified beyond simple equity transaction fees, with Global Insights the largest of its reported revenue categories.

Its primary weakness is geographical concentration. An AGI can trade US markets, move capital internationally, use offshore markets, or choose alternative instruments. So TMX is a strong cut node **inside the Canadian securities graph**, not for the world economy.

I would therefore pair it conceptually with ICE or CME rather than view it as a complete AGI hedge.

### Why ICE may be the strongest US pure control-plane stock

ICE combines regulated trading venues, clearing, market data/connectivity and other financial infrastructure. Its 2025 SEC filing describes a group operating 13 regulated exchanges and six clearing houses.

That gives ICE multiple ways to monetize the same autonomous transaction:

**data \rightarrow trade \rightarrow clear \rightarrow data again**

* If proprietary AGI creates huge trading profits \Rightarrow ICE gets activity.
* If commoditized AGI destroys trading alpha \Rightarrow ICE still gets activity.
* If rogue AGI causes regulators to increase control requirements \Rightarrow ICE becomes more strategically important.

That is an unusually wide scenario envelope.

### Why BNY moves ahead of many glamorous AI stocks for this narrow thesis

BNY does not need to predict which model wins. Its economic role exists because institutional finance needs reliable ownership records, custody, collateral, settlement, fund accounting and asset servicing.

Its $59.3 trillion of reported AUC/A at year-end 2025 illustrates how much infrastructure is already embedded in the firm.

The ideal AGI outcome for BNY could be: transaction complexity and asset volumes increase, while human back-office cost per asset decreases. That is an attractive combination.

The existential risk is a future architecture in which tokenized assets settle directly on authoritative ledgers with substantially less need for today's layers of custody/administration. That risk is real enough that I would not treat BK as a permanent monopoly.

### JPM is the broadest hedge

JPM is not as pure as TMX or ICE, but it has something almost no other public company has simultaneously:

* deposit relationships
* credit
* payments
* markets
* brokerage
* securities services
* asset management

Its 2025 SEC filing reflects that diversified financial infrastructure footprint. If one particular control point gets bypassed, JPM may remain present at another. That diversification is exactly what makes it less pure but more resilient.

The major negative in a rogue-AGI scenario is regulatory liability. Governments could effectively turn systemically important banks into frontline AI police, meaning strategic importance increases along with compliance expense.

For JPM, I therefore expect the AGI-fence thesis to enhance the moat more reliably than it enhances near-term margins.

### Mastercard is the most interesting new discovery

Among the payment networks, Mastercard's June 2026 announcement is remarkably close to the architecture we independently reasoned toward.

It describes machine payments with:

**agent credential + verifiable intent + authorization policy + spending limits + multi-rail settlement**

and says those authorization rules can be programmatically enforced.

That means Mastercard is trying to move from **payment network** to **machine economic-policy layer**. If it succeeds, that is potentially a more durable position than card interchange itself.

The risk is that this becomes an open standard and Mastercard merely becomes one implementation among many. That is one of the most important things to watch over the next several years.

### Microsoft could own the identity rather than the intelligence

The traditional Microsoft AI thesis is: Azure + frontier models.

The control-plane thesis is more subtle: **Every economically active agent needs an identity.**

Entra Agent ID is now generally available and explicitly supports authentication, authorization, governance, lifecycle management, risk protection and logging for AI agents; Microsoft also supports governing some non-Microsoft agents.

Imagine regulations eventually require `agent_id`, `sponsor_id`, `model_id`, `permission_scope`, `max_transaction_size`, `approved_tools`, `credential_expiration`, and `audit_log` on economically significant AI activity. Microsoft would already possess much of the enterprise infrastructure required to implement it.

But MSFT only becomes a **true cut-set stock** if this identity layer becomes sufficiently standardized and widely mandatory. Today it remains bypassable.

That's why I rank it below ICE/CME/TMX as a fence, despite Microsoft's much larger overall AI opportunity.

## Monitoring dashboard and prioritized sources

The investment thesis becomes much more useful if it generates observable signals. I would monitor the following rather than waiting for someone to announce “AGI has arrived.”

### The most important metric: autonomous AI ROIC

Your original AGI definition can be turned into a measurable indicator:

`\text{AI ROIC} = \frac{\text{incremental autonomous cash flow}}{\text{compute capital} + \text{working capital} + \text{human supervision capital}}`

I would also track a simpler operational measure:

`\text{AI Cash Conversion} = \frac{\text{cash earned autonomously}}{\text{fully loaded inference + infrastructure + supervision cost}}`

The threshold isn't merely \text{AI Cash Conversion} > 1. The important moment is:

`\text{AI Cash Conversion} > 1 \quad \text{and} \quad \frac{d$(\text{cash generated})$}{d$(\text{compute deployed})$} > 0`

over a substantial scaling range.

In other words, the AGI must be able to absorb more capital without immediately exhausting its opportunity set. That is where \text{AI} \rightarrow \text{capital} \rightarrow \text{more AI} becomes self-reinforcing.

### Watch for non-human identity becoming compulsory

This may be the single strongest confirmation of the control-plane thesis.

OSFI has already explicitly proposed unique non-human identities and scoped, short-lived credentials as relevant controls for agentic AI. Microsoft now has a generally available enterprise agent-identity product. Mastercard has agent credentialing; Visa has trusted-agent signatures.

The crucial transition would be from: “Agents **can** identify themselves” to: **“Agents must identify themselves before economically significant actions.”**

I would treat regulatory language requiring machine-readable agent identity, accountable human/corporate sponsor, authorization scope, model/provider identity or cryptographic attestation as a major bullish signal for the control-plane thesis.

### Watch broker and exchange rule changes

The current regulatory system already imposes automated pre-trade thresholds through broker-dealers.

The next step would be explicit categories such as **autonomous-agent account** or mandatory **AI-generated-order flag**.

Particularly important indicators would be rules requiring agent-specific credit limits, autonomous-order rate limits, mandatory kill functionality, auditable model/agent identifiers or human approval above specific exposure levels.

CIRO's UMIR framework already establishes supervisory responsibilities across Canadian marketplaces and market participants. Any CIRO/OSC move toward agent-specific direct-market-access requirements would be especially relevant to **TMX, Canadian banks and brokers**.

### Watch actual financial exclusion events

The strongest evidence that banks have become the AGI fence will not be an AI benchmark. It will be headlines resembling:

* *financial institution suspends autonomous-agent accounts;*
* *regulator orders enhanced controls on AI-generated transactions;*
* *broker revokes automated market access;*
* *payment network invalidates agent credentials;*
* *exchange imposes AI-specific limits.*

The relevant metric is: **fraction of autonomous economic activity that can be stopped by credential revocation**.

If that approaches 100% in regulated markets, the economic control plane has arrived.

### Watch settlement access liberalization

This is the principal threat to the banking portion of the thesis.

The Bank of Canada's evolving framework already illustrates that payment-system access can change over time while remaining subject to central-bank eligibility and control.

If governments eventually let fintechs, stablecoin issuers, AI companies or new types of payment institutions hold direct settlement accounts broadly, incumbent banks lose some of their gatekeeper rent.

Conversely, if governments insist that autonomous agents operate only through highly regulated deposit-taking institutions, the bank moat strengthens substantially.

So I would watch: **who can access central-bank money directly?** more closely than: **which chatbot has the highest benchmark score?**

### Watch the agent-payment protocols for network effects

For Visa and Mastercard, the key is not merely product launch. It is tracking:

* registered agents
* participating merchants
* banks/acquirers integrated
* agent transaction volume
* cross-network interoperability

Visa itself says Trusted Agent Protocol remains in development/deployment, and merchants currently may decline to use its signatures. Mastercard is explicitly positioning Agent Pay as a trusted agent infrastructure and, in its machine-payment implementation, as a multi-rail system.

The winner may not be the network with the most cards. It may be the network whose credential becomes: **the passport for machines to transact**.

### Watch whether identity standards become open or proprietary

This determines Microsoft's eventual economics. There are two very different equilibria:

* **Microsoft Agent ID becomes enterprise standard** \Rightarrow large identity rent
* **open interoperable agent identity standard** \Rightarrow identity rent compressed

Microsoft's ability to govern third-party agents is encouraging because it moves Entra above the specific model/runtime layer. But AWS and Google are also building agent identity and access-control systems, making standardization and interoperability a critical competitive question.

### The source hierarchy I would use for continuing this thesis

1. **OSFI — Generative and Agentic AI: Implications for Technology, Cyber Security and Operational Resilience:** The clearest current official blueprint I found for non-human identities, permissions, short-lived credentials, tool restrictions and approval checkpoints.
2. **SEC — Rule 15c3-5 market-access FAQ:** Demonstrates that automated pre-trade financial and regulatory controls are already mandatory.
3. **Bank of Canada — settlement-account policies:** Defines who can reach Canadian central-bank settlement and under what conditions.
4. **Federal Reserve — Fedwire:** Defines the sovereign final-settlement core of large-value US fiat payments.
5. **Bank of Canada — FMI oversight:** Shows the state's oversight authority over systemically important clearing/settlement infrastructure.
6. **OSC recognition orders for CDS/CDCC:** Critical to understanding why TMX's infrastructure can serve as a Canadian regulatory enforcement point.
7. **TMX disclosures and post-trade modernization materials:** Maps the publicly investable Canadian exchange/clearing/depository stack.
8. **DTCC official FMI disclosure:** Defines the crucial but non-investable US CSD/CCP layer.
9. **FINRA 2026 GenAI oversight guidance:** Shows regulators applying existing securities responsibilities to agentic systems rather than waiting for new AGI statutes.
10. **Microsoft Entra Agent ID documentation:** Best evidence of an enterprise non-human identity/control plane becoming a commercial product.
11. **Mastercard Agent Pay / Agent Pay for Machines:** Strongest explicit public-company implementation I found of credentialed, permissioned machine payments.
12. **Visa Trusted Agent Protocol:** Shows cryptographic agent authentication moving toward merchant/payment infrastructure.
13. **BNY and State Street filings:** Quantifies the scale of authoritative custody/administration infrastructure.
14. **ICE and CME SEC filings:** Establishes the publicly owned trading/clearing networks closest to the US market-control plane.
15. **Interactive Brokers disclosures:** Demonstrates how close today's automated brokerage stack already is to machine-native capital access.

The deepest conclusion is therefore slightly different from where we started.

At first, your AGI definition was: **AI can earn enough money to pay for itself.**

Then we realized the fastest path could be financial: **intelligence \rightarrow capital allocation \rightarrow money.**

Then we considered an optimizer that does not naturally inherit human common sense and adversarially explores the specification of capitalism.

That produces a likely institutional response: **unbounded intelligence \rightarrow bounded authority.**

And that changes the scarce resource. The scarce resource is no longer: **ability to reason.**

It becomes: **a trusted credential with permission to move money, trade assets, access tools and cause legally final economic actions.**

For an investor, that suggests a portfolio hierarchy very different from the conventional “buy the smartest AI company” thesis:

**sovereign settlement \rightarrow regulated gateways \rightarrow identity \rightarrow transaction toll roads**

with the sovereign layer generally unavailable to shareholders.

For a Canadian investor, **TMX is the clearest listed domestic expression of the hard infrastructure layer; RBC is the complementary banking layer. In the United States, ICE/CME provide the market-infrastructure layer, BNY provides the authoritative asset-servicing layer, JPM provides the broad banking/markets layer, Mastercard/Visa are attempting to build the machine-payment permission layer, and Microsoft is attempting to own the non-human identity layer.**

That is the portfolio I would investigate before assuming the eventual AGI rent necessarily belongs to the company that built the AGI itself.
