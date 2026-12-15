# Stock-Market Circuit Breakers: History, Design Evolution, Mechanics, and Trading Implications

Original report saved in ChatGPT Library: 2026-08-13 Archive PDF prepared: November 2, 2026 Coverage: U.S./Canada-listed investments where applicable

Archive fidelity. The analysis below reproduces the available original research text, with page layout and wide-table presentation adjusted for print. It has not been re-verified using November 2026 financial or market data; consult source disclosures before trading.

![](2026-08-13-stock-market-circuit-breakers-cover.png)

## Executive summary

Stock-market circuit breakers are best understood as market-microstructure controls, not as mechanisms for determining fair value and not as automatic contrarian trading signals. Their design has evolved through repeated episodes in which a previous generation of safeguards proved mismatched to the failure mode it was supposed to control. Black Monday in 1987 exposed a systemic liquidity and coordination problem across stocks, futures, program trading, and portfolio insurance; the first U.S. market- wide circuit breakers followed in 1988. The October 1997 event then demonstrated that fixed Dow-point thresholds became increasingly sensitive as the index rose and that a known nearby halt could itself affect behavior—the “magnet effect.” The rules were therefore shifted to percentage thresholds. The 2010 Flash Crash exposed a different weakness: a market could suffer violent, localized liquidity failures and absurd individual-security prints without breaching the then-10% market-wide threshold. That episode led first to single-stock circuit breakers and then to Limit Up–Limit Down, or LULD. The current U.S. market-wide system uses the S&P 500, measured from its previous closing value. A 7% decline is Level 1, 13% is Level 2, and 20% is Level 3. Level 1 and 2 events before 3:25 p.m. ET trigger at least a 15-minute market-wide halt and may each occur only once per day; a Level 3 event ends regular trading for the day. The current February 2026 NYSE procedures continue to use this architecture. Individual U.S. stocks operate under a different mechanism. LULD continuously calculates price bands around a rolling five-minute reference price and prevents executions outside those bands. For Tier 1 securities above $3—principally S&P 500, Russell 1000, and designated high-volume ETPs—the ordinary parameter is 5%; Tier 2 securities above $3 generally use 10%. The bands are wider at the open and close. If a security remains in a limit state for 15 seconds, its primary listing exchange declares a trading pause and normally attempts a reopening after five minutes. A third mechanism, SEC Regulation SHO Rule 201, is often confused with a trading halt. It is not one. Once a covered stock falls at least 10% from its previous closing price and the listing market disseminates the trigger, ordinary short sales generally may not be executed at or below the current national best bid. The restriction persists for the rest of that day and the following trading day and can be retriggered. Canada deliberately harmonizes its market-wide circuit breakers with the United States: when U.S. markets are open, the S&P 500's 7%/13%/20% framework governs coordinated Canadian halts; when Canada is trading while U.S. markets are scheduled to be closed, the S&P/TSX Composite becomes the reference, with the same thresholds and timing rules. Canadian single-stock circuit breakers are structurally different from U.S. LULD: CIRO generally imposes a five-minute, all-marketplace halt for an eligible stock moving 10% from 9:50 a.m. to 3:30 p.m., while a 20% threshold applies during the first 20 minutes after 9:30. The empirical evidence is nuanced. Halts can improve the process of price discovery without reversing the direction of prices. During March 2020, all four U.S. Level 1 market-wide halts were followed at some point by a lower S&P 500 intraday level: approximately −8.01%, −9.58%, −12.18%, and −9.83%, compared with the −7% trigger. Yet the SRO working group found that quote volatility generally subsided after reopenings and concluded that the mechanism had operated as intended. In other words, the halt reduced disorder without establishing a price floor.

March 2020 market-wide circuit-breaker price

paths

*Figure: S&P 500 post-halt intraday lows and closing returns on the four March 2020 MWCB dates. The important feature is that every event traded below the −7% Level 1 threshold after reopening, while March 18 subsequently recovered strongly into the close. Data from the SRO Market-Wide Circuit Breaker Working Group. * Download the chart

For trading, therefore, the primary lesson is:

The breaker itself is not the alpha. The potentially exploitable information is the state of liquidity, the source of the shock, the reopening imbalance, and what related markets are saying while cash equities cannot trade.

For a systematic trader, single-stock LULD events are considerably more researchable than market-wide circuit breakers because they supply a much larger event sample. SEC research found extremely rapid post-pause reversals in a large fraction of early LULD events—83% of Tier 1 Phase I pauses and 87% of Tier 1 Phase II pauses returned to the pre-limit-state price region within one minute after resumption—suggesting that many pauses reflected temporary liquidity gaps rather than durable fundamental repricing. But those historical percentages should not simply be converted into a “buy every limit-down reopen” strategy because low-volume stocks, news events, opening auctions, repeated pauses, and changing LULD rules create major selection and execution biases. The most promising research program is consequently conditional, not unconditional: classify every event as news-driven versus liquidity-driven; distinguish opening, intraday, and closing events; separate Tier 1 from Tier 2; measure pre-halt order-book depletion; use futures, sector ETFs, credit, rates, and FX to estimate a contemporaneous “fair” market move; and trade only when the halted security's dislocation materially exceeds the move implied by those controls. That framework is more defensible than treating a circuit breaker as a mechanical buy or sell signal.

## Historical evolution and why the architecture changed

The evolution of circuit breakers is easier to understand as a sequence of engineering fixes to distinct market failure modes.

Period Event or rule Design Problem revealed / rationale

1987 Black Monday No modern coordinated MWCB Liquidity collapse, fragmented cash/futures markets, program trading and portfolio-insurance feedback, execution uncertainty

1988 First U.S. MWCB 250 Dow points → one-hour halt; 400 → subsequent two-hour halt Coordinated cooling-off mechanism after 1987

1996–97 Revised point triggers 350 / 550 Dow points; shorter halts Rising index level had made original point triggers too sensitive

Oct. 1997 First actual U.S. MWCB activation First halt at roughly −4.5%; second effectively ended day around −7% Thresholds were clearly too low; evidence of pre-halt acceleration/ magnet behavior

1998 Percentage redesign 10% / 20% / 30% DJIA Scale invariance: thresholds move with market level rather than becoming obsolete

May 2010 Flash Crash 10% market-wide first threshold was not reached despite extraordinary intraday dislocations Market-wide rules could not handle isolated securities, fragmented electronic liquidity, or very fast transitory moves

2010–12 Single-stock pilot Individual-security pauses Temporary response to Flash Crash

2012–13 Modern MWCB + LULD S&P 500 7% / 13% / 20%; LULD price bands Broader benchmark, shorter pauses, lower first threshold; execution prevention rather than merely canceling absurd prints

2019 LULD made permanent Permanent NMS Plan Single-security volatility controls became durable market infrastructure

March 2020 Four Level 1 MWCB events Modern framework's first real stress test Confirmed operational viability; exposed need for better futures/ cash alignment

