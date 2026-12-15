---
source: substack
channel: hevangel
channel_name: hevangel
external_id: '205638985'
url: https://hevangel.substack.com/p/retail-ways-to-replicate-selling
title: Retail Ways to Replicate “Selling a 30-Year Treasury”
published_at: '2026-07-06T17:50:48.382000+00:00'
language: en
duration_sec: null
scraped_at: '2026-07-09T02:08:30.959523Z'
extra:
  audience: everyone
  slug: retail-ways-to-replicate-selling
  subdomain: hevangel
  wordcount: 1282
  rendered_fallback_used: false
  year: 2026
---

# Retail Ways to Replicate “Selling a 30-Year Treasury”

- Publication: hevangel (hevangel)
- URL: https://hevangel.substack.com/p/retail-ways-to-replicate-selling
- Published: 2026-07-06
- Audience: everyone

ChatGPT Pro Deep Research

![](2026-07-06-retail-ways-to-replicate-selling-a-30-year-treasury-cover.png)

## Core answer

The closest retail equivalent to “borrowing long-term at a fixed rate” is **not buying a bond**. It is being **short long-duration fixed-rate debt**.

A company or government that issues a 30-year fixed-rate bond is economically short that bond. If inflation rises and long-term yields rise, the value of that fixed-rate liability falls. A retail investor wants a position that behaves similarly: it should benefit when long nominal rates rise.

There is no perfect one-ticket retail product that lets you borrow for 30 years at near-investment-grade fixed rates. Retail investors must choose among three imperfect substitutes:

1. **Short long-term Treasury duration** — cheapest and cleanest using futures.
2. **Borrow actual cash at a fixed rate** — possible with box spreads, but not for 30 years.
3. **Use a simple brokerage product** — inverse Treasury ETFs, easier but expensive to hold.

As of July 2, 2026, the U.S. Treasury 30-year constant maturity rate was **4.98%**, which is the benchmark rate this whole idea is trying to synthetically short. ([U.S. Department of the Treasury](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?field_tdr_date_value=2026&type=daily_treasury_yield_curve))

## Best answer by objective

For **cheapest long-term short-rate exposure**, use **short Treasury futures**, ideally Micro Ultra U.S. Treasury Bond futures if you want smaller sizing. CME says the Micro Ultra contract is **1/10 the size** of the regular Ultra Bond futures, with **$10,000 face value at maturity**, making it more accessible for smaller accounts. ([CME Group](https://www.cmegroup.com/markets/interest-rates/us-treasury/micro-ultra-us-treasury-bond.html))

For **closest economic match to fixed-rate borrowing**, use **short Eris SOFR Swap Futures**, if your broker gives you access. CME describes Eris SOFR Swap Futures as futures that replicate the cash flows of fixed-versus-floating SOFR swaps, with tenors from **1 year to 30 years**. ([CME Group](https://www.cmegroup.com/content/dam/cmegroup/education/files/eris-sofr-primer.pdf)) The short side is economically similar to paying a fixed rate and receiving floating, which is what a fixed-rate borrower wants.

For **actual cash borrowing**, use a **short SPX box spread**, but understand the tenor problem. Cboe describes box spreads as a way to borrow and lend through the options market at rates comparable to Treasury bills, and notes that retail investors can use them once they understand the mechanics. ([Cboe Global Markets](https://www.cboe.com/insights/posts/why-consider-box-spreads-as-an-alternative-borrowing-lending-strategy/)) The problem is that listed options do not give you a clean 30-year maturity. This is a rolling financing strategy, not a permanent 30-year loan.

For **simple brokerage access without futures**, use **TBF**, the ProShares Short 20+ Year Treasury ETF. It targets **-1x daily** performance of the ICE U.S. Treasury 20+ Year Bond Index. But ProShares explicitly says the fund does **not** seek -1x performance for periods longer than one day, and its returns may differ significantly over longer holding periods. Its annual expense ratio after waiver is **0.95%** through September 30, 2026, and transaction/financing costs are not included in that figure.

## My ranking

The best practical ranking is:

**Best overall:** short Micro Ultra U.S. Treasury Bond futures, with collateral kept in T-bills, money-market funds, or cash.

**Best match to fixed-rate borrowing economics:** short Eris SOFR Swap Futures.

**Best actual cash-borrowing substitute:** short SPX box spread, rolled over time.

**Best simple no-futures fallback:** TBF.

**Avoid as long-term holdings:** 2x or 3x inverse Treasury ETFs, inverse ETNs, and structured notes. They add path dependency, embedded financing costs, issuer risk, and daily reset drag.

## Cheapest construction

The cheapest construction is usually:

**Hold cash or T-bills as collateral. Sell long-duration Treasury futures against it.**

That gives you the economics of being short long-term fixed-rate debt without paying the high embedded costs of inverse ETFs.

A simple implementation:

1. Open a futures-enabled account, likely through a broker such as Interactive Brokers Canada if available to your account type.
2. Keep collateral in cash, T-bills, or a Treasury-bill ETF.
3. Sell Micro Ultra U.S. Treasury Bond futures.
4. Size the position by **DV01**, not by notional dollars.
5. Roll the futures before expiry.
6. Rebalance only when the exposure drifts materially.

DV01 means “dollar value of one basis point.” If your short futures position has a DV01 of $100, then a 1 bp rise in long rates should make roughly $100 before convexity, basis, and roll effects. A 50 bp rise would make roughly $5,000.

This is better than saying, “I want to short $100,000 of bonds,” because duration matters more than notional.

## Carrying cost

The futures version has no ETF management fee. The cost is mainly:

* bid/ask spread
* commissions
* exchange fees
* roll cost
* basis risk
* margin liquidity cost
* opportunity cost of posted collateral

If your collateral earns close to short-term rates, the net carry can be much better than holding an inverse ETF.

The TBF version is simpler but more expensive. If long bonds are yielding around 5%, then shorting their total return through an inverse ETF can have meaningful negative carry when yields do not rise. Add the 0.95% fund expense ratio and derivative financing costs, and a rough flat-rate drag can be several percentage points per year.

The short box spread version has a very clear carrying cost: the implied interest rate in the box. For example, if you receive $100,000 today and owe $108,500 in two years, your fixed borrowing cost is the rate that converts $100,000 into $108,500 over two years. That is real financing, but it is not a 30-year lock.

## How to build the box spread version yourself

Use **European, cash-settled index options**, usually SPX, not American-style ETF options. This avoids early assignment risk.

A short box spread uses two strikes, K1 and K2.

To borrow cash, you do this:

* Sell the lower-strike call.
* Buy the higher-strike call.
* Buy the lower-strike put.
* Sell the higher-strike put.

At expiry, the box has a fixed payoff equal to the strike width times the index multiplier. You receive cash today and owe a known amount at expiry. The difference is your implied interest cost.

Example:

Suppose you build a 1,000-point SPX box. Since SPX options use a 100 multiplier, the maturity value is:

1,000 × 100 = $100,000

If you sell that box today for $94,500 and it matures at $100,000 in two years, you effectively borrowed $94,500 and owe $100,000 in two years. Your borrowing cost is the implied annualized rate between those two amounts.

The box spread solves the **cash borrowing** problem. It does not solve the **30-year fixed-rate exposure** problem. To get both effects, you would combine:

* short SPX box spread for financing
* short Treasury futures or short Eris SOFR Swap Futures for long-rate exposure

## Canadian investor issues

Because you live in Canada, the U.S. tax comments in the original research are less relevant. For Canadian tax purposes, gains and losses on futures, options, and box spreads may be treated as capital or income depending on intent, frequency, and CRA interpretation. This is especially important if you roll positions regularly.

Also, if the trade is in USD, you have **FX exposure** unless your assets and liabilities are both USD. A Canadian investor who borrows synthetically in USD and invests in CAD assets has a second embedded trade: short USD funding versus CAD purchasing power.

## Practical recommendation

For your purpose, I would not start with TBF or a leveraged inverse ETF. They are easy, but the long-term holding cost and daily reset mechanics make them poor substitutes for issuing a 30-year bond.

The cleanest practical stack is:

**Cash or T-bills + short Micro Ultra Treasury futures**

For a more theoretically accurate “fixed borrower” exposure:

**Cash or T-bills + short Eris SOFR Swap Futures**

For actual borrowing:

**Short SPX box spread + separate short Treasury futures overlay**

That last structure is the closest retail equivalent to what a corporation does: raise cash at a known rate, then carry a liability-like position that benefits if long-term nominal rates rise.

The one-line conclusion: **retail investors cannot truly issue a 30-year bond, but the cheapest synthetic substitute is usually a futures overlay, not an inverse ETF.**
