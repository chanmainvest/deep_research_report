---
source: substack
channel: hevangel
channel_name: hevangel
external_id: '218872768'
url: https://hevangel.substack.com/p/permissionless-chains-permissioned
title: Permissionless Chains, Permissioned DEXs, AMM Liquidity Provision, and the
  LP–Options Equivalence
published_at: '2026-10-05T02:56:53.054000+00:00'
language: en
duration_sec: null
scraped_at: '2026-10-05T10:03:26.757573Z'
extra:
  audience: everyone
  slug: permissionless-chains-permissioned
  subdomain: hevangel
  wordcount: 6514
  rendered_fallback_used: false
  year: 2026
has_transcript: true
---

# Permissionless Chains, Permissioned DEXs, AMM Liquidity Provision, and the LP–Options Equivalence

- Publication: hevangel (hevangel)
- URL: https://hevangel.substack.com/p/permissionless-chains-permissioned
- Published: 2026-10-05
- Audience: everyone

![](2026-10-05-permissionless-chains-permissioned-dexs-cover.png)

ChatGPT Deep Research

## **Executive summary**

A **permissionless blockchain** and a **permissioned exchange or liquidity pool** are not contradictory concepts. Permissionlessness can exist at the settlement layer while access controls exist at the application layer. Ethereum, for example, is publicly accessible without account approval, while Uniswap’s 2026 Permissioned Pools architecture allows an issuer-managed allowlist to determine which addresses may swap or provide liquidity in a particular pool. Uniswap explicitly describes this as a permissionless protocol supporting permissioned pools.

The economic core of an automated market maker is more interesting than the terminology. In a full-range constant-product AMM,

$$xy=k,$$

an LP supplies inventories $(x)$ and $(y)$. Arbitrage makes the pool’s marginal price tend toward the external market price, so the LP is continuously rebalanced by other traders. Uniswap v2 formalized this constant-product mechanism and directed swap fees to liquidity providers; its whitepaper also explicitly identifies relative-price changes as a source of impermanent loss.

The central mathematical result of this report is that, taking $(Y)$ as the numeraire and $(S)$ as the market price of one unit of $(X)$ in units of $(Y)$, a fee-free full-range constant-product LP has value

$$\boxed{V_{\rm LP}(S)=2\sqrt{kS}}.$$

Its Greeks are

$$\boxed{\Delta=\frac{\partial V}{\partial S} =\sqrt{\frac{k}{S}}=x}$$

and

$$\boxed{\Gamma=\frac{\partial^2V}{\partial S^2} =-\frac{\sqrt{k}}{2S^{3/2}}<0}.$$

The LP is therefore **long the underlying directionally but short gamma**. As price rises, its delta falls because the AMM sells $(X)$; as price falls, its delta rises because the AMM accumulates $(X)$. This concavity is the mathematical origin of divergence loss and of the useful—but incomplete—description of AMM liquidity provision as a **short-volatility strategy**. Academic work on geometric-mean market makers and CFMM payoff replication formalizes the broader connection between AMM payoff functions and derivative payoffs.

For a 50/50 constant-product pool, if the asset-price ratio changes from $(S_0)$ to $(S_1=rS_0)$, the standard impermanent-loss expression is

$$\boxed{ IL(r)= \frac{2\sqrt r}{1+r}-1. }$$

Thus a doubling or halving gives the same relative loss:

$$IL(2)=IL(1/2)\approx-5.72\%.$$

A fourfold rise or a 75% fall produces

$$IL(4)=IL(1/4)=-20\%.$$

This is not an ordinary unrealized capital loss. The LP can have a substantial positive absolute return while nevertheless underperforming the original buy-and-hold portfolio.

The options mapping can be made substantially more precise than the informal statement “an LP is like selling a straddle.” For a smooth payoff (f$(S_T)$), a static-replication identity decomposes it into cash, underlying exposure, puts below an anchor strike, and calls above it:

$$f(S_T) = f(F)+f'(F)(S_T-F) + \int_0^F f''(K)(K-S_T)^+\\,dK + \int_F^\infty f''(K)(S_T-K)^+\\,dK.$$

For a constant-product LP,

$$f''(K) -\frac{\sqrt{k}}{2K^{3/2}},$$

so every option-strip coefficient is negative:

$$\boxed{\text{option weight density}\propto-\frac{1}{K^{3/2}}.}$$

In this idealized static-replication sense, the LP is a cash-and-delta position **short a continuum of puts and calls across strikes**, not merely one short at-the-money straddle. The connection between second derivatives and option-spanning portfolios is the classical static-replication insight, while AMM-specific research has subsequently derived static option hedges for concentrated-liquidity impermanent loss.

The continuous-time version gives another revealing result. If

$$\frac{dS}{S}=\mu\\,dt+\sigma\\,dW,$$

then applying Itô’s lemma to $(V=C\sqrt S)$ gives

$$\boxed{ \frac{dV}{V} = \left(\frac{\mu}{2} -\frac{\sigma^2}{8}\right)dt + \frac{\sigma}{2}\\,dW. }$$

The term

$$\boxed{-\frac{\sigma^2}{8}dt}$$

is the local negative-convexity or volatility-drag term. It provides a clean theoretical bridge from LP economics to realized variance. More recent AMM theory refines this intuition through **loss-versus-rebalancing (LVR)**, which treats the LP’s loss to better-informed arbitrage flow as an adverse-selection cost rather than simply labeling all underperformance “impermanent loss.”

This also explains why **100%+ quoted LP yields are mathematically possible without implying a 100% risk-free return**. To a first approximation,

$$\boxed{ \text{Fee APR} \approx 365 \frac{\text{daily volume}\times\text{LP fee rate}} {\text{active liquidity}}. }$$

A pool with $2 million of active liquidity, $10 million of daily volume and a 5-basis-point LP fee can annualize to

$$365\times\frac{10,000,000\times0.0005}{2,000,000} = 91.25\%.$$

