# CoreWeave (CRWV) Options and Credit: Deep-Research Relative-Value Report

![](2026-11-03-coreweave-crwv-options-and-credit-cover.png)

## Executive summary

CoreWeave is currently being priced as a highly convex equity layered on top of a stressed credit structure. The stock closed near **$50.15 on November 2, 2026**, while unsecured bond prices were in the low-to-high 80s and CoreWeave five-year CDS had recently traded above **1,100 bp**, with Reuters/LSEG citing an approximately **63% five-year market-implied default probability** under their assumptions.

The options market is not ignoring this distress. CRWV's 30-day at-the-money implied volatility was **106.8%** on October 30, and 25-delta puts carried roughly **9.2 volatility points** more implied volatility than comparable calls. The skew became dramatically more defensive during the October credit selloff: the 30-day put-minus-call 25-delta risk reversal moved from **-2.7 vol points on October 13** to **+10.8 on October 16**, before narrowing and then widening again to **+9.2 on October 30**.

Long-dated downside protection remains expensive, but the low-strike puts do **not** appear to embed as much near-term equity-wipeout probability as one would infer by naively extrapolating the headline five-year CDS default number. On the October 30 long-dated chain, the January 2028 $10 put ask implied an upper bound of roughly **13.7%** on risk-neutral probability of complete equity wipeout by expiry; the January 2029 $10 put implied an upper bound around **21.9%**. Those are upper bounds because the puts also pay in severe non-default equity declines. The estimates use a 4% illustrative discount rate and publicly visible option-chain quotes.

By contrast, taking an 1,100-bp CDS spread literally as a flat hazard rate gives much larger credit-event probabilities, depending on assumed recovery. Under the approximation $\lambda \approx s/(1-R)$, a 10% recovery gives roughly **21.7% two-year** and **30.7% three-year** default probabilities; at 40% recovery those rise to **30.7%** and **42.3%**. The resulting five-year probabilities range from about **45.7% to 60.0%**, broadly consistent with the order of magnitude of Reuters/LSEG's roughly 63% estimate once differences in curve shape, discounting and contract conventions are allowed for.

The central relative-value conclusion is therefore nuanced: **deep downside puts may be cheap relative to a flat extrapolation of CDS, but that is not enough to establish an arbitrage.** The comparison is extremely sensitive to recovery assumptions, CDS term structure, deliverable obligations, timing of default, equity value after restructuring, and the fact that listed options expire at fixed dates while CDS settles on a credit event. S&P's own recovery analysis is especially important here because it assigns CoreWeave senior unsecured notes a recovery rating of 5, with **10%-30% expected recovery and a rounded 10% estimate**. A lower recovery assumption materially reduces the default probability required to rationalize a given CDS spread.

One data limitation is material: the broker connection exposed in this conversation did not provide me with a directly queryable institutional CDS screen or full IBKR API chain in this research run. I therefore use public end-of-day option-chain snapshots as a proxy for IBKR-style market data, identify where true executable IBKR quotes would be preferable, and treat the **1y/2y/3y CDS curve as unavailable** rather than inventing it. Reuters/LSEG reliably provides the five-year level but not a complete executable maturity curve in the accessible sources.

## Options surface, skew and calendar structure

CRWV had **19 listed expirations** from November 6, 2026 through January 19, 2029 in the November 2 public chain. The expiration set was November 6, November 13, November 20, November 27, December 4, December 11 and December 18 of 2026; January 15, February 19, March 19, April 16, June 17, September 17, November 19 and December 17 of 2027; January 21, June 16 and December 15 of 2028; and January 19, 2029.

The volatility term structure was sharply inverted near the front. On November 2, Market Chameleon reported ATM IVs of **120.6% for Nov. 6**, **142.8% for Nov. 13**, **130.1% for Nov. 20**, **121.8% for Nov. 27**, **115.5% for Dec. 4**, **111.6% for Dec. 11**, **108.3% for Dec. 18**, **102.8% for Jan. 2027**, and **90.2% for Jan. 2028**. The inversion is consistent with a market pricing unusually large near-term event risk while still assigning extremely high long-run uncertainty.

### Selected long-dated downside quotes