Oct. 2020 onward CME alignment Futures overnight limit moved toward 7%; major index futures resume before cash after MWCB Give cash-equity reopening auctions fresh price discovery from futures

Current U.S./ Canada Coordinated frameworks U.S. 7/13/20; Canada harmonized Cross-market and cross-border coordination

Sources: SEC historical analysis, SEC/CFTC Flash Crash report, SEC LULD approval materials, SRO March 2020 report, NYSE current rules, and CIRO guidance.

### Black Monday and the original idea

On October 19, 1987, the Dow Jones Industrial Average lost roughly 22.6% in one session. Regulators' subsequent concern was not simply that prices had fallen dramatically. Their concern was that the mechanism connecting natural buyers and sellers had ceased to work normally. Contemporary SEC discussions emphasized portfolio insurance, index arbitrage, the connection between stock- index futures and cash equities, overloaded automated order systems, and severe uncertainty about the prices at which orders would actually execute. This distinction is central to the economics of circuit breakers. Greenwald and Stein's influential post-crash work argued that a market can suffer transactional risk: potential value buyers may believe securities are cheap but refrain from submitting orders because the execution mechanism itself is unreliable and they cannot confidently predict the price at which an order will be filled. Properly designed circuit breakers can therefore be useful not because a regulator knows the correct value of the S&P 500, but because a temporary interruption can allow latent demand, information, and liquidity to reassemble. The first coordinated U.S. market-wide rules, adopted in 1988, used fixed DJIA moves: a 250-point drop triggered a one-hour halt and a 400- point move a subsequent two-hour halt. At 1988 market levels, those represented roughly 12% and 19% moves. That solution contained a basic scaling defect. By July 1996, the same 250- and 400-point moves represented only about 4.5% and 7% of the

Dow. The market had risen, while the absolute-point circuit breaker had not risen proportionally. Regulators consequently shortened the halts and moved the triggers to 350 and 550 points—but the underlying point-versus-percentage problem remained.

### The 1997 lesson: a circuit breaker can become part of the problem

On October 27, 1997, the 350-point circuit breaker was triggered at approximately 2:36 p.m. ET. It represented only a 4.54% decline. Trading stopped for 30 minutes. After the 3:06 reopening, the market fell rapidly enough to hit the 550-point trigger at 3:30 p.m., ending trading early; the Dow finished down 554.26 points, or 7.18%. The next day it initially declined again but ultimately closed up 337.17 points, or 4.71%. The SEC's post-event analysis concluded that the first threshold was too sensitive: a comparable percentage decline had occurred 11 previous times since 1945. It also found an especially important behavioral issue around the second trigger. Suppose a trader knows that trading will stop when the index reaches a nearby threshold. A seller who had intended to execute over the next hour may accelerate the trade:

$$\text{Expected future liquidity}=0 \quad \Rightarrow \quad \text{sell now}.$$

At the same time, a prospective liquidity provider can rationally delay:

$$\text{known halt approaching} \quad \Rightarrow \quad \text{wait for reopening price}.$$

Both decisions reduce immediate buy-side liquidity. That is the magnet effect predicted by Subrahmanyam's theoretical work: a known future trading restriction may cause agents to move trades forward in time, potentially increasing pre-halt price variability rather than reducing it. The 1997 data did not show unequivocal magnet behavior before the first halt, but the evidence became considerably stronger before the second, day-ending halt. The SEC reported strong industry perceptions of accelerated selling; the S&P 500's decline rate from the 3:06 reopening to 3:30 was around 0.10% per minute, approximately ten times its morning pace, while relative spreads and liquidity conditions deteriorated. Goldstein and Kavajecz's subsequent microstructure analysis of October 1997 found that liquidity providers withdrew substantial depth from the limit-order book in the extreme market environment; sell- market-order activity increased and buy limit orders were cancelled more aggressively as the breaker approached. Their work also emphasizes that the cost of supplying liquidity electronically became sufficiently high that participants shifted toward the discretion available on the floor. The policy response was sensible engineering: stop measuring a relative shock with an absolute unit. Beginning in 1998, the U.S. moved toward percentage-based 10%, 20%, and 30% thresholds, recalibrated relative to market level, with time-of-day rules designed to avoid unnecessarily closing markets late in the session.

### The Flash Crash changed the target from “market” to “security”

On May 6, 2010, the weakness was no longer primarily an improperly calibrated market-wide threshold. The problem was that electronic liquidity could disappear at extraordinary speed and differently across instruments.

By around 2:30 p.m. ET, major indexes were already down more than 4%. They then lost another roughly 5–6% within minutes and rebounded almost as quickly. More than 20,000 trades across more than 300 securities occurred at prices at least 60% away from earlier values; some trades occurred at one cent, while others printed at extraordinarily high prices. Yet the existing 10% market- wide breaker did not activate. The SEC/CFTC reconstruction documented a dramatic erosion of depth. Buy-side E-mini S&P 500 liquidity had already fallen from nearly $6 billion to about $2.65 billion before the most violent portion of the event. A large trader then began selling approximately 75,000 E-mini contracts, roughly $4.1 billion notionally, through an algorithm targeting about 9% of the previous minute's volume without regard to price or elapsed time. High-frequency traders initially absorbed some inventory, then sold aggressively themselves, creating what the report described as a “hot potato” dynamic. Near the trough, E-mini buy-side depth fell to less than 1% of its morning level. The SEC/CFTC data visually show the evaporation of E-mini and SPY buy-side market depth as the event intensified; the recovery in prices coincided with liquidity returning. CME's five-second Stop Logic pause at 2:45:28 p.m. was followed by reduced selling pressure, increased buy interest, and stabilization in the E-mini. But in fragmented cash equities, market makers and liquidity providers frequently widened quotes or withdrew, producing wildly heterogeneous outcomes across individual securities. The structural lesson was profound:

A system that only watches the aggregate index cannot prevent a single stock or ETF from temporarily trading at a nonsensical price.

Regulators therefore introduced a temporary single-stock circuit-breaker pilot and subsequently created LULD. The SEC approved LULD in 2012; implementation began in April 2013 for Tier 1 securities and was subsequently extended to the broader NMS universe. The framework was eventually made permanent in 2019. At the same time, the market-wide system was redesigned. The 2010 episode had shown that the previous 10% first threshold could fail to activate during an extraordinarily disruptive market event. The SRO working group's later description is unusually candid: after 1997 showed that roughly 4.5% and 7% triggers were too low and the Flash Crash showed that 10% was arguably too high, the new system “in effect” split the difference, producing today's 7%, 13%, and 20% levels. The reference index also changed from the DJIA to the much broader S&P 500, and Level 1/2 halt duration was standardized at 15 minutes. That evolution illustrates why the current architecture is layered rather than based on one universal breaker: market-wide breakers address systemic liquidity exhaustion; LULD addresses localized extraordinary volatility; Rule 201 affects short-sale execution after a severe individual-stock decline; exchange auctions handle coordinated price discovery after a pause.

## Current mechanics and institutional architecture