A higher fee, larger volume-to-liquidity ratio, token incentives, or aggressive compounding assumption can easily push a displayed yield above 100%. But the economically meaningful question is whether those revenues compensate the LP for negative gamma, adverse selection, price-range risk, smart-contract risk, reward-token risk, and—in a permissioned pool—allowlist, administrator, issuer and compliance dependencies.

The practical options-style metric developed at the end of this report is a **pool break-even volatility**. If annualized fee yield $(g)$ is treated locally as compensation for negative gamma,

$$g \approx \frac{1}{2} \frac{|\Gamma|S^2}{V}\sigma^2,$$

so

$$\boxed{ \sigma_{\rm pool} = \sqrt{ \frac{2gV}{|\Gamma|S^2} }. }$$

For the full-range 50/50 constant-product AMM,

$$\frac{|\Gamma|S^2}{V}=\frac14,$$

which reduces to

$$\boxed{\sigma_{\rm pool}=\sqrt{8g}}.$$

A fee yield of 100% per year therefore corresponds, in this deliberately simplified local model, to a break-even annualized realized volatility of about

$$\sqrt8=282.8\%.$$

That figure should **not** be interpreted as directly interchangeable with a listed ETH option’s implied volatility. It is better understood as a normalized way to compare fee income with an LP’s local negative-gamma exposure.

## **Architecture and market mechanics**

### **Permissionless chain versus permissioned market**

The cleanest way to understand the stack is to separate **settlement permission** from **market-access permission**.

Ethereum is an example of a permissionless execution and settlement layer: its own documentation describes it as globally accessible without account approval, and smart contracts can create applications available to users with an internet connection.

A smart contract deployed on such a chain can nevertheless impose its own access conditions. Uniswap’s current Permissioned Pools documentation is a direct example. Its v4 hook can require an address to be on an issuer-controlled allowlist before the address can swap or supply liquidity, while Uniswap states that the underlying protocol remains permissionless and anyone can create a pool.

So the architecture is approximately:

$$\boxed{ \text{permissionless chain} \supset \text{smart-contract protocol} \supset \text{permissioned pool} }$$

A useful analogy is:

> *The blockchain is a public road; the particular liquidity venue can be a gated facility beside that road.*

The distinction matters because each layer creates different risks. Blockchain consensus and gas conditions belong to the settlement layer. AMM code and invariant design belong to the protocol layer. KYC eligibility, allowlists, issuer controls and asset-transfer restrictions belong to the permissioned-asset or pool layer. Uniswap’s 2026 implementation, for example, checks an issuer-managed allowlist at the protocol level rather than relying solely on a gated web interface.

deposit X and Y

inventory rebalancing

swap fees

Permissionless blockchain

Smart-contract protocol

Permissioned pool / allowlist

AMM pricing function

Approved traders

Approved LPs

External market

Arbitrageurs

LP position

Token incentives

Gross LP return

Negative gamma / LVR / IL

Gas, contract, issuer, KYC risks

**Show code**

### **What an AMM actually does**

An automated market maker makes reserves available according to an algorithm rather than waiting for a traditional exchange to match one resting limit order against another. Uniswap’s v3 whitepaper describes AMMs as agents that pool liquidity and make it available according to an algorithm, and places Uniswap in the broader constant-function market-maker class.

For the simplest Uniswap-style market maker,

$$xy=k,$$

where $(x)$ and $(y)$ are reserves. Uniswap v1 and v2 use this constant-product structure; the v2 whitepaper states that traders paid a 30-basis-point fee that accrued to LPs under the original configuration.

Ignoring fees for a moment, the marginal exchange price is determined by the reserve ratio. Arbitrageurs trade whenever the AMM’s price differs sufficiently from the outside market to cover trading costs, which causes the on-chain price to tend toward the external relative price. Uniswap v2 explicitly relies on this arbitrage mechanism when explaining its pricing and oracle behavior.

This mechanism is central to LP economics:

$$\text{external price changes} \rightarrow \text{arbitrage} \rightarrow \text{reserve quantities change}.$$

If $(X)$ appreciates, arbitrageurs buy $(X)$ from the pool, leaving the LP with **less $(X)$ and more $(Y)$**.

If $(X)$ depreciates, arbitrageurs sell $(X)$ to the pool, leaving the LP with **more $(X)$ and less $(Y)$**.

Thus a full-range AMM automatically implements a contrarian inventory strategy:

$$\boxed{ S\uparrow\Rightarrow \text{sell some }X, \qquad S\downarrow\Rightarrow \text{buy some }X. }$$

That is the intuitive precursor to the negative-gamma result derived later.

### **Full-range versus concentrated liquidity**

Uniswap v2 effectively distributes liquidity across the entire positive price domain. Uniswap v3 retains constant-product geometry but lets LPs restrict capital to a finite interval $([P_a,P_b])$, increasing effective liquidity around the selected prices. The v3 whitepaper calls this **concentrated liquidity** and states that a position ceases earning swap fees once price leaves its range; outside the range, the position is entirely in one of the two assets.

This creates an economically important exchange:

$$\boxed{ \text{more fee-generating liquidity per dollar in range} \quad\Longleftrightarrow\quad \text{more concentrated gamma and range risk}. }$$

Very narrow v3 positions can also behave similarly to range/limit orders, converting progressively from one asset to the other as price traverses the selected range.

## **Fee economics and impermanent loss**

### **Assumptions used throughout the derivations**

Unless stated otherwise, the mathematical examples below assume:

1. two assets, $(X)$ and $(Y)$, with $(Y)$ as numeraire;
2. $(S)$ is units of $(Y)$ per unit of $(X)$;
3. a frictionless outside reference market;
4. arbitrage keeps the AMM sufficiently close to that reference price;
5. no swap fees when deriving the pure $(xy=k)$ payoff and impermanent-loss formula;
6. fixed $(k)$ for those zero-fee derivations;
7. no deposits or withdrawals during the measurement interval;
8. a 50/50 full-range constant-product pool unless explicitly discussing v3;
9. continuous price dynamics only in the Itô section; real blockchains trade discretely;
10. fee-APR examples use a constant daily-volume assumption solely for annualization;
11. fee APR is simple annualized revenue, whereas APY requires an explicit reinvestment convention;
12. token incentives, gas and taxes are excluded unless shown separately.