The cleanest synchronized long-dated put snapshot available publicly is the October 30 chain around a CRWV spot of $54.87. The table below uses quoted bid and ask directly; midpoint is arithmetic average.

| Expiry | Strike | Bid | Ask | Mid | Approx. role |
|---|---:|---:|---:|---:|---|
| Jan. 21, 2028 put | $5 | $0.40 | $0.48 | $0.44 | Near-total-wipeout tail |
| Jan. 21, 2028 put | $10 | $0.84 | $1.30 | $1.07 | Extreme distress |
| Jan. 21, 2028 put | $20 | $2.53 | $3.35 | $2.94 | Severe impairment |
| Jan. 21, 2028 put | $30 | $5.90 | $6.40 | $6.15 | Deep downside |
| Jan. 21, 2028 put | $40 | $9.95 | $11.00 | $10.48 | Moderate/severe downside |
| Jan. 19, 2029 put | $5 | $0.79 | $0.95 | $0.87 | Near-total-wipeout tail |
| Jan. 19, 2029 put | $10 | $1.74 | $2.00 | $1.87 | Extreme distress |
| Jan. 19, 2029 put | $20 | $4.45 | $5.05 | $4.75 | Severe impairment |
| Jan. 19, 2029 put | $30 | $8.65 | $9.55 | $9.10 | Deep downside |
| Jan. 19, 2029 put | $40 | $13.50 | $14.25 | $13.88 | Moderate/severe downside |
| Jan. 19, 2029 put | $50 | $18.55 | $20.00 | $19.28 | Near spot |

The 2029 chain was liquid enough at several relevant strikes to be informative, but spreads were still wide: for example, the $15 put was quoted **$2.66/$3.60**, and the $50 put **$18.55/$20.00**. That spread width materially affects inferred tail probabilities.

### Implied-volatility skew

Options Skew Analytics estimated the October 30 constant-30-day ATM IV at **106.83%**, with a **+9.17 vol-point 25-delta risk reversal** defined as put IV minus call IV. By listed expiration, January 15, 2027 showed 25-delta put IV of **99.62%** versus call IV of **91.63%**, a +7.99 point skew; June 17, 2027 was **91.54% versus 83.48%**, a +8.06 point skew; September 17, 2027 was **89.48% versus 81.65%**, a +7.83 point skew.

```mermaid
xychart-beta
    title "CRWV 25-delta put-minus-call IV skew"
    x-axis ["Jan-27","Feb-27","Mar-27","Apr-27","Jun-27","Sep-27"]
    y-axis "Vol points" 0 --> 10
    line [7.99,5.81,8.33,9.09,8.06,7.83]
```

The shape is economically important: CRWV is not merely a high-volatility stock; investors systematically pay more implied volatility for downside than upside at equivalent delta. That is consistent with credit stress feeding into equity-tail hedging demand.

### Calendar spreads

The front-end inversion means selling short-dated volatility against longer maturities is tempting but dangerous. On October 30, 30-day ATM IV was **106.8%**, January 2027 ATM IV was roughly **94.4%**, and September 2027 roughly **82.9%**. The high front-end premium reflects dated catalysts and rapidly changing credit sentiment rather than merely statistical mean reversion.

A long Jan-2028/short Jan-2027 put calendar at the same strike therefore buys longer default runway but sells much higher annualized front-volatility. The trade benefits if the immediate event premium collapses without the underlying moving deeply through the short strike; it loses badly if CRWV gaps lower before the short option expires. Because CRWV's capital structure can produce discontinuous equity moves, the calendar is more exposed to gap risk than a normal earnings-volatility calendar.

## Credit curve, bonds and capital structure

Reuters reported that CoreWeave five-year CDS exceeded **1,100 bp on October 15** and that LSEG/S&P Global Market Intelligence data implied roughly a **63% five-year probability of default**, up from around 30% a year earlier. Reuters also reported CDS around **1,200 bp** and yields on some bonds around **15%-16%** during the same stress episode.

A complete executable **1y/2y/3y/5y CDS bid/ask curve was not available in the accessible sources**. The Reuters/LSEG reporting supports the five-year level; it does not provide reliable executable shorter-tenor quotes, so any 1y-3y figures below are **model-implied from a flat hazard approximation**, not observed CDS quotes.

