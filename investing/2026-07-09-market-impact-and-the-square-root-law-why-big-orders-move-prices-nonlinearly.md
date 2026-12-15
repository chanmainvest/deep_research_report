---
source: substack
channel: hevangel
channel_name: hevangel
external_id: '205639367'
url: https://hevangel.substack.com/p/market-impact-and-the-square-root
title: 'Market Impact and the Square-Root Law: Why Big Orders Move Prices Nonlinearly'
published_at: '2026-07-09T18:00:19.450000+00:00'
language: en
duration_sec: null
scraped_at: '2026-08-02T17:20:03.854625Z'
extra:
  audience: everyone
  slug: market-impact-and-the-square-root
  subdomain: hevangel
  wordcount: 2190
  rendered_fallback_used: false
  year: 2026
has_transcript: true
---

# Market Impact and the Square-Root Law: Why Big Orders Move Prices Nonlinearly

- Publication: hevangel (hevangel)
- URL: https://hevangel.substack.com/p/market-impact-and-the-square-root
- Published: 2026-07-09
- Audience: everyone

ChatGPT Deep Research

![](2026-07-09-market-impact-and-the-square-root-law-cover.png)

## Executive summary

The core observation is simple: when you buy or sell a large amount of stock, the price usually moves against you. But the move is usually **not linear**. If you double the size of the order, the expected impact usually rises by **less than double**. Empirical market-microstructure research often approximates this with the **square-root law**:

$$I(Q) \approx Y \cdot \sigma_D \cdot \sqrt{\frac{Q}{V_D}}$$

where:

$I(Q)$ is the expected price impact, usually measured as a percentage or basis points.

$(Q)$ is your order size.

$(V_D)$ is the stock’s average daily trading volume.

$(\sigma_D)$ is the stock’s daily volatility.

$(Y)$ is a calibration constant, often somewhere around order-of-magnitude 0.1 to 1 depending on market, data, and definition.

The practical version is:

**Impact depends on how large your order is relative to liquidity, and on how volatile the stock is.**

A $50,000 order in Apple is almost invisible. A $50,000 order in a thin TSX small cap can be huge.

The literature broadly supports concave impact, often close to square-root, but not as a perfect universal law. Zarinelli, Treccani, Farmer, and Lillo found that the square-root formula works over a useful range, but a logarithmic form fit their large U.S. ANcerno metaorder dataset better across a wider range of order sizes and participation rates. Bacry, Iuga, Lasnier, and Lehalle confirmed square-root temporary impact using about 400,000 European metaorders and found that duration also matters.

## Why the square root appears

Imagine the market as a stack of hidden supply and demand.

At the current price, there may be only a small amount of real liquidity. But as the price moves up, more sellers become willing to sell. As the price moves down, more buyers become willing to buy.

So the available liquidity is not a flat wall. It is more like a slope.

For a buy order, the first few shares may be easy. But as you consume the visible offers, you need to pay a higher price to attract more sellers. The key insight from Tóth, Lemperiere, Deremble, de Lataillade, Kockelkoren, and Bouchaud is that the latent supply-and-demand profile appears roughly **V-shaped** around the current price, with very little liquidity exactly at the current price and more liquidity farther away.

A simple engineer’s derivation:

Suppose latent liquidity density increases linearly with distance from the current price:

$$\rho(x) = Lx$$

The total quantity available up to price distance $(\Delta p)$ is:

$$Q = \int_0^{\Delta p} Lx\\,dx = \frac{L}{2}(\Delta p)^2$$

Solve for price move:

$$\Delta p = \sqrt{\frac{2Q}{L}}$$

That is the square-root law.

The intuition: **if the available liquidity grows with distance from the current price, then the price distance needed to absorb a large order grows like the square root of order size.**

## Why impact is not linear

A linear model says:

“If I trade 10 times more shares, I move the stock 10 times more.”

That sounds intuitive, but markets do not behave like a simple pipe with fixed resistance. Liquidity adapts.

When price rises, new sellers appear. When price falls, new buyers appear. Market makers refresh quotes. Other traders step in. Some liquidity disappears because traders do not want to be run over, but some liquidity appears because the new price becomes attractive.

That creates a nonlinear system.

There are several mechanisms working together.

First, **latent liquidity** is much larger than visible order-book liquidity. The visible book is only the tip of the iceberg.