### U.S. market-wide circuit breakers

As of the NYSE's February 2026 procedures, the three market-wide thresholds remain:

Level Trigger from previous S&P 500 close Trigger window Result

Level 1 −7% 9:30 a.m.–before 3:25 p.m. ET Minimum 15-minute market-wide halt

Level 2 −13% 9:30 a.m.–before 3:25 p.m. ET Minimum 15-minute market-wide halt

Level 3 −20% Any time during regular session Market closed for remainder of trading day

A Level 1 and a Level 2 halt can each occur only once during a day. Thus, after a Level 1 reopening, another 7% movement does not generate another Level 1 halt; a new market-wide halt requires the S&P 500 to reach Level 2. Operationally, the system is more elaborate than “the NYSE presses a stop button.” The consolidated securities information processors calculate and distribute the threshold values based on the prior S&P 500 close. During regular trading, S&P 500 values are monitored; once a threshold is breached, market-wide messages propagate through the Securities Information Processors, and primary listing exchanges send regulatory halt messages for their securities. During the four March 2020 events, more than 9,000 equity symbols were halted through this coordinated mechanism. The SEC's role is primarily rule and plan oversight: national securities exchanges and FINRA are self-regulatory organizations whose coordinated rules and national-market-system plans operate subject to SEC approval. The SROs and exchanges implement those approved rules and run the trading systems. The primary listing exchange is especially important for reopening its securities. The SIPs distribute consolidated market-wide and security-level status information. FINRA provides the corresponding regulatory framework for relevant off-exchange activity.

### What happens during the 15 minutes

The halt is not operationally dead time. It is an order-collection and price-discovery period.

NYSE, NYSE Arca, and NYSE American accept auction-eligible orders in their primary-listed securities, including market orders, displayable limit orders, Market-on-Open and Limit-on-Open orders. Requests to cancel or modify resting orders are accepted. Certain non-displayed interest is cancelled or rejected, and IOC orders are rejected during the halt. Orders designated for the close can continue to be accepted under the relevant exchange rules. The earliest reopening auction is 15 minutes after a Level 1/2 trigger. For NYSE-listed stocks, Designated Market Makers can facilitate the reopening either electronically or manually; a manually facilitated auction need not occur precisely at the 15-minute mark. The objective is to consolidate accumulated buying and selling interest into a single price before continuous trading resumes. This is why a sophisticated trader should monitor auction imbalance information, not merely count down to the reopen. The reopening print is an endogenous result of all the demand and supply accumulated while ordinary continuous execution was unavailable.

### LULD mechanics

LULD operates continuously at the individual-security level and is fundamentally different from a traditional “stop after the crash” circuit breaker.

For each NMS stock, the plan processor calculates a Reference Price using the arithmetic mean of eligible transactions during the immediately preceding five-minute period. New price bands are obtained by applying the appropriate percentage parameter above and below that reference. The reference is not updated for every tiny move; under the published plan, the pro-forma reference generally must move by at least 1%, and an updated reference remains in force for at least 30 seconds. The main parameters are:

U.S. LULD class Reference price Ordinary percentage parameter

Tier 1: S&P 500, Russell 1000, designated ETPs > $3 ±5%

Tier 1 $0.75–$3 ±20%

Tier 1 < $0.75 Lesser of $0.15 or 75%

Tier 2: other covered NMS stocks > $3 ±10%

Tier 2 $0.75–$3 ±20%

Tier 2 < $0.75 Lesser of $0.15 or 75%

Tier 2 leveraged ETP Various Base Tier 2 parameter multiplied by leverage ratio

Rights and warrants are excluded from the Plan. Designated ETP Tier 1 lists are reviewed periodically; Nasdaq, for example, published an updated Tier 1 ETP list effective July 2026. The published Plan applies double percentage parameters from 9:30–9:45 a.m. and 3:35–4:00 p.m., reflecting the naturally larger uncertainty surrounding opening and closing price discovery. Critically, an

LULD band is not simply a “halt price.” Trading centers must have procedures preventing executions below the lower band or above the upper band. A security enters a Limit State when the National Best Offer equals the lower band, or the National Best Bid equals the upper band, under specified conditions. If the quoted pressure disappears—because the limit-state quotations are executed or cancelled—within 15 seconds, ordinary trading can resume without a formal pause. If it persists for 15 seconds, the primary listing exchange declares a Trading Pause. Five minutes after declaring the pause, the primary exchange attempts to reopen using its normal reopening procedure. If no reopening price is reported within ten minutes, and no separate regulatory halt has been declared, other trading centers may begin trading under the Plan's fallback procedures. This architecture reflects a subtle but important improvement over the initial post-Flash-Crash single-stock breaker:

LULD first tries to prevent an extreme execution while keeping the market open, and only pauses the stock when the quoted imbalance cannot resolve within the permitted band.

### Rule 201: a trading constraint, not a halt

Rule 201 of Regulation SHO activates when the listing market determines that a covered security has declined at least 10% from its previous closing price and disseminates that information through the appropriate plan processor. The alternative uptick restriction then applies for the remainder of the current day and the following trading day; it can be retriggered by another qualifying decline. For ordinary short-sale executions, a short seller generally cannot execute at or below the current National Best Bid; an undisplayed short sale, for example, may ordinarily execute only above the current NBBO bid once Rule 201 is active, subject to regulatory exceptions. The distinction matters to a trading model. A stock can simultaneously be:

- subject to LULD bands;

- under an LULD trading pause;

- subject to Rule 201 after having fallen 10%;

- affected by an exchange news halt or other regulatory halt.

These are different states with different execution rules. A backtest that collapses them into a single flag will produce misleading results.

### CME and cross-market price discovery

The futures market is particularly relevant because it can continue contributing to index price discovery while the cash market is interrupted.

March 2020 exposed an awkward sequencing problem. E-mini S&P 500 futures had already entered a then-5% overnight limit-down state before the March 9, 12, and 16 cash-market Level 1 circuit breakers. That meant the instrument ordinarily relied upon for the freshest broad-market price discovery was constrained before cash equities even opened. The post-event task force recommended better alignment. CME subsequently widened key overnight U.S. equity-index futures limits to 7% and changed procedures so major index futures can resume after ten minutes of a Level 1/2 cash-market halt—five minutes before the 15-minute cash-equity reopening. The explicit purpose was to provide an updated price-discovery signal for the cash auctions. Current CME materials apply 7%, 13%, and 20% downside limits during the relevant U.S. cash-market portion of the session and 7% up-and-down overnight limits to covered U.S. index products, with additional product-specific dynamic mechanisms. For an event trader, this makes the final five minutes before a cash reopening particularly informative.

### Canada

Canada's architecture is explicitly cross-border. CIRO's guidance states that when U.S. markets are open, Canadian market-wide halts are coordinated with the U.S. S&P 500 framework:

ENTRY 1

Canadian MWCB condition: U.S. markets scheduled open Reference: S&P 500 Level 1: −7% Level 2: −13% Level 3: −20%