### Modeled CDS default probabilities

Using

$$
\lambda \approx \frac{s}{1-R},
\qquad
Q(T)=1-e^{-\lambda T},
$$

with $s=11\%=1{,}100$ bp gives:

| Recovery assumption | 1-year | 2-year | 3-year | 5-year |
|---|---:|---:|---:|---:|
| 10% | 11.5% | 21.7% | 30.7% | 45.7% |
| 20% | 12.9% | 24.0% | 33.8% | 49.7% |
| 40% | 16.8% | 30.7% | 42.3% | 60.0% |

These are simplified risk-neutral default probabilities, not physical bankruptcy forecasts. They omit accrual-on-default, discount factors, standard CDS coupon/upfront mechanics and any non-flat term structure. Reuters' roughly 63% figure therefore should not be expected to equal the simple table exactly.

S&P's recovery analysis provides an unusually important anchor. It assigns senior unsecured notes a recovery rating of **5**, with **10%-30% expected recovery and a rounded 10% estimate**, and states that SPV debt is assumed sufficiently collateralized by high-quality customer contracts to amortize fully in its default scenario. S&P estimated approximately **$1.22 billion of net enterprise value available to senior noteholders** in its recovery waterfall.

That distinction explains why parent unsecured paper can look deeply distressed while certain project-level financings are much stronger. A secured CoreWeave Financing DDTL V instrument was recently indicated around **$99.82 with an 8.73% yield**, whereas parent senior unsecured bonds traded far below par.

### Bond pricing

CoreWeave's 9.25% senior unsecured 2030 notes were indicated around **85-88 cents on the dollar** near the end of October, while the 9% 2031s were around **84.8** with a roughly **13.8% yield to worst**. The 9.75% 2031 bond was reported at **80.45 on November 2**; a conventional yield calculation at that price is in the mid-teens, consistent with Reuters' earlier distressed-yield reporting.

| Security | Seniority | Recent indication | Yield / interpretation |
|---|---|---:|---|
| 9.25% 2030 | Senior unsecured | ~85-88 | ~13%-15% area |
| 9.00% 2031 | Senior unsecured | 84.79 | 13.80% YTW |
| 9.75% 2031 | Senior unsecured | 80.45 | Mid-teens approximate YTM |
| 9.625% 2032 | Senior unsecured | ~80 area | Distressed |
| DDTL V / secured financing | Senior secured | 99.82 | 8.73% YTM |

CoreWeave's outstanding public debt also includes 9.625% and 8.5% senior notes due 2032, plus multiple convertible issues, including 1.75% convertibles due 2031/2032 and 2.875% convertibles due 2033.

## Balance sheet and fundamental credit backdrop

CoreWeave reported **$35.6 billion of total indebtedness at June 30, 2026**, **$5.524 billion of cash**, and **$10.014 billion of undrawn secured facility availability**. Its balance sheet also showed roughly **$16.3 billion of operating lease liabilities**, split between current and non-current portions.

For the first six months of 2026, CoreWeave generated **$3.663 billion of operating cash flow** but used **$14.874 billion in investing activities**, largely reflecting infrastructure investment, while financing activities provided **$13.985 billion**. The company explicitly stated that continued investment may require significant debt and/or equity financing and that additional equity issuance would dilute shareholders.

CoreWeave reported **$104.2 billion of revenue backlog at June 30**, excluding more than **$25 billion of net new customer commitments added early in Q3**. The backlog is not equivalent to cash available for debt service: recognition depends on delivery and service availability requirements.

The economic tension is therefore straightforward: secured lenders can be protected by contracted cash flows and specific collateral, while parent unsecured creditors remain exposed to refinancing, structural subordination and residual asset value. Equity, meanwhile, is a residual option on the business succeeding at enormous scale. That asymmetric payoff structure is exactly why a high market capitalization can coexist with distressed unsecured bonds.

## Option-implied risk-neutral distribution and equity-wipeout probability

A European put price satisfies

$$
P(K,T)=e^{-rT}E_Q[(K-S_T)^+].
$$