These simplifications are analytically useful but important. In actual Uniswap v2-style pools, fee collection causes the effective invariant to grow; the v2 whitepaper explicitly relates accumulated fees to growth in $(\sqrt{k})$. In v3, fees are accounted for separately rather than automatically reinvested in the position, so an advertised compounded APY requires a reinvestment mechanism outside the bare position.

### **Why fee APR can exceed 100%**

Suppose an LP pool has total active capital $(L)$, average daily volume $(Q)$, and an effective fee rate reaching LPs of $(f)$.

Daily LP fee revenue is approximately

$$F_{\rm day}=Qf.$$

The simple annualized fee yield is therefore

$$\boxed{ APR_{\rm fee} = 365\,\frac{Qf}{L}. }$$

Define turnover as

$$\tau=\frac{Q}{L}.$$

Then

$$\boxed{ APR_{\rm fee}=365f\tau. }$$

The result makes the economics transparent: high LP yield can be generated by **high capital turnover**, not necessarily by a high underlying investment return.

For example,

$$L=\$2,000,000, \qquad Q=\$10,000,000/\text{day}, \qquad f=0.05\%.$$

Then

$$\tau=5$$

times the liquidity base per day, and

$$APR = 365(5)(0.0005) = 0.9125 = \boxed{91.25\%}.$$

Uniswap v3 was introduced with multiple fee tiers rather than v2’s single 0.30% fee; its whitepaper lists initial tiers of 0.05%, 0.30% and 1%, while the larger architectural point is that fee level and liquidity concentration are distinct LP decisions.

The following table deliberately holds volume constant across stylized scenarios to expose the arithmetic. It is **not a prediction that the same volume would persist after a sixfold increase in the trading fee**.

| Scenario | Active liquidity | Daily volume | LP fee | Simple fee APR |
|---|---|---|---|---|
| Lower turnover | $10m | $5m | 0.05% | 9.13% |
| High turnover | $5m | $10m | 0.05% | 36.50% |
| Scarce LP capital | $2m | $10m | 0.05% | 91.25% |
| High-fee arithmetic example | $2m | $10m | 0.30% | 547.50% |

The last line is intentionally extreme. In reality, volume is endogenous to the fee, price impact, competing venues, arbitrage opportunities and order-flow composition. AMM research on LP competitiveness and LVR emphasizes that fee return alone is not enough to assess LP economics because adverse-selection intensity and competition among LPs also matter.

APR should also not silently be converted into APY. With a simple APR $(a)$ and $(m)$ equal reinvestment periods,

$$APY= \left(1+\frac{a}{m}\right)^m-1.$$

For the 91.25% example, hypothetical daily compounding produces

$$\left(1+\frac{0.9125}{365}\right)^{365}-1 \approx148.8\%.$$

That does **not** mean the pool itself naturally pays 148.8%. It assumes the observed earning rate remains unchanged for a year and every day’s income is immediately reinvested at the same future return. In Uniswap v3 specifically, the core design stores fees separately rather than automatically compounding them into liquidity.

### **Impermanent loss from first principles**

Start from

$$xy=k.$$

The no-fee marginal AMM price of $(X)$ in $(Y)$ is

$$S=\frac{y}{x}.$$

At initial price $(S_0)$,

$$y_0=S_0x_0,$$

and

$$x_0y_0=k.$$

Substitute:

$$S_0x_0^2=k,$$

so

$$x_0=\sqrt{\frac{k}{S_0}}, \qquad y_0=\sqrt{kS_0}.$$

Initial value is

$$V_0=S_0x_0+y_0 =2\sqrt{kS_0}.$$

Now let the price become

$$S_1=rS_0.$$

After arbitrage restores the reserve ratio,

$$x_1=\sqrt{\frac{k}{S_1}}, \qquad y_1=\sqrt{kS_1}.$$

The LP position is worth

$$V_{\rm LP,1} =S_1x_1+y_1 =2\sqrt{kS_1}.$$

Therefore,

$$\frac{V_{\rm LP,1}}{V_0} = \sqrt{\frac{S_1}{S_0}} = \boxed{\sqrt r}.$$

Now compare that with simply retaining the original quantities $(x_0,y_0)$. At $(S_1)$,

$$V_{\rm HODL,1} = x_0S_1+y_0.$$

Because $(y_0=x_0S_0)$,

$$V_{\rm HODL,1} = x_0S_0(r+1).$$

And since

$$V_0=2x_0S_0,$$

we have

$$\frac{V_{\rm HODL,1}}{V_0} = \boxed{\frac{1+r}{2}}.$$

Impermanent loss is the LP’s relative underperformance against this HODL benchmark:

$$IL = \frac{V_{\rm LP,1}} {V_{\rm HODL,1}} -1.$$

Therefore,

$$\boxed{ IL(r) = \frac{2\sqrt r}{1+r}-1. }$$

Uniswap’s v2 whitepaper itself identifies changing relative prices as the source of impermanent loss; the formula above follows directly from the constant-product invariant under the stated zero-fee/arbitrage assumptions.

An important property is

$$IL(r)=IL(1/r).$$

Thus the direction of the relative-price move is irrelevant to the percentage divergence loss. Moving from 1 to 2 creates the same IL as moving from 1 to 0.5.

This answers an important conceptual question from our earlier discussion: **there is no “impermanent gain” from the bare 50/50 constant-product rebalancing relative to holding.**

Indeed, by the arithmetic-geometric mean inequality,

$$\frac{1+r}{2}\geq\sqrt r,$$

with equality only at $(r=1)$. Hence

$$\frac{2\sqrt r}{1+r}\leq1$$

and therefore