ENTRY 2

Canadian MWCB condition: Canada open while U.S. scheduled closed Reference: S&P/TSX Composite Level 1: −7% Level 2: −13% Level 3: −20%

Level 1 and 2 before 3:25 p.m. use 15-minute halts; at or after 3:25, trading normally continues unless Level 3 is reached. Level 3 halts trading for the remainder of the day. Under Canada's regulatory framework, CIRO has authority under UMIR to impose regulatory halts affecting individual securities, groups of securities, or securities generally. Canadian single-stock circuit breakers, however, are not simply a copy of U.S. LULD. CIRO states that an eligible stock moving 10% or more from 9:50 a.m. to 3:30 p.m. can trigger a five-minute halt across Canadian marketplaces; during 9:30–9:50, the threshold is 20%. CIRO can extend the halt another five minutes or replace it with a manual halt where, for example, material news requires additional time. For cross-listed stocks such as Canadian banks, energy producers, or technology companies, this distinction creates potentially useful microstructure signals: a trader needs to know whether U.S. LULD, Canadian SSCB, Rule 201, or a broader market-wide halt is currently constraining one venue and not another.

## Empirical evidence: what halts actually do to volatility, liquidity, and prices

The literature does not support the simplistic proposition that “trading halts reduce volatility.” It depends on what one means by volatility, over what horizon, and relative to what counterfactual.

Lee, Ready, and Seguin's classic NYSE study found that individual trading halts were followed by substantially elevated volume and volatility relative to matched “pseudo-halt” control periods: first-full-day volume was about 230% greater and post-halt volatility approximately 50–115% greater, although the excess volatility decayed more rapidly than the volume effect. That evidence is consistent with the idea that a halt can concentrate unresolved information and order flow into the reopening rather than eliminate it. Kim and Rhee's study of Tokyo Stock Exchange price limits found evidence consistent with three criticisms of hard price limits: volatility spillover, delayed price discovery, and trading interference. This literature is not perfectly transferable to U.S. temporary halts—daily hard limits and short trading pauses are different mechanisms—but it provides an important warning against interpreting lower observed volatility during a restriction as lower underlying uncertainty. Conversely, Lauterbach and Ben-Zion's study of circuit breakers around the 1987 crash found that circuit-breaker procedures combined with pre-opening imbalance disclosure reduced next-opening order imbalances and initial price losses, while having little effect on longer-horizon equilibrium responses. That result closely matches the modern regulatory objective: improve the path toward equilibrium rather than dictate the equilibrium itself.

### The 1997 evidence: liquidity deteriorated before the known close

October 1997 offers a particularly clean illustration of why breaker design matters. The first halt occurred at a decline that the SEC ultimately judged insufficiently extraordinary. Reopening itself was technically orderly: more than 82% of S&P 500 stocks on the NYSE reopened by 3:10 p.m., only minutes after continuous trading was allowed to resume. The second threshold had a fundamentally different incentive effect because participants knew it would end the trading day. The SEC found much stronger reports of a magnet effect, deteriorating depth, wider spreads, and a much faster market decline between the first reopening and the second trigger. That experience offers an important design principle:

$$\text{Breaker quality} \neq \text{only halt duration}.$$

It depends on:

$$f(\text{threshold distance},\ \text{time of day},\ \text{known consequences}, \text{alternative venues},\ \text{liquidity state}).$$

A 5% breaker that merely pauses trading for five minutes has very different anticipatory incentives from a 20% breaker that guarantees the market is closed until tomorrow.

### The Flash Crash: liquidity, not just “selling,” was the state variable

The 2010 episode is perhaps the clearest evidence that volume and liquidity are not synonymous. The SEC/CFTC found very high trading volume while actual resting buy-side depth collapsed. A volume-sensitive execution algorithm therefore accelerated as other traders passed contracts back and forth, even though the market's capacity to absorb net selling was deteriorating. The SEC/CFTC market-depth chart shows E-mini buy-side depth falling from around 70% of its morning reference near 2:00 p.m. to single-digit percentages around the deepest part of the crash; SPY depth also deteriorated sharply. That distinction should directly inform a trading model. A high-volume selloff with stable depth is different from a high-volume selloff in which displayed depth, replenishment, and quote stability are collapsing. Circuit-breaker events overwhelmingly belong to the latter regime.

### March 2020: the halt calmed trading but did not stop price discovery

The four modern U.S. market-wide breaker events occurred on March 9, 12, 16, and 18, 2020. Three occurred almost immediately after the open:

ENTRY 1

Date: March 9 Level 1 trigger: 9:34:13 Reopening begins: 9:49:13 Intraday low vs prior close: −8.01% Close: ≈−7.6%

ENTRY 2

Date: March 12 Level 1 trigger: 9:35:44 Reopening begins: 9:50:44 Intraday low vs prior close: −9.58% Close: ≈−9.5%

ENTRY 3

Date: March 16 Level 1 trigger: 9:30:01 Reopening begins: 9:45:01 Intraday low vs prior close: −12.18% Close: ≈−12.0%

ENTRY 4

Date: March 18 Level 1 trigger: 12:56:17 Reopening begins: 1:11:17 Intraday low vs prior close: −9.83% Close: ≈−5.2%

Sources: SRO Market-Wide Circuit Breaker Working Group. The most important trading observation is unambiguous: the −7% Level 1 line was not support. All four events subsequently traded lower. On March 16 the market approached but did not reach Level 2, bottoming around −12.18%. The working group specifically noted that this continuation suggested equilibrium prices were not anchored to either the 7% or 13% regulatory thresholds. That is strong evidence against the naïve rule:

$$\text{Level 1 fires} \Rightarrow \text{buy SPY immediately}.$$

But it is not evidence that the breaker “failed.” The SRO study found that median second-to-second quote volatility generally declined rapidly after reopening and stabilized around levels comparable to the broader high-volatility period. The working group concluded that the halts appeared to calm volatility without discernible harm. Liquidity analysis also indicated that all S&P 500 stocks reopened within 15 minutes after the end of the four halts, notwithstanding the unusual uncertainty. March 18, when the halt occurred midday after the market had already been functioning continuously, produced especially rapid reopenings. The combined conclusion is:

$$\boxed{\text{Circuit breaker can improve market quality while prices continue falling.}}$$

This is perhaps the single most important conceptual point in the whole subject.

### LULD: much stronger statistical opportunity

Single-stock LULD offers a much richer event set. SEC DERA's early study classified post-pause behavior according to whether prices rapidly reverted toward their pre-limit-state level or continued in the direction of the original shock.

For Tier 1 securities, approximately 83% of Phase I and 87% of Phase II trading pauses in the study were followed by a reversal toward the pre-limit-state price within one minute after trading resumed. Tier 2's Phase II reversal share was approximately 46%; a large proportion of Tier 2 pauses were associated with low-volume securities. This result is much more encouraging for event- driven mean reversion than the market-wide evidence—but requires caution.