Its strike derivative gives the risk-neutral CDF:

$$
\frac{\partial P}{\partial K}
=
e^{-rT}Q(S_T<K).
$$

A vertical put spread therefore approximates a digital probability:

$$
Q(K_1<S_T<K_2)
\text{ and }
Q(S_T<K)
\approx
e^{rT}\frac{P(K+\Delta K)-P(K)}{\Delta K}.
$$

Using October 30 January 2029 midpoint put quotes and a 4% illustrative rate produces the following raw CDF estimates. Because bid/ask spreads are wide, midpoint convexity is imperfect and the raw probabilities are not perfectly monotone; a professional extraction would first fit an arbitrage-free volatility surface.

| Approx. stock threshold | Raw risk-neutral CDF |
|---:|---:|
| $7.50 | 21.9% |
| $12.50 | 27.5% |
| $17.50 | 35.4% |
| $22.50 | 43.7% |
| $27.50 | 51.4% |
| $32.50 | 50.3% |
| $37.50 | 54.1% |
| $42.50 | 61.7% |
| $47.50 | 56.3% |
| $52.50 | 68.8% |

The non-monotonic readings around $30-$50 are a quote-noise signal, not an economically valid probability distribution. An isotonic smoothing of these digital estimates gives roughly 51% below the high-$20s/low-$30s, 54% below the high-$30s, 59% below the mid-$40s and 69% below the low-$50s.

```mermaid
xychart-beta
    title "Jan-2029 option-implied CDF, smoothed approximation"
    x-axis [7.5,12.5,17.5,22.5,27.5,32.5,37.5,42.5,47.5,52.5]
    y-axis "Risk-neutral cumulative probability" 0 --> 0.8
    line [0.219,0.275,0.354,0.437,0.509,0.509,0.541,0.590,0.590,0.688]
```

The corresponding density is extremely broad. The highest local density in this coarse extraction occurs around the $50 area, but that should not be overinterpreted because the estimate is derived from five-dollar strike intervals and noisy mids rather than a fitted arbitrage-free surface.

### Put-implied equity-wipeout upper bounds

If complete equity wipeout means $S_T=0$, then every $K$ put pays $K$ in that state. Therefore:

$$
P(K,T)\ge e^{-rT}K Q(S_T=0),
$$

so

$$
Q(S_T=0)\le \frac{P(K,T)e^{rT}}{K}.
$$

Using the **ask** is conservative for a buyer and gives the following upper bounds.

| Expiry | Strike | Ask | Upper bound on wipeout probability |
|---|---:|---:|---:|
| Jan. 2028 | $5 | $0.48 | 10.1% |
| Jan. 2028 | $10 | $1.30 | 13.7% |
| Jan. 2028 | $20 | $3.35 | 17.6% |
| Jan. 2028 | $30 | $6.40 | 22.4% |
| Jan. 2029 | $5 | $0.95 | 20.8% |
| Jan. 2029 | $10 | $2.00 | 21.9% |
| Jan. 2029 | $20 | $5.05 | 27.6% |
| Jan. 2029 | $30 | $9.55 | 34.8% |
| Jan. 2029 | $40 | $14.25 | 38.9% |

The **lowest-strike puts are the most useful** for a wipeout bound because less of their price is attributable to ordinary non-default declines. The January 2029 $5-$10 region therefore suggests that the option market's priced probability of literal zero-equity value by expiry cannot be much above roughly the low-20% range under these assumptions.

That does **not** mean options assign only a 20% probability to distress. Equity can trade at $5, $10 or $20 without a formal credit event, and a CDS credit event can occur while restructured equity retains some residual value.

### CDS versus option tail risk

```mermaid
xychart-beta
    title "Modeled credit-event probability vs put-implied wipeout ceiling"
    x-axis ["~1y","~2y","~3y","~5y"]
    y-axis "Probability" 0 --> 0.65
    bar [0.115,0.217,0.307,0.457]
    line [0.10,0.219,0.22,0.22]
```

The bars illustrate the **10% recovery flat-hazard CDS model**; the line is only a schematic representation of the long-dated low-strike put wipeout ceiling and should not be read as maturity-matched observations. The key point is that the two markets are measuring different events.