$$\boxed{IL(r)\leq0}.$$

Fees can certainly make the *total LP strategy* outperform HODL, but the divergence component itself is non-positive.

## **The LP–options mapping**

### **From the invariant to a contingent payoff**

The option analogy becomes rigorous once the LP is treated as a price-dependent portfolio.

Starting again with

$$xy=k,$$

and

$$S=\frac yx,$$

we have

$$y=Sx.$$

Therefore

$$Sx^2=k,$$

so

$$x(S)=\sqrt{\frac{k}{S}}$$

and

$$y(S)=\sqrt{kS}.$$

The total portfolio value in units of $(Y)$ is

$$V(S)=Sx(S)+y(S).$$

Substituting gives

$$V(S) = S\sqrt{\frac{k}{S}} +\sqrt{kS}$$

and therefore

$$\boxed{ V(S)=2\sqrt{kS}. }$$

This square-root payoff is concave. The broader relationship between CFMM reserve rules and portfolio payoff functions has been studied formally: Angeris, Evans and Chitra show an equivalence between a broad family of concave payoff functions and convex CFMM constructions, while Evans analyzes geometric-mean LP shares as replicating financial-derivative payoffs.

If $(V_0)$ is the position value when the asset price is $(S_0)$, then

$$V_0=2\sqrt{kS_0}.$$

Consequently,

$$\boxed{ V(S) = V_0\sqrt{\frac S{S_0}}. }$$

For our normalized $100 example with $(S_0=1)$,

$$\boxed{V_{\rm LP}(S)=100\sqrt S}.$$

The initial HODL portfolio consists of $50 worth of $(X)$ plus $50 $(Y)$, so

$$\boxed{ V_{\rm HODL}(S) = 50S+50. }$$

The first is concave; the second is linear.

### **Delta**

Differentiate:

$$\Delta_{\rm LP} = \frac{\partial V}{\partial S} = \frac{\partial}{\partial S} \left(2\sqrt{kS}\right).$$

Therefore

$$\boxed{ \Delta_{\rm LP} = \sqrt{\frac{k}{S}}. }$$

But

$$x(S)=\sqrt{\frac{k}{S}},$$

so

$$\boxed{ \Delta_{\rm LP}=x(S). }$$

This is an unusually intuitive Greek: **the LP’s delta is exactly the quantity of risky asset $(X)$ currently held**, under this numeraire convention and idealized full-range model.

As $(S)$ rises,

$$x(S)\downarrow,$$

and therefore

$$\Delta\downarrow.$$

As $(S)$ falls,

$$x(S)\uparrow,$$

and therefore

$$\Delta\uparrow.$$

That is precisely the AMM’s automatic sell-high/buy-low inventory response.

### **Gamma**

Differentiate again:

$$\Gamma_{\rm LP} = \frac{\partial^2V}{\partial S^2} = \frac{\partial}{\partial S} \left(\sqrt{k}S^{-1/2}\right).$$

Hence

$$\boxed{ \Gamma_{\rm LP} -\frac{\sqrt{k}}{2S^{3/2}}<0. }$$

This is the formal statement that a constant-product LP is **short gamma**.

However, “LP = short option” should not be taken literally without qualification. A vanilla short option has a contractual expiry, strike and up-front or quoted premium. A full-range LP has no fixed expiration, maintains long delta, earns a path-dependent stream of swap fees, and is mechanically rebalanced by arbitrage. The resemblance is in **payoff curvature, gamma exposure and variance sensitivity**, not in identical contractual cash flows. Research on LVR further emphasizes that the microeconomic mechanism is adverse selection by arbitrageurs trading against stale AMM quotes.

### **Taylor expansion exposes the negative convexity**

At $(S_0)$, expand

$$V(S) = V(S_0) + V'(S_0)(S-S_0) + \frac12V''(S_0)(S-S_0)^2+\cdots.$$

For the numerical example $(V_0=100,S_0=1)$,

$$V(S)=100\sqrt S.$$

The expansion of $(\sqrt S)$ around one is

$$\sqrt S = 1+\frac12(S-1) -\frac18(S-1)^2 +\frac1{16}(S-1)^3+\cdots.$$

Thus

$$\boxed{ V_{\rm LP} \approx 100 + 50(S-1) = 12.5(S-1)^2 +\cdots. }$$

The HODL position is

$$V_{\rm HODL} = 50S+50 = 100+50(S-1).$$

Subtracting,

$$\boxed{ V_{\rm LP}-V_{\rm HODL} \approx -12.5(S-1)^2. }$$

The first-order directional exposure is identical at inception; the leading difference is quadratic and negative.

For a small normalized return

$$\varepsilon=\frac{S-S_0}{S_0},$$

the general result is

$$\boxed{ \frac{V_{\rm LP}-V_{\rm HODL}}{V_0} \approx -\frac18\varepsilon^2. }$$

The squared price move explains why both upward and downward deviations generate the same leading-order damage.

### **Static replication with an option continuum**

A sufficiently smooth terminal payoff (f$(S_T)$) can be decomposed around an anchor (F>0) through the identity