First, the SEC's definition is a price-behavior classification, not a transaction-cost-adjusted trading strategy. Second, the sample reflects an earlier LULD regime. Third, the opportunity can disappear between the theoretical reopening price and the price at which an actual trader can obtain a fill. Fourth, the high reversal share means the best liquidity providers have an economic incentive to compete aggressively for precisely these trades.

So the economically interesting question is not:

“Do LULD stocks revert?”

It is:

“After controlling for news, market/sector moves, liquidity, opening effects, auction price, spread, fill probability, and repeated halts, is there enough residual reversal to overcome adverse selection and execution costs?”

That is a testable hypothesis.

## Trading implications and executable strategy frameworks

No historical evidence supports a guaranteed-profit strategy after a market halt. The objective should therefore be to identify conditional expectancy while controlling catastrophic gap and execution risk. The following are research frameworks, not claims of proven alpha.

### Market-wide breakers: trade the information gap, not the threshold

The 7% threshold should be treated as a regime switch. Once reached, normal intraday assumptions about spreads, market impact, correlations, volatility, and stop execution are unreliable. The March 2020 data show explicitly that price can continue several percentage points through the breaker after reopening. A useful event state vector would be:

$$X_t= \begin{bmatrix} ES_t \\ NQ_t \\ VIX_t \\ UST_{2y,t} \\ UST_{10y,t} \\ HY \\ spread_t \\ IG \\ spread_t \\ DXY_t \\ USDJPY_t \\ WTI_t \\ auction \\ imbalance_t \\ breadth_t \end{bmatrix}.$$

The objective is to infer whether the 15-minute halt has produced stabilization, continued fundamental repricing, or merely delayed selling.

Because CME now allows major U.S. index futures to resume before cash equities following Level 1/2 events, the last five minutes of the cash halt are potentially the highest-value observation window. That change was explicitly intended to improve cash reopening price discovery. A backtest-ready market-wide framework could be:

Mean-reversion candidate

Enter long only when all of the following are true:

$$r_{ES,\ reopening} > 0,$$

$$\Delta HY\ spread \leq 0 \quad \text{or materially improving},$$

$$\text{cash reopening price} > \text{futures-implied fair value},$$

or, more conservatively,

$$P_t > P_{\text{reopen}}$$

after a successful retest of the initial post-halt low.

The point is to require the market to demonstrate that marginal selling is exhausted rather than simply assuming −7% is extreme enough.

Continuation candidate

Favor a short or underweight continuation signal when:

$$r_{ES,\ halt} < 0,$$

credit spreads continue widening, Treasury/FX moves remain consistent with risk-off rather than reversing, market breadth continues deteriorating, and the cash reopening fails at or below its auction price.

One possible entry rule is:

$$P_t < P_{\text{reopen low}}$$

after a failed rebound, rather than aggressively shorting the first reopening print.

March 2020 strongly supports testing this asymmetry because every Level 1 event made a lower subsequent intraday low, yet March 18 subsequently rallied dramatically. A continuation rule therefore needs both entry confirmation and a defined exit; “short every reopen and hold to close” would have been badly exposed on March 18.

### Avoid market orders around reopening

Market orders guarantee the urgency of execution, not the execution price. Under the conditions that produce circuit breakers, depth is unusually unstable, and reopening auctions can contain large imbalances. The Flash Crash showed just how far executions can migrate when liquidity disappears. For most discretionary or systematic strategies, limit orders with explicit maximum slippage are preferable.

An execution model should therefore estimate:

$$\text{Realized Edge} = \text{Forecast Return} - \text{Spread} - \text{Market Impact} - \text{Auction Slippage} - \text{Opportunity Cost}.$$

A backtest using midpoint or official reopening prices without a realistic fill model will almost certainly overstate profitability.

For market-wide events, consider separate simulations for:

1.

auction participation;

2.

first continuous quote after reopening;

3.

30 seconds after reopening;

4.

one-minute VWAP;

5.

reclaim/breakout confirmation.

The most profitable paper rule may be impossible to execute at size.

### Single-stock LULD mean reversion

The strongest empirical basis for a circuit-breaker trading strategy is in non-news, liquid, individual-security dislocations, because SEC research documents frequent rapid reversals in the early LULD sample. The core model should estimate a security's “fair” move independently:

$$\hat r_i = \beta_M r_M+ \beta_S r_{\text{sector}}+ \beta_F r_{\text{factor}}+ \beta_{FX}r_{FX} + \beta_Cr_{\text{commodity}}.$$

Then calculate residual dislocation:

$$\epsilon_i=r_i-\hat r_i.$$

A limit-down pause becomes a mean-reversion candidate only when:

$$|\epsilon_i| > k\sigma_{\epsilon,i},$$

with no identified material company-specific information, adequate pre-event liquidity, and evidence that the sector/index has not made a commensurate move.

For example, suppose a liquid semiconductor stock falls 10%, triggers LULD, while:

- the semiconductor ETF is −1%;

- Nasdaq futures are −0.7%;

- no earnings, guidance, litigation, financing, takeover, regulatory, or operational news is present;

- related companies show no comparable move;

- the decline coincides with abrupt depth disappearance rather than a broad repricing.

That is structurally very different from the same 10% decline immediately after an earnings warning.

The first is plausibly:

$$\text{liquidity shock} \rightarrow \text{temporary mispricing}.$$

The second is plausibly:

$$\text{new information} \rightarrow \text{new equilibrium}.$$

The LULD flag alone cannot distinguish them.

A concrete long-rule candidate would be:

$$\text{Enter}= \begin{cases} 1,&\text{limit-down pause} \\ &\land \text{no material news} \\ &\land |\epsilon_i|>3\sigma \\ &\land ADV>\$100m \\ &\land \text{reopen holds above auction low} \\ &\land \text{reclaims auction price or 1-min VWAP} \end{cases}$$

with exit candidates at:

$$\min(5\text{ min},30\text{ min},\text{residual}=0,\text{VWAP target})$$

and a stop/invalidation below the post-reopening low.

Do not assume those particular constants are optimal; they are deliberately specified so they can be tested rather than retrospectively fitted.

### Single-stock continuation

A fundamental-news LULD event should be treated almost as the opposite problem.

A continuation candidate might require:

$$\text{material negative news}=1,$$

$$r_{\text{reopen}}<0,$$

$$P_{\text{reopen}}<P_{\text{pre-pause}},$$

$$\text{rebound fails below auction VWAP},$$

and continuing negative residual relative to sector/market.

This recognizes that an LULD pause does not imply overreaction. The Plan was explicitly designed to accommodate fundamental price moves while slowing their velocity. The key statistic is therefore conditional reversal probability:

$$P(R>0\mid \text{halt type, news, liquidity, tier, time, direction})$$

rather than the unconditional:

$$P(R>0\mid\text{halt}).$$

### Rule 201 as a secondary conditioning variable

Rule 201 can alter the execution environment after a stock falls 10%, because ordinary shorts lose the ability to aggressively execute at or below the current best bid. That does not imply that stocks subject to Rule 201 should rise. Fundamental sellers, long holders, market makers managing inventory, options hedgers, and exempt short activity can still exert selling pressure.

But it is a reasonable backtest variable. Compare otherwise similar −10% events where Rule 201 has just triggered with events below the threshold and ask whether:

$$\Delta\text{bid depth}, \quad \Delta\text{spread}, \quad \text{short-volume share}, \quad r_{+5m}, \quad r_{+30m}$$

change discontinuously around the 10% boundary.

A regression-discontinuity-style design near the trigger may be more informative than a simple before/after average.

### Options: distinguish volatility premium from tail risk

Circuit-breaker events create enormous implied volatility, so selling options can appear attractive. But “IV is high” is not sufficient evidence that volatility is overpriced.

A short-volatility position effectively bets:

$$IV_{\text{sold}} > RV_{\text{future}}+\text{jump premium}+\text{liquidity premium}.$$

During crisis conditions, all three terms on the right can be enormous.

Naked short straddles or short puts are particularly dangerous because:

- reopening gaps can leap through hedging levels;

- the underlying may be untradeable during a pause;

- options may continue experiencing severe quote dislocations;

- delta hedging becomes unreliable exactly when gamma exposure is largest.

A better research framework compares defined-risk structures:

- put-credit spreads after verified stabilization;

- call-credit spreads after failed relief rallies;

- iron condors only after realized volatility begins to compress;

- long-gamma structures before anticipated binary events rather than after IV has already exploded;

- calendars or diagonals when front-end crisis IV is disproportionately high relative to longer expiries.

For each strategy, measure P&L using actual bid/ask quotes, not midpoints.

An especially useful variable is:

$$VRP=IV^2-RV_{\text{forecast}}^2$$

conditioned on the number and direction of recent LULD/MWCB events. The question is not whether implied volatility is high, but whether it is high enough relative to plausible subsequent realized variance and gap risk.

### Cross-market signals

Circuit-breaker trading is fundamentally a multi-market problem. The 1987 experience already demonstrated interconnected cash and derivatives markets, the Flash Crash exposed direct E-mini/SPY feedback, and the March 2020 reforms explicitly altered futures rules to improve price discovery before cash reopened. For a U.S. broad-market event, the most useful live variables are likely:

Signal Bullish stabilization interpretation Bearish continuation interpretation

E-mini S&P futures after resumption Higher lows / basis improves Makes new lows / remains limit constrained

Nasdaq/Russell relative strength Breadth broadens Small-cap/tech weakness deepens

Treasury market Yield/rate panic normalizes Flight-to-quality accelerates or Treasury liquidity itself deteriorates

High-yield / investment-grade credit Spreads stabilize/narrow Spreads widen

USD/JPY and broad USD Funding stress eases Dollar/funding stress intensifies

Oil / commodities Stabilization where shock is growth-related Further crash confirms macro shock

VIX term structure Front end retreats Backwardation steepens

Cash auction imbalance Sell imbalance improves Large imbalance persists

Advance/decline breadth Recovers New lows broaden

These are conditional indicators, not universal signs. For example, a falling Treasury yield can be bullish if it reflects expected policy support or bearish if it reflects accelerating flight-to-quality. A systematic model should estimate relationships within crisis regimes instead of imposing one sign ex ante.

### Position sizing must recognize discontinuous liquidity

Ordinary volatility scaling such as

$$w_t \propto \frac{1}{\sigma_t}$$

is not sufficient in a circuit-breaker regime because the key risk is not simply high continuous volatility; it is non-continuous execution.

A more appropriate sizing rule would impose:

$$w_t= \min \left( w_{\sigma}, w_{\text{gap}}, w_{\text{ADV}}, w_{\text{depth}}, w_{\text{loss limit}} \right).$$

For example, size should be constrained by a hypothetical gap through the next LULD band or by a second market-wide threshold rather than by a conventional one-minute ATR stop.

A stop order does not guarantee the stop price when trading can halt before the stop executes.

For that reason, a trading book designed for these events should use a maximum-loss scenario such as:

$$L_{\text{scenario}} = Q\cdot(P_{\text{entry}}-P_{\text{next feasible reopen}}) + \text{options convexity} + \text{FX/futures basis risk}.$$

Size against that number, not merely against historical intraday standard deviation.

## Single-stock versus market-wide opportunity

The key difference is statistical power.

Modern U.S. market-wide circuit breakers have generated very few live events under the current design. The four March 2020 cases are historically valuable but statistically inadequate for proving a standalone trading strategy. The SRO study itself noted that a 7% S&P 500 intraday decline has historically been rare; under the modern LULD-era framework, the four 2020 dates were the only trigger events in the period examined. Even if a strategy had made money on all four, the confidence interval around its true expected return would remain enormous.

Formally, with sample standard deviation $(s)$ and $(N=4)$,

$$SE(\bar r)=\frac{s}{\sqrt{4}}=\frac{s}{2}.$$

Four observations cannot reliably distinguish regime-specific luck from a repeatable effect, particularly because all four came from one macroeconomic episode over nine calendar days. They are highly correlated observations, not four independent crisis regimes.

Single-stock LULD events offer a far larger population and cross-sectional heterogeneity, making proper statistical inference possible. They also allow matched controls: another stock in the same industry, a similar stock that almost but did not touch its LULD band, or the same stock during non-halt extreme-return episodes.

The opportunity set can therefore be ranked approximately as:

ENTRY 1

Research target: U.S. MWCB Event count: Extremely low Causal identification: Weak Execution complexity: High Likely research value: Useful for crisis playbook, weak standalone alpha research

ENTRY 2

Research target: Canadian MWCB Event count: Extremely low Causal identification: Weak Execution complexity: High Likely research value: Operational/cross-border relevance

ENTRY 3

Research target: U.S. Tier 1 LULD Event count: Much higher Causal identification: Moderate to strong with controls Execution complexity: High Likely research value: Highest priority

ENTRY 4

Research target: U.S. Tier 2 LULD Event count: Very high Causal identification: Complicated by illiquidity Execution complexity: Very high Likely research value: Potential edge but severe transaction-cost bias

ENTRY 5

Research target: Canadian SSCB Event count: Moderate Causal identification: Potentially useful Execution complexity: High Likely research value: Attractive cross-border research

ENTRY 6

Research target: Rule 201 trigger Event count: Very high Causal identification: Good near 10% threshold Execution complexity: Moderate Likely research value: Strong auxiliary research design

The SEC's early LULD evidence particularly favors starting with liquid Tier 1 securities rather than thin Tier 2 names. Tier 1 pauses showed very high one-minute reversal frequencies, while the Tier 2 sample contained many low-volume situations where real-world spread and fill costs are much more problematic. The most promising cross-border design may be dual-listed Canadian/U.S. names. The two countries use different single-stock volatility mechanisms while sharing tightly connected fundamental prices. A U.S. LULD event combined with continuing Canadian price discovery—or the reverse where rules and hours permit—can potentially supply an external fair-value estimate. CIRO's harmonized market-wide framework and distinct SSCB architecture make this a natural microstructure laboratory.

## Backtest and research program

A rigorous study should begin with event reconstruction, not strategy optimization.

### Build the event database

For U.S. securities, collect every LULD limit state and formal trading pause, with at least:

$$\{\text{ticker},\text{date},t_{\text{limit}},t_{\text{pause}}, t_{\text{reopen}},P_{\text{ref}},L,U, \text{tier},\text{direction}\}.$$

Add MWCB events, exchange regulatory/news halts, IPO halts, volatility auctions, and Rule 201 trigger status so that mutually different mechanisms are not conflated. The LULD Plan's distinction between a 15-second Limit State and a formal Trading Pause should be retained explicitly. Recommended data sources include exchange historical halt feeds, CTA/UTP consolidated data, direct exchange feeds, TAQ/NBBO, LULD band data, auction imbalance feeds, FINRA/Rule 201 status where available, corporate news timestamps, EDGAR filings, options OPRA data, CME futures order books, and cross-asset institutional feeds.

For Canada, collect CIRO halt messages and the security universe subject to single-stock circuit breakers, alongside TMX and other Canadian marketplace trades/quotes. CIRO states that qualifying SSCBs propagate across Canadian marketplaces, making the regulator's timestamp central to event reconstruction.

### Use multiple event windows

For each event, construct high-frequency windows:

$$[-60m,-30m,-15m,-5m,-1m,0,+30s,+1m,+5m,+15m,+30m,+60m,\text{close},+1d,+5d].$$

“Zero” should not be one universal timestamp. Run separate panels around:

first limit-state timestamp; •

- formal pause declaration;

- official reopening auction;

- first continuous trade;

- first post-reopen NBBO.

This avoids mechanically attributing an auction jump to continuous post-halt trading.

### Measure returns several ways

Raw return:

$$R_{i,t}=\ln(P_{i,t}/P_{i,0}).$$

Market-adjusted:

$$AR_{i,t}=R_{i,t}-\beta_iR_{M,t}.$$

Sector-adjusted:

$$AR^S_{i,t}=R_{i,t}-\beta_M R_M-\beta_S R_S.$$

Factor/residual return:

$$\epsilon_{i,t}=R_i-\hat R_i.$$

For cross-listed names, add a contemporaneous foreign-market fair-value model corrected for FX.

The distinction is important. A stock that rises 3% after a limit-down reopening when its sector rises 5% has not produced positive relative mean reversion.

### Measure microstructure directly

At minimum, calculate:

$$\text{Quoted Spread}=\frac{Ask-Bid}{Mid},$$

$$\text{Effective Spread} =2\frac{|P_{\text{trade}}-Mid|}{Mid},$$

$$\text{Depth Imbalance} =\frac{Q_B-Q_A}{Q_B+Q_A},$$

$$\text{Realized Spread}_{\tau} =2\\\,D_t(P_t-Mid_{t+\tau}),$$

and order-book depth at 5, 10, 25, 50, and 100 basis points from the midpoint.

The 1997 and 2010 evidence makes depth especially important: major market events can show enormous transaction volume at the same time that executable liquidity is vanishing. Also measure:

- quote update rate;

- cancellations per second;

- replenishment after marketable trades;

- fraction of volume executed at bid/ask;

- order-book slope;

- auction matched shares;

- auction imbalance;

- reopening price versus indicative price;

- reopening price versus last pre-pause midpoint;

- time to normalized spread/depth;

- subsequent LULD re-halt probability.

### Classify the information environment

This is likely the highest-value feature engineering step.

Create mutually informative labels:

$$News_i \in \{ \text{earnings}, \text{guidance}, \text{M\&A}, \text{FDA/regulatory}, \text{financing}, \text{litigation}, \text{macro}, \text{analyst}, \text{none} \}.$$

Use strict timestamp rules. A headline released after the pause cannot explain the initial trigger.

Then classify events as:

$$\text{fundamental},\quad \text{liquidity/transitory},\quad \text{ambiguous}.$$

SEC DERA's own LULD analysis explicitly distinguishes fundamental price moves from temporary liquidity gaps, so this classification is consistent with the mechanism's regulatory purpose.

### Construct appropriate controls

Simple average post-halt returns will be badly confounded because securities that halt are, by definition, extreme observations.

Use at least four control designs.

Matched extreme return: identify the same stock or similar stocks with almost identical pre-event returns that did not enter LULD.

Near-threshold regression discontinuity: compare cases barely inside versus barely outside the relevant band.

Sector/time matched controls: match on industry, capitalization, beta, pre-event volatility, time of day, and market return.

Difference-in-differences: compare changes in spread/depth around halted securities with simultaneous changes in matched non- halted securities.

A useful specification is:

$$AR_{i,+5m} = \alpha +\beta_1 Halt_i +\beta_2 News_i +\beta_3 Illiquidity_i +\beta_4 Open_i +\beta_5 Rule201_i +\beta_6 MarketVol_i + \gamma_{\text{sector}} +\delta_{\text{date}} +\epsilon_i.$$

Then interact:

$$Halt_i\times News_i,$$

because the central hypothesis is that transitory and fundamental events behave differently.

### Explicitly test the magnet effect

For market-wide events, do not restrict the analysis to actual trigger dates. A proper magnet test needs near misses.

Define distance to breaker:

$$D_t=\frac{P_t-P_{\text{breaker}}}{P_{\text{prev close}}}.$$

Estimate whether, as $(D_t\to0)$:

- sell-market-order intensity rises;

- buy depth falls;

- cancellation intensity rises;

- spreads widen;

- price velocity accelerates.

Compare with equally severe declines at times when no breaker is nearby.

The 1997 evidence shows why the consequences of the threshold matter, while the March 2020 working group found no persuasive evidence that the modern 7%/13% levels exerted a comparable magnet effect. A hazard model would be useful:

$$h(t)=h_0(t)\exp (\beta_1D_t+\beta_2Depth_t+\beta_3Spread_t+\beta_4VIX_t+\cdots).$$

### Backtests worth prioritizing

The highest-priority strategy test should be liquid Tier 1 limit-down LULD mean reversion with a no-news filter.

Suggested query logic:

Universe: U.S. Tier 1 NMS securities prior-day price > $5 20-day median dollar volume > $100m

Event: formal LULD limit-down Trading Pause regular intraday session exclude first 15 minutes initially exclude earnings / material filing / major headline +/- 30 minutes exclude broad MWCB days in base specification

Signal: residual decline versus market + sector <= -3 residual sigma reopening auction does not immediately trigger another limit-down state price holds reopening low for 30 seconds enter on reclaim of reopening auction price or 1-minute VWAP

Exit: test +1m / +5m / +15m / +30m residual-return target = 0 end-of-day hard invalidation below post-reopen low

Costs: execute at bid/ask, not midpoint add fee/rebate schedule estimate market impact by participation rate

The second priority should be news-driven continuation:

Event: Tier 1 limit-down pause verified material negative news

Signal: reopen below pre-pause reference 1- to 3-minute rebound fails below reopening VWAP sector-adjusted residual remains strongly negative

Trade: short only where Rule 201/execution mechanics permit alternatively defined-risk bearish options spread

Exit: +5m / +30m / close / next open

The third should test repeated LULD pauses. A second or third limit-down event in the same direction may contain very different information from a first pause:

$$P(\text{continuation}\mid N_{\text{halts}}\ge2)$$

versus

$$P(\text{continuation}\mid N_{\text{halts}}=1).$$

The fourth should study Rule 201 around the −10% discontinuity, comparing spread, bid depth, rebound probability, and short-sale execution immediately on either side of the threshold. The fifth should be a cross-listed Canada/U.S. study. Estimate U.S. fair value from the Canadian listing and FX during a U.S. pause, or vice versa where one market remains informative. Canada's different single-stock breaker structure makes this especially attractive. The sixth should study MWCB reopening direction from futures despite the tiny sample. Rather than claiming statistical significance, build it as an operational crisis playbook:

$$Signal= r_{ES,\text{cash halt last 5m}} + \Delta\text{credit} + \Delta\text{VIX} + \text{auction imbalance}.$$

Because CME's sequencing was deliberately redesigned to make futures informative before cash resumes, this test has a strong microstructure rationale even though event count is limited.

### Guard against the main backtest traps

Survivorship bias: use historical index membership and LULD tiers rather than today's constituents.

Look-ahead bias: news classification must use actual public-release timestamps, not end-of-day databases.

Auction-fill bias: do not assume every strategy receives the official reopening price.

Bid/ask bias: a one-minute reversal can look large at midpoint while being unprofitable across crisis spreads.

Event clustering: standard errors must account for stocks halting together on the same market shock.

Repeated-event dependence: ten pauses in one stock on one day are not ten independent observations.

Rule changes: partition samples around major LULD amendments and implementation phases rather than pooling all regimes.

Delisting bias: extreme losers and failed firms must remain in the data.

News omission: a “no news” event determined from one headline vendor may simply reflect incomplete news coverage.

Latency: use only information that would actually have been observable before the simulated trade timestamp.

Statistically, cluster errors by both date and security where feasible, use block bootstrap methods for event clustering, and reserve crisis regimes as true out-of-sample tests.

### Evaluation metrics

Do not rank strategies solely on average return.

Measure:

$$E[R], \quad Median(R), \quad P(R>0),$$

$$\text{Sharpe},\quad \text{Sortino},\quad \text{Expected Shortfall}_{95/99},$$

$$MAE=\max\text{ adverse excursion},$$

$$MFE=\max\text{ favorable excursion},$$

$$\text{Profit Factor} =\frac{\sum Winners}{|\sum Losers|},$$

plus capacity:

$$\text{Trade size}/\text{available depth},$$

and execution-adjusted alpha.

For circuit-breaker strategies, MAE and expected shortfall are more important than headline win rate. A strategy can win on 80% of transient LULD reversals yet be economically disastrous if the remaining 20% contain news-driven 30–60% gaps.

A useful decomposition is:

$$E[\text{P\&L}] = p_R\bar R - (1-p_R)\bar L - C.$$

where $(p_R)$ is reversal probability, $(\bar R)$ the average obtainable reversal gain, $(\bar L)$ the average loss when the assumed reversal fails, and $(C)$ total execution cost.

The early SEC Tier 1 reversal percentages look impressive, but profitability exists only if:

$$p_R\bar R>(1-p_R)\bar L+C.$$

That inequality should be the central empirical question—not the raw reversal percentage.

## Conclusion and practical recommendations

The 39-year evolution from Black Monday to the current U.S. and Canadian systems shows a consistent pattern: each redesign attempts to solve a specific failure revealed by the previous regime rather than merely making breakers stronger.

1987 demonstrated that interconnected markets can suffer a self-reinforcing liquidity and execution crisis even when many investors may perceive prices as attractive. That produced coordinated market-wide halts. 1997 demonstrated that fixed point thresholds become obsolete as an index rises and that a nearby known closure can alter order timing and liquidity. That pushed the U.S. toward percentage-based thresholds and more careful time-of-day rules. 2010 demonstrated that a broad index can remain inside its market-wide threshold while individual securities and ETFs experience catastrophic transient dislocations. That generated LULD's continuous price bands and security-specific pauses. March 2020 demonstrated that the modern 7%/13%/20% architecture could halt thousands of securities in a coordinated fashion, conduct reopening auctions, and reduce subsequent quote instability—while also proving that a circuit breaker does not define the equilibrium price. Every Level 1 event subsequently traded below −7%. The post-2020 alignment of CME and cash markets further reveals what regulators believe a halt is for: not to suppress information, but to create a better mechanism for incorporating it. Futures now provide updated broad-market price discovery before the cash reopening. For trading, the resulting hierarchy is clear.

Do not buy merely because the S&P 500 reaches −7%. There is no historical basis for treating that threshold as technical support; March 2020 provides direct contrary evidence. Do not automatically short the reopening either. March 18, 2020 fell substantially below the trigger but then recovered enough to close approximately −5.2%, demonstrating how dangerous mechanically chasing continuation can be. For market-wide events, trade confirmation and cross-market information. The most valuable signals are likely to be futures behavior before the cash reopening, credit spreads, volatility markets, breadth, rates/FX, and reopening-auction imbalance—not the breaker threshold by itself. CME's post-2020 rules explicitly enhance that price-discovery channel. For systematic alpha research, prioritize liquid single-stock LULD events. Their much larger sample offers meaningful statistical power, and SEC research documents substantial rapid-reversal behavior in historical Tier 1 pauses. But separate fundamental news from temporary liquidity gaps and impose realistic auction, spread, impact, and fill assumptions. Use Rule 201 as an explanatory variable, not a bullish signal. It changes the way ordinary shorts can interact with the bid after a 10% decline, but it does not eliminate fundamental selling. Model discontinuous risk explicitly. During a halt, you cannot assume an executable stop, stable correlation, continuous delta hedge, or normal spread. Position sizes should therefore be based on plausible reopening gaps and next-band scenarios rather than ordinary intraday volatility alone. The Flash Crash is the canonical evidence that executable liquidity can disappear much faster than conventional volatility estimates imply. The deepest insight is that the apparent contradiction at the heart of circuit breakers is not actually a contradiction:

$$\boxed{ \text{A successful circuit breaker can be followed by a much lower price.} }$$

Its success criterion is not “did the market bounce?” It is closer to:

$$\boxed{ \text{Did trading resume with better liquidity, coordination, and price discovery?} }$$

That distinction should also govern trading research. The most defensible edge is unlikely to come from betting on the arbitrary regulatory number itself. It is more likely to come from detecting when the market price has temporarily moved farther than fundamentals and related markets justify because the liquidity mechanism failed—and then trading only after the reopening process supplies evidence that liquidity is returning.