## Historical option flow and skew regime shift

CRWV's options flow became sharply more defensive as credit concerns intensified. On October 9 the 30-day 25-delta put-minus-call risk reversal was **-1.87 vol points**; by October 13 it was **-2.70**. It moved to **+6.24 on October 14**, **+10.77 on October 16**, then fell back before widening again to **+9.17 on October 30**. Over the same period, 30-day ATM IV rose from roughly **70% on October 9** to **106.8% on October 30**.

```mermaid
xychart-beta
    title "CRWV 30-day 25Δ risk-reversal history"
    x-axis ["Oct9","Oct13","Oct14","Oct16","Oct19","Oct22","Oct26","Oct29","Oct30"]
    y-axis "Put IV minus call IV, vol points" -4 --> 12
    line [-1.87,-2.70,6.24,10.77,7.62,6.11,4.75,1.58,9.17]
```

On October 16, CRWV's close-to-close historical volatility was reported around **115%**, Parkinson historical volatility around **83%**, while mean implied volatility was roughly **100%**. Put/call volume that day was 1.66, although open-interest put/call was closer to one at 0.96.

The significant lesson is not simply that put volume increased. The larger signal is that **the price of equivalent-delta downside volatility repriced relative to upside volatility at the same time that credit spreads widened**. That is a cleaner link between equity derivatives and the credit market than raw option volume alone.

## Relative-value trades and scenario analysis

The most compelling setups are not outright directional bets but trades that isolate discrepancies between **equity tail pricing, recovery assumptions and credit-event pricing**.

| Candidate trade | Illustrative setup | Bull / benign scenario | Severe-stress scenario | Main basis risk |
|---|---|---|---|---|
| Long deep put spread | Buy Jan-2029 $30 put, sell $20 put | Loses premium if CRWV > $30 | Max payoff $10 if CRWV ≤ $20 | Collapse may occur after expiry |
| Long low-strike put | Buy Jan-2029 $10 put | Loses ~$2 ask if equity survives well above $10 | Pays up to $10 if equity goes to zero | Expensive theta; nonzero equity after restructuring |
| Buy put + sell CDS | Buy equity-wipeout protection, sell credit protection | Earn CDS carry if no credit event; put may decay | Put offsets some CDS loss if default crushes stock | Credit event and stock-zero are not identical |
| Long unsecured bond + short equity | Buy 2030/31 bond, short delta-adjusted CRWV | Bond pulls toward par and short hedge costs | Bond loses toward recovery; short equity gains | Recovery can be far worse than equity hedge offsets |
| Put calendar | Long Jan-2028 put, short Jan-2027 same strike | Benefits if near-term IV collapses | Can lose badly on near-term gap-down | Front gamma and assignment |
| Long secured / short unsecured credit | Long high-quality project debt, hedge/short parent unsecured | Captures structural subordination spread | Depends on project collateral and covenants | Instrument access and liquidity |

### Jan-2029 $30/$20 put spread

At October 30 midpoint quotes, the $30 put was about **$9.10** and the $20 put about **$4.75**, implying a midpoint debit around **$4.35**. Crossing the market—buying the $30 ask at $9.55 and selling the $20 bid at $4.45—would cost roughly **$5.10**, which dramatically worsens the trade.

Using the midpoint debit:

$$
\text{Max profit}=10-4.35=\$5.65
$$

$$
\text{Break-even}=30-4.35=\$25.65.
$$

Per standard 100-share contract, the maximum loss is about **$435**, maximum profit about **$565**.

| CRWV at Jan-2029 expiry | Spread intrinsic value | P/L at $4.35 debit |
|---:|---:|---:|
| $0 | $10 | +$565 |
| $10 | $10 | +$565 |
| $20 | $10 | +$565 |
| $25 | $5 | +$65 |
| $25.65 | $4.35 | $0 |
| $30+ | $0 | -$435 |

The attraction is that this structure avoids paying for the entire very rich volatility surface. The drawback is that selling the $20 put gives away the most catastrophic equity-wipeout convexity—the very state most comparable to CDS.

### Buy put plus sell CDS protection