$$\boxed{ \begin{aligned} f(S_T) ={}&f(F)+f'(F)(S_T-F) \\ &+\int_0^F f''(K)(K-S_T)^+\\,dK \\ &+\int_F^\infty f''(K)(S_T-K)^+\\,dK. \end{aligned}}$$

The first line represents cash plus a linear underlying position. The first integral is a continuum of puts with strikes below $(F)$; the second is a continuum of calls with strikes above $(F)$.

This family of representations is closely connected to classical option-spanning results in which second derivatives determine state-contingent exposures. In the AMM literature, derivative replication has been developed explicitly for CFMMs and geometric-mean market makers, and Deng, Zong and Wang derive static European-option replications specifically for concentrated-liquidity impermanent loss.

For the constant-product payoff

$$f(S)=2\sqrt{kS},$$

we have

$$f'(S)=\sqrt{\frac{k}{S}}$$

and

$$\boxed{ f''(S) -\frac{\sqrt{k}}{2S^{3/2}}. }$$

Therefore the option weight at strike $(K)$ is

$$\boxed{ w(K) -\frac{\sqrt{k}}{2K^{3/2}}. }$$

Ignoring the scale factor,

$$\boxed{|w(K)|\propto K^{-3/2}}.$$

Because

$$w(K)<0$$

at every strike, the static decomposition contains short options throughout the strike spectrum.

Schematically,

$$\boxed{ \text{constant-product LP} = \text{cash} + \text{long underlying delta} + \text{put strip} + \text{call strip}}$$

That is more precise than saying merely “short straddle.” A straddle concentrates optionality around one strike. The constant-product payoff has negative curvature everywhere for (S>0), so its ideal static replication requires a continuum of negative option weights.

The exact continuum is, of course, a theoretical object. Real option markets have finite strike grids, bid-ask spreads, expiration dates, margin requirements and incomplete liquidity, so actual hedging uses discrete approximations.

### **Itô’s lemma and volatility drag**

Now assume a geometric diffusion for the risky asset:

$$\boxed{ \frac{dS}{S} = \mu\\,dt+\sigma\\,dW. }$$

Let

$$V(S)=C\sqrt S,$$

where $(C=2\sqrt k)$.

Itô’s lemma gives

$$dV = V_S\\,dS + \frac12V_{SS}(dS)^2.$$

Because

$$V_S=\frac{V}{2S}$$

and

$$V_{SS} -\frac{V}{4S^2},$$

while

$$(dS)^2=\sigma^2S^2dt,$$

we obtain

$$dV = \frac{V}{2S}dS = \frac{V}{8S^2} \sigma^2S^2dt.$$

Divide by $(V)$:

$$\frac{dV}{V} = \frac12\frac{dS}{S} = \frac18\sigma^2dt.$$

Substituting the assumed diffusion,

$$\boxed{ \frac{dV}{V} = \left( \frac{\mu}{2} -\frac{\sigma^2}{8} \right)dt + \frac{\sigma}{2}dW. }$$

The term

$$\boxed{ -\frac{\sigma^2}{8}dt }$$

is the continuous-time manifestation of negative gamma.

More generally, for any sufficiently smooth AMM value function (V$(S)$), the local gamma P&L is

$$\boxed{ \frac12\Gamma S^2\sigma^2dt. }$$

If $(\Gamma<0)$, realized variance creates a negative contribution.

This is the key reason “short volatility” is a useful description. But there are two different benchmark concepts that should not be conflated:

**Impermanent loss** compares the terminal LP to simply retaining the original asset quantities. It is principally an endpoint relative-price comparison in the zero-fee full-range model.

**Loss-versus-rebalancing** compares AMM execution against an ideal continuously rebalanced benchmark and captures the accumulated cost of being picked off by better-informed arbitrageurs. Milionis, Moallemi, Roughgarden and Zhang developed LVR precisely as an adverse-selection metric for AMMs and derive a close connection between AMM loss rates and price volatility.

Thus

$$\boxed{ \text{IL}\neq\text{LVR}, }$$

even though both arise from the same underlying concavity and arbitrage-driven inventory dynamics.

## **Concentrated liquidity as localized option exposure**

Uniswap v3 sharpens the options interpretation because the negative gamma can be restricted to a finite range.

Let the LP choose

$$P_a<P<P_b,$$

where $(P)$ is the risky asset’s price in token-1 units and $(L)$ is the v3 liquidity parameter. The v3 whitepaper defines concentrated liquidity as liquidity bounded to a price interval and provides the real-reserve formulas from which the following expressions follow.

Inside the range,

$$\boxed{ x(P) = L\left( \frac1{\sqrt P} -\frac1{\sqrt{P_b}} \right) }$$

and

$$\boxed{ y(P) = L\left( \sqrt P-\sqrt{P_a} \right). }$$

These are exactly the within-range special cases of Uniswap v3’s token-amount equations.

The position value in token-1 units is

$$V(P) = Px(P) + y(P).$$

Substitute:

$$V(P) = PL\left( \frac1{\sqrt P} -\frac1{\sqrt{P_b}} \right) + L(\sqrt P-\sqrt{P_a}).$$

Because

$$\frac P{\sqrt P}=\sqrt P,$$

we get

$$\boxed{ V(P) = L\left( 2\sqrt P -\frac P{\sqrt{P_b}} -\sqrt{P_a} \right), \quad P_a<P<P_b. }$$

Now differentiate:

$$\Delta(P) = L\left( \frac1{\sqrt P} -\frac1{\sqrt{P_b}} \right).$$

Hence,

$$\boxed{\Delta(P)=x(P).}$$

Again, the risky-asset inventory equals delta.

Differentiate once more:

$$\boxed{ \Gamma(P) -\frac{L}{2P^{3/2}}, \quad P_a<P<P_b. }$$

So concentrated liquidity remains short gamma while it is active.

Outside the range, however, the payoff becomes linear or constant:

$$V(P)= \begin{cases} LP\left( \frac1{\sqrt{P_a}} -\frac1{\sqrt{P_b}} \right), & P\leq P_a,\\\[6pt] L\left( 2\sqrt P- \frac P{\sqrt{P_b}} -\sqrt{P_a} \right), & P_a<P<P_b,\\\[6pt] L(\sqrt{P_b}-\sqrt{P_a}), & P\geq P_b. \end{cases}$$

Therefore,

$$\Gamma(P)=0$$

away from the boundaries when the position is out of range, whereas

$$\Gamma(P)<0$$

inside the range.

This yields a useful interpretation:

$$\boxed{ \text{v3 concentrated LP} \approx \text{negative gamma localized to }[P_a,P_b]. }$$

The position’s delta is continuous at the range boundaries:

at $(P_a)$,

$$\Delta = L \left( \frac1{\sqrt{P_a}} -\frac1{\sqrt{P_b}} \right),$$

matching the all-$(X)$ position below the range; at $(P_b)$,

$$\Delta=0,$$

matching the all-$(Y)$ position above it.

Its **gamma**, however, switches between zero and a negative value at the boundaries. This is why concentrated liquidity behaves much more like a targeted derivative structure than a uniform full-range market maker.

Uniswap itself notes another practical consequence: once the price exits a position’s range, its liquidity is inactive and no longer earns fees; the position consists entirely of one asset until price re-enters.

Thus tighter ranges do two things simultaneously:

$$\text{capital concentration} \uparrow \Rightarrow \text{fee capture per dollar while active} \uparrow,$$

but generally also

$$\text{localized price sensitivity/range-management burden} \uparrow.$$

Deng, Zong and Wang make the option analogy explicit in their concentrated-liquidity research: they derive static replications of concentrated-liquidity impermanent loss using European puts or calls with strikes supported on the liquidity interval.

The option analogy can therefore be summarized as:

**Options conceptAMM-LP analogue**DeltaQuantity of risky token heldGammaCurvature of LP value with respect to priceShort gammaAMM continuously reduces exposure as price rises and increases it as price fallsOption premiumRough economic analogue: swap-fee incomeRealized varianceDriver of negative-convexity/LVR costStrike regionv3 liquidity rangeOut-of-the-money/inactive region analogyv3 position outside its fee-earning rangeOption stripStatic replication of concave LP payoffRehedging lossArbitrage/LVR component of AMM rebalancing

The analogy should nevertheless remain an analogy. Swap fees are paid by flow as transactions occur; they are not an up-front fixed premium guaranteeing compensation for a known maturity. An LP can also face jumps, toxic order flow, depegs and range exits that differ materially from textbook Black–Scholes assumptions.

## **Numerical illustrations and figures**

### **HODL versus LP across price moves**

Assume:

$$S_0=\$1,$$

with an initial portfolio

$$50X+50Y,$$

worth $100.

For HODL,

$$V_H=50S+50.$$

For a zero-fee constant-product LP,

$$V_{\rm LP}=100\sqrt S.$$

The resulting values are:

| Price ratio $(r=S/S_0)$ | HODL value | LP value | HODL return | LP return | Impermanent loss |
|---|---|---|---|---|---|
| 0.25 | $62.50 | $50.00 | −37.50% | −50.00% | **−20.00%** |
| 0.50 | $75.00 | $70.71 | −25.00% | −29.29% | **−5.72%** |
| 0.75 | $87.50 | $86.60 | −12.50% | −13.40% | **−1.03%** |
| 1.00 | $100.00 | $100.00 | 0.00% | 0.00% | **0.00%** |
| 1.25 | $112.50 | $111.80 | +12.50% | +11.80% | **−0.62%** |
| 2.00 | $150.00 | $141.42 | +50.00% | +41.42% | **−5.72%** |
| 4.00 | $250.00 | $200.00 | +150.00% | +100.00% | **−20.00%** |
| 9.00 | $500.00 | $300.00 | +400.00% | +200.00% | **−40.00%** |

The $(S=2)$ row illustrates why impermanent loss should not be confused with an unrealized stock loss. The LP has gained **41.4% in absolute dollars** but has underperformed its HODL alternative by **5.72% relative to the value HODL would have reached**.

The payoff curves make the geometry visible:

[Download the LP-versus-HODL figure](codex-sandbox://mcp-app-702ad2356168a2fc1c8239aafa86a1af4e558887b9662a40.web-sandbox.oaiusercontent.com/?app=skybridge&locale=en-US&deviceType=desktop&unsafeSkipTargetOriginCheck=true&backgroundMode=transparent)

The HODL line is linear, while the LP payoff is concave. The widening gap at extreme prices is negative convexity.

The corresponding impermanent-loss function is:

[Download the impermanent-loss figure](codex-sandbox://mcp-app-702ad2356168a2fc1c8239aafa86a1af4e558887b9662a40.web-sandbox.oaiusercontent.com/?app=skybridge&locale=en-US&deviceType=desktop&unsafeSkipTargetOriginCheck=true&backgroundMode=transparent)

The curve is zero at $(r=1)$, negative everywhere else, and symmetric under $(r\leftrightarrow1/r)$.

### **Combining illustrative fees with endpoint IL**

The following table combines the earlier annualized fee arithmetic with illustrative endpoint price changes. Define a highly simplified one-year HODL-relative result as

$$\boxed{ R_{\rm excess} \approx APR_{\rm fees}+IL(r). }$$

This is **not** a path-accurate LP valuation. It ignores the fact that fee generation, liquidity value and volume change over the path; it is shown only to demonstrate how apparently huge fee yields can coexist with meaningful divergence loss.

| Scenario | Liquidity | Daily volume | Fee | Fee APR | Terminal $(r)$ | Endpoint IL | Stylized excess vs HODL |
|---|---|---|---|---|---|---|---|
| Lower turnover | $10m | $5m | 0.05% | 9.13% | 1.25 | −0.62% | **+8.51%** |
| High turnover | $5m | $10m | 0.05% | 36.50% | 2.0 | −5.72% | **+30.78%** |
| Scarce LP capital | $2m | $10m | 0.05% | 91.25% | 4.0 | −20.00% | **+71.25%** |
| High-fee arithmetic case | $2m | $10m | 0.30% | 547.50% | 4.0 | −20.00% | **+527.50%** |

The table should not be read as evidence that such returns are economically sustainable. High fee yield may be compensation for exactly the conditions that create large LP losses: volatility, stale prices, toxic arbitrage and scarce capital. LVR theory was developed to measure this adverse-selection cost more directly than terminal IL alone.

### **A round trip illustrates the difference between IL and volatility loss**

Suppose ETH follows:

$$1\rightarrow2\rightarrow1.$$

At the end, conventional endpoint impermanent loss is zero because the relative price has returned to its starting point:

$$IL(1)=0.$$

Yet in a realistic market, arbitrage has occurred along both legs. A continuously quoted AMM has sold $(X)$ as it rose and bought $(X)$ again as it fell. When execution against external arbitrageurs is compared with an ideal continuously rebalanced benchmark, the path can impose LVR even though terminal IL returns to zero. This distinction is central in modern AMM theory.

That is why the simple statement

> *“Impermanent loss disappears if price comes back”*

is mathematically true for the endpoint zero-fee HODL comparison but insufficient as a full statement of LP economics.

## **Risk framework and practical LP valuation**

### **What the headline yield is actually paying for**

An LP’s economic return is better decomposed as

$$\boxed{ R_{\rm LP} = R_{\rm asset\ inventory} + R_{\rm swap\ fees} + R_{\rm incentives} - R_{\rm adverse\ selection} - R_{\rm operating\ costs} - R_{\rm failure\ losses}}$$

Different advertised APRs can therefore represent completely different businesses.

**Swap-fee yield** is actual transaction revenue generated by traders. In Uniswap-style systems, swap fees are embedded in trade mechanics and accrue according to liquidity participation; v2’s whitepaper describes fees paid into LP economics, while v3 uses position-specific accounting.

**Token-incentive yield** is economically distinct. If a pool distributes newly issued reward tokens, the quoted dollar yield depends on the future price at which those tokens can actually be sold. A 100% emission APR is not equivalent to a 100% cash-flow yield from trading.

**Annualization risk** arises whenever a dashboard takes a short observation window and scales it to a year. If one unusually active day generates 0.5% in fees, multiplication by 365 produces a headline 182.5% APR. That calculation says nothing about whether tomorrow resembles today.

**Compounding assumptions** can inflate the distinction further. A quoted APY assumes reinvestment. In bare Uniswap v3, fee income is held separately rather than automatically reinvested into the liquidity position.

### **Market and convexity risks**

**Impermanent/divergence loss** is relative underperformance against holding the original assets and grows as relative prices separate. Uniswap recognized relative-price-driven impermanent loss in its v2 design discussion.

**LVR/adverse-selection risk** arises because AMMs publish deterministic executable quotes, while arbitrageurs can trade against them after external prices move. LVR theory formalizes the value transferred through such stale-price execution relative to an ideal rebalancing benchmark.

**Concentrated-liquidity range risk** arises because v3 positions stop earning fees after leaving their specified ranges and become entirely one asset.

**Jump and gap risk** weakens continuous-diffusion approximations. The Itô formula above describes infinitesimal diffusion behavior; crypto markets can instead gap between executable states, producing discrete arbitrage transfers not captured perfectly by a smooth $(-\sigma^2/8)$ approximation.

**Depeg and terminal-asset risk** can be particularly dangerous in apparently low-volatility pairs. Correlated assets may usually have low IL—Uniswap’s v2 paper specifically notes this for correlated pairs—but a structural break in that relationship can leave the LP accumulating the deteriorating asset.

### **Protocol and operational risks**

**Smart-contract risk** remains even when the payoff mathematics is attractive. Uniswap v2’s own design discussion emphasizes minimizing the attack surface of the core contract precisely because bugs in contracts holding LP funds could lead to funds being stolen or frozen.

**Gas and rebalancing cost** matters particularly for concentrated liquidity. A strategy that repeatedly moves ranges may have attractive gross fee density but disappointing net economics after on-chain execution costs and operational burden.

**Liquidity competition** matters because fee revenue is shared with other liquidity supplying the same active price region. A pool’s aggregate volume-to-TVL ratio may not be the same as an individual position’s realized fee return; research on LP competitiveness highlights this distinction.

### **Additional risks introduced by permissioning**

A permissioned pool adds risks that do not disappear merely because the underlying blockchain is permissionless.

Uniswap’s Permissioned Pools architecture uses an issuer-controlled allowlist and checks eligibility for swaps and LP actions at the pool level.

That creates **eligibility/KYC risk**: an address’s ability to interact can depend on an external legal or compliance status.

It creates **administrator risk**: whoever controls the permissioning logic or issuer authorization can have powers that do not exist in an entirely open pool. Uniswap’s permissioned-pool architecture explicitly includes administrative controls required for permissioned assets.

It can create **issuer or asset counterparty risk**: the token itself may represent a claim on an issuer, custodian, fund, security or redemption mechanism. That risk is economically separate from the solvency of the AMM code.

It can also create **liquidity-segmentation risk**. Restricting the set of eligible LPs may make capital scarcer—which is one possible reason fee returns could be attractive—but it can simultaneously make emergency exits or competitive replenishment of liquidity less flexible.

Accordingly, a permissioned DEX can be noncustodial at the AMM layer while still exposing an LP to substantial issuer, legal and administrative dependencies at other layers. Uniswap describes its current permissioned architecture as on-chain compliance embedded in pools while retaining the broader protocol’s permissionless character.

### **A practical due-diligence decomposition**

For an LP opportunity displaying, for example,

$$\boxed{125\%\ APY},$$

a useful decomposition is:

$$125\% = \underbrace{A}_{\text{swap fees}} + \underbrace{B}_{\text{token incentives}} + \underbrace{C}_{\text{compounding/annualization effect}},$$

followed by an independent risk estimate for

$$\underbrace{D}_{\text{negative gamma / LVR}}, \quad \underbrace{E}_{\text{range/gas costs}}, \quad \underbrace{F}_{\text{contract/issuer/KYC risk}}.$$

The first question should therefore be:

$$\boxed{\text{How much of the headline yield is paid by real trading flow?}}$$

Then:

$$\boxed{\text{What volume-to-active-liquidity ratio produced it?}}$$

Then:

$$\boxed{\text{What volatility and adverse selection must the LP absorb to earn it?}}$$

Those questions turn a yield advertisement into something closer to an options-market underwriting exercise.

## **Practical takeaways and a pool-implied-volatility framework**

The most useful synthesis is that an LP position has **three simultaneous identities**.

Economically, it is a **market-making business**:

$$\text{provide executable liquidity} \rightarrow \text{collect transaction fees}.$$

Portfolio-theoretically, it is a **dynamic inventory rule**:

$$S\uparrow\Rightarrow x\downarrow, \qquad S\downarrow\Rightarrow x\uparrow.$$

Derivatives-theoretically, it is a **concave payoff with negative gamma**:

$$\Gamma<0.$$

All three descriptions are true at once.

### **The correct interpretation of 100% LP APR**

A 100% fee APR is not intrinsically impossible.

It can arise whenever

$$365 f\frac{Q}{L}>1.$$

For example, at a 5-basis-point LP fee,

$$365(0.0005)\frac QL>1$$

requires

$$\frac QL > \frac{1}{0.1825} \approx 5.48.$$

Thus average daily volume of roughly **5.5 times active liquidity** is enough to annualize gross fees above 100%, assuming the activity persists.

That result says nothing yet about attractiveness.

The deeper economic comparison is:

$$\boxed{ \text{fee revenue} \quad\text{versus}\quad \text{negative-gamma/adverse-selection cost}. }$$

### **From fee yield to “implied volatility”**

For a smooth LP value function (V$(S)$), the local gamma P&L under diffusion is

$$d\Pi_\Gamma = \frac12\Gamma S^2\sigma^2dt.$$

For a negatively convex LP,

$$\Gamma<0,$$

so the magnitude of local gamma drag as a fraction of portfolio value is

$$\boxed{ g_\Gamma = \frac12 \frac{|\Gamma|S^2}{V} \sigma^2. }$$

Now suppose the pool is generating annualized fee yield $(g)$, expressed as a fraction of current LP capital, and—for a deliberately simplified break-even calculation—we ask what volatility would make fee income exactly equal to expected local negative-gamma drag:

$$g = \frac12 \frac{|\Gamma|S^2}{V} \sigma_{\rm BE}^2.$$

Solving,

$$\boxed{ \sigma_{\rm BE} = \sqrt{ \frac{2gV}{|\Gamma|S^2} }. }$$

This can be called a **pool-implied break-even volatility**.

It is not a market option implied volatility in the conventional risk-neutral pricing sense. It is a local realized-volatility threshold inferred from the ratio of fee yield to negative gamma.

For the full-range constant-product LP,

$$V=2\sqrt{kS}$$

and

$$|\Gamma| = \frac{\sqrt k}{2S^{3/2}}.$$

Therefore

$$\frac{|\Gamma|S^2}{V} = \frac{ \frac{\sqrt k}{2S^{3/2}}S^2 }{ 2\sqrt{kS} }.$$

Simplifying,

$$\frac{ \frac12\sqrt{kS} }{ 2\sqrt{kS} } = \boxed{\frac14}.$$

Hence

$$g = \frac12 \left(\frac14\right)\sigma^2 = \frac{\sigma^2}{8}.$$

So the full-range break-even formula is

$$\boxed{ \sigma_{\rm BE} = \sqrt{8g}. }$$

Some examples:

| Annualized fee yield $(g)$ | Local break-even volatility $(\sqrt{8g})$ |
|---|---|
| 5% | 63.2% |
| 10% | 89.4% |
| 25% | 141.4% |
| 50% | 200.0% |
| 91.25% | 270.2% |
| 100% | 282.8% |

This table produces a counterintuitive but important result: **very high LP APR can be rational compensation for very high variance exposure**, rather than free money.

For concentrated liquidity, use the v3 gamma

$$|\Gamma| = \frac{L}{2P^{3/2}}$$

inside the active range and value

$$V(P) = L \left( 2\sqrt P -\frac P{\sqrt{P_b}} -\sqrt{P_a} \right).$$

Then

$$\sigma_{\rm BE} = \sqrt{ \frac{2gV} { \left(L/2P^{3/2}\right)P^2 } }.$$

Since

$$\left(\frac{L}{2P^{3/2}}\right)P^2 = \frac{L\sqrt P}{2},$$

we obtain

$$\boxed{ \sigma_{\rm BE,v3} = \sqrt{ \frac{4gV(P)}{L\sqrt P} }. }$$

That expression makes it possible, at least locally, to put a concentrated LP and an option position into a common **fee-versus-gamma** framework. The underlying v3 reserve and range mechanics come directly from the protocol’s concentrated-liquidity design.

There are crucial caveats. A genuine listed-option IV comes from an option price under a valuation framework incorporating maturity, strike, interest rates, forward prices and the market’s risk-neutral distribution. The pool number above instead takes *observed or projected fee yield* and asks which local realized volatility would consume it through negative gamma. It omits jumps, drift effects, discrete arbitrage, dynamic volume, changing liquidity, fee tiers, range exits, gas, MEV, reward tokens and counterparty risks. LVR research likewise indicates that AMM losses are fundamentally tied not merely to statistical volatility but to how that volatility is monetized by arbitrage against the AMM’s stale quotes.

The practical decision rule is therefore not

$$\text{”APR > bond yield, therefore LP is attractive.”}$$

It is closer to an options-desk question:

$$\boxed{ \text{Are the fees I receive large enough for the gamma, variance, adverse-selection and operational risks I am selling?} }$$

And for a permissioned pool, one additional question must be appended:

$$\boxed{ \text{Am I adequately compensated for allowlist, issuer, administrator and redemption/compliance risk?} }$$

That is the unifying interpretation of the entire structure:

$$\boxed{ \begin{array}{c} \text{Permissionless settlement} \\ \downarrow \\ \text{possibly permissioned market access} \\ \downarrow \\ \text{AMM reserve rule} \\ \downarrow \\ \text{LP earns fees} \\ \downarrow \\ \text{LP carries negative convexity / adverse-selection risk} \end{array} }$$

The headline 50%, 100% or 200% yield is therefore best viewed not as an interest rate but as the **gross revenue rate of a market-making and volatility-underwriting strategy**. The mathematical question is whether that revenue exceeds the value of what the LP is implicitly selling.