Second, large institutions split big orders into many smaller child orders. This creates persistent buy pressure or sell pressure over time. Research on metaorders shows that large orders are usually executed incrementally, not all at once.

Third, market makers and algorithmic liquidity providers infer information from order flow. A large stream of buys may mean someone knows something, or it may just be portfolio rebalancing. The market cannot know immediately, so it adjusts prices while learning.

Fourth, short-term price movement is better explained by **order-flow imbalance** than by raw traded volume. Cont, Kukanov, and Stoikov found that short-horizon price changes are approximately linear in order-flow imbalance, with the slope inversely related to market depth. This helps explain why a square-root relation can emerge when you aggregate over larger orders and longer horizons.

## What the empirical literature says

The strongest conclusion is not “the square-root law is exact.” The better conclusion is:

**Market impact is reliably concave, and square-root impact is a useful first approximation.**

Several major findings matter.

Lillo, Farmer, and Mantegna found an early “master curve” for price impact across 1,000 NYSE stocks, after adjusting for liquidity differences. This helped establish that impact has a common statistical structure across stocks.

Moro and coauthors studied hidden orders in European markets and found strongly concave impact, approximately square-root for large trading orders.

Bacry and coauthors studied around 400,000 European metaorders and confirmed square-root temporary impact, while also showing that execution duration matters. Longer execution can reduce temporary impact, but not always enough to remove the problem.

Zarinelli and coauthors studied a huge U.S. equity metaorder dataset and found that square-root impact is a good practical model over part of the range, but a logarithmic form fit better across almost five orders of magnitude. They also emphasized that impact depends on participation rate and duration, not just total order size.

Bucci, Benzaquen, Lillo, and Bouchaud studied more than 8 million ANcerno metaorders and found that impact starts decaying after the metaorder ends. Same-day residual impact averaged roughly two-thirds of peak impact, with further slow decay over following days.

A recent 2026 preprint tested reconstructed metaorders in AAPL using Nasdaq TotalView-ITCH data and found evidence consistent with the square-root law in one large-cap U.S. stock. Because it is a single-stock preprint, I would treat it as supportive, not definitive.

## The formula in practical terms

The baseline model is:

$$I(Q) \approx Y \cdot \sigma_D \cdot \sqrt{\frac{Q}{V_D}}$$

Suppose a stock trades 10 million shares per day and has 2% daily volatility.

You want to buy 100,000 shares.

That is:

[  
Q/V\_D = 100{,}000 / 10{,}000{,}000 = 1%  
]

Square root of 1% is 10%.

So:

$$I \approx Y \cdot 2\% \cdot 10\%$$

If $(Y = 0.5)$, impact is about 0.10%, or 10 basis points.

If $(Y = 1.0)$, impact is about 0.20%, or 20 basis points.

Now quadruple the order to 400,000 shares.

[  
Q/V\_D = 4%  
]

Square root of 4% is 20%.

So expected impact roughly doubles, not quadruples.

That is the key practical meaning: **quadrupling the order size roughly doubles expected impact under a square-root model.**

## Why this matters to you as a retail investor

For very liquid U.S. mega caps, your own market impact is usually tiny unless your order is very large. If you buy $10,000 or $50,000 of AAPL, MSFT, NVDA, AMZN, or SPY using reasonable limit orders, your personal impact is usually not the main risk. Spread, timing, volatility, and bad order placement matter more.

For thin Canadian names, small caps, venture-listed stocks, preferred shares, closed-end funds, low-volume ETFs, and some dual-listed names, this becomes much more important.

The same dollar order can be harmless in a mega-cap and dangerous in a thin TSX stock.

A $25,000 order in a stock that trades $100 million per day is noise.

A $25,000 order in a stock that trades $200,000 per day is 12.5% of daily value traded. That can move the price, reveal your intention, and produce ugly slippage.

## How to use this before placing a trade

Before you trade, estimate four things.

First, calculate your order as a percentage of average daily dollar volume.

For example:

$$\text{Order participation} = \frac{\text{your order value}}{\text{average daily dollar volume}}$$

If you are buying $20,000 of a stock that trades $10 million per day, your order is 0.2% of daily volume. Usually manageable.

If you are buying $20,000 of a stock that trades $200,000 per day, your order is 10% of daily volume. That is a liquidity event.

Second, look at the bid-ask spread.

A 1-cent spread on a $100 stock is 1 basis point.

A 5-cent spread on a $2 stock is 250 basis points.

In illiquid stocks, spread cost can dominate market impact.

Third, look at visible depth.

If you want to buy 5,000 shares, but only 400 shares are offered near the ask, a market order is dangerous. You may “walk the book” and pay much higher prices.

Fourth, consider volatility.

High-volatility stocks have higher impact in the formula because liquidity providers demand more compensation for taking the other side.

## Practical trading rules

Use limit orders by default, especially in Canada and in less liquid stocks.

Avoid market orders in thin names. A market order says, “Fill me at any available price.” That is convenient in SPY. It can be expensive in a TSX small cap.

Break large orders into pieces.

If your order is more than around 1% to 5% of average daily volume, you should be careful. That does not mean you cannot trade. It means you should slow down, use limits, and avoid showing your full size.

Do not post one giant visible order if the stock is thin.

A large visible limit order can become a signal. Other traders may step ahead of you by one cent. You may accidentally give the market free information.

Use participation thinking.

Instead of thinking, “I want 10,000 shares,” think:

“How much of today’s trading volume am I trying to be?”

If your order is 20% of normal daily volume, you are not just participating in the market. You are becoming part of the market.

Be more patient when the stock is illiquid.

In a liquid U.S. mega-cap, finishing quickly may be fine. In a thin Canadian stock, patience can save a lot.

Avoid trading at the open unless you have a reason.

The open can have wider spreads and unstable liquidity. For thin names, the first few minutes can be noisy. The same applies to the final minutes, although the close can also have more volume because of institutional flows.

Be careful after news.

After earnings, guidance changes, M&A rumours, analyst downgrades, or regulatory announcements, both volatility and adverse selection rise. The market-impact coefficient can be much worse than normal.

## How this helps your investment process

This idea helps in three areas: entry price, position sizing, and backtesting.

For entry price, it teaches you not to treat the current quote as the price you can actually get for your full position. The quote is for marginal shares, not necessarily for your entire order.

For position sizing, it tells you that liquidity is part of risk. A position is not just “cheap” or “expensive.” It is also easy or hard to enter and exit.

For backtesting, it warns you not to assume you could buy or sell at the closing price if the strategy trades illiquid stocks. Many backtests look great because they ignore impact.

A strategy that works on paper in small caps may fail in real life because the alpha is smaller than the trading cost.

## The most important retail lesson

Do not ask only:

“Is this stock attractive?”

Also ask:

“Can I enter and exit this position without moving the price too much?”

For you, trading U.S. and Canadian markets, the liquidity ranking often looks like this:

Large U.S. ETFs and mega caps are usually easiest.

Large Canadian banks, railways, pipelines, insurers, and major miners are usually manageable.

Mid-cap TSX names require more care.

Small-cap TSX and TSXV names can be very costly to trade.

Thin ETFs, preferred shares, and closed-end funds can be deceptively illiquid even if the quoted price looks calm.

## A simple pre-trade checklist

Before buying or selling, ask:

What is the stock’s average daily dollar volume?

What percentage of that volume is my order?

What is the bid-ask spread in basis points?

How much size is visible near the bid and ask?

Is this stock currently in a news-driven or high-volatility state?

Would I be comfortable exiting this position under stress?

If the answer to the last question is no, reduce size.

## The square-root law as a mental model

The square-root law does not mean you can calculate exact slippage. Markets are noisy. The realized cost can be much better or worse than the formula.

But it gives you the right mental model:

Impact is not about share count.

Impact is not about dollar amount alone.

Impact is about **your size relative to liquidity, scaled by volatility**.

That is the engineering insight.

A market is a nonlinear adaptive system. When you push lightly, it absorbs you. When you push hard, it pushes back. But the pushback is usually concave because more liquidity appears as price moves.

## Final trading takeaway

Use the square-root law as a pre-trade warning system.

If your order is tiny relative to volume, focus on limit price and spread.

If your order is meaningful relative to volume, slow down and split it.

If your order is large relative to volume, treat liquidity as a major risk factor, not an afterthought.

And if the stock is illiquid enough that your own trade changes the chart, your position is probably too large for that market.