Suppose one January 2029 $10 put is purchased for $2.00 per share, or **$200 per contract**, and assume a total equity wipeout generates $1,000 gross put payoff. To offset a sold CDS loss $(1-R)N$, approximate matched CDS notionals would be:

$$
N = \frac{1{,}000}{1-R}.
$$

| Recovery | CDS notional matched to $1,000 put payoff |
|---|---:|
| 10% | $1,111 |
| 20% | $1,250 |
| 40% | $1,667 |

This is economically instructive but operationally unrealistic at retail size. CDS trades in institutional notionals, uses standardized coupons plus upfront payments in distressed names, and requires collateral/counterparty infrastructure. Reuters' quoted spread cannot simply be treated as an annual cash coupon one collects without adjustment.

The trade works conceptually if CDS protection is **too expensive relative to equity-tail insurance**: sell credit protection, buy deep puts. It fails if CoreWeave triggers a credit event but retains meaningful equity value, or if CDS settles before the equity reaches the put's strike.

### Long bond plus short equity hedge

A $10,000 face position in a 9.75% 2031 bond purchased around **80.45** costs roughly **$8,045**. If it eventually returns to par, there is about **$1,955** of capital appreciation before coupons. If default recovery is only 10%, the capital loss from an 80.45 purchase price to 10 is approximately **$7,045 per $10,000 face**.

Shorting CRWV equity against the bond can hedge some deterioration in enterprise value, but the hedge ratio is unstable. Equity delta to enterprise value rises and falls dramatically as the stock approaches distress; the bond's recovery exposure also depends on secured claims ahead of it. A static short is therefore not a clean capital-structure arbitrage.

## Risks, execution and monitoring triggers

The largest analytical risk is **event mismatch**. CDS pays on contractually defined credit events; puts pay according to stock price at or before expiry. A restructuring can trigger CDS while leaving the common stock with nonzero value, and a stock can collapse without a CDS event.

The second is **recovery uncertainty**. CoreWeave's capital structure includes secured project financings, OEM financing, parent unsecured notes, converts and substantial lease obligations. S&P explicitly models SPV debt separately and assigns only 10%-30% recovery to the senior unsecured notes, illustrating why generic 40% CDS recovery assumptions can be misleading.

The third is **liquidity and quote quality**. Long-dated CRWV puts can have one-dollar or wider markets, which makes risk-neutral density extraction highly sensitive to whether one uses bid, mid or ask. The January 2029 $15 put, for example, was $2.66/$3.60 in the October 30 snapshot.

Listed CRWV options are American-style, so early exercise and assignment are possible. This matters especially in put calendars, verticals and positions that become deeply in the money. American exercise also means a simple European Black-Scholes inversion is only an approximation for IV and delta.

The bond market has its own liquidity issue: displayed or reported prices may represent isolated trades rather than a deep executable market. End-of-October sources showed the 9.25% 2030 bond around both 85 and 88 depending on data source and date, illustrating the need to work from dealer runs or TRACE-level executions before putting on a relative-value trade.

The most useful monitoring triggers are: **five-year CDS falling below roughly 800 bp or rising above 1,300 bp; a material change in S&P recovery assumptions; 25-delta put skew moving above +12 or back toward zero; January 2029 $5-$10 put prices materially changing relative to CDS; unsecured bond prices breaking below 75 or recovering above 90; secured project debt beginning to sell off; operating cash flow failing to keep pace with infrastructure investment; major new equity issuance; and deterioration in backlog conversion or customer credit quality.** Those indicators directly test whether the current discrepancy reflects temporary hedging demand or a genuine deterioration in enterprise solvency.

The strongest present conclusion is therefore **not** that either the options market or the credit market is obviously wrong. The credit market is pricing a high probability of a restructuring or default together with low unsecured recovery; the options market is pricing extraordinarily high volatility and a pronounced downside skew while still preserving substantial value for upside outcomes. The potentially exploitable gap lies specifically in **low-strike equity-tail protection versus maturity-matched CDS**, and that gap can only be called a true relative-value opportunity once the actual 1y/2y/3y CDS bid/ask curve, deliverable obligations and executable option quotes are observed simultaneously.