# Corn Market and Futures

US Corn Market and CME Corn Futures Trading

![](corn-market-and-futures-cover.png)

## Executive summary

US corn remains one of the world’s largest, most industrialized agricultural markets, with demand anchored by livestock feed, fuel ethanol (and its co-products), and exports—each reacting differently to weather, policy, energy prices, and macro conditions. USDA’s WASDE framework is the canonical “balance sheet” for production, use, stocks, and season-average farm price expectations.<sup>1</sup> On the derivatives side, CBOT Corn futures (Globex: ZC) are standardized, physically deliverable contracts governed by the CBOT Rulebook. Their structure (5,000 bushels, ¼¢/bu tick, specific delivery months, delivery rules, and expiration mechanics) makes them suitable both for commercial hedging and for speculative/relative-value trading, but also exposes traders to leverage, margin calls, and event-driven volatility (often concentrated around USDA releases and weather).<sup>2</sup> Nonfood uses are not a niche: ethanol alone converts large volumes of corn into liquid fuel and feed coproducts, with a commonly cited engineering rule-of-thumb of ~2.8 gallons of ethanol per bushel of corn, plus distillers grains and other co-products.<sup>3</sup> Corn’s industrial footprint extends to sweeteners (including HFCS), starches, and a long tail of specialty products.

In a geopolitical shock scenario involving Iran, corn prices can respond through multiple linked channels— most importantly via energy/oil shocks and knock-on effects to fertilizer and shipping. EIA and IEA both emphasize the Strait of Hormuz as a critical chokepoint, with flows on the order of ~20 million barrels/day and limited spare bypass capacity—conditions that can amplify global oil price risk premia if the strait is threatened.<sup>4</sup> Higher energy can strengthen corn via biofuel economics and higher farm input costs, while also weakening corn through risk-off macro tightening and demand destruction; net outcomes are scenario-dependent.

US corn supply and demand fundamentals and recent USDA and

## CME indicators

USDA’s key “corn market” release cycle includes monthly WASDE balance sheets, quarterly Grain Stocks, and (seasonally critical) acreage/planting intentions and final acreage/production revisions. CME’s corn ecosystem, meanwhile, centralizes price discovery and hedging liquidity, with futures and options activity often clustering around the same USDA release windows that update the fundamental narrative.<sup>5</sup>

## Balance-sheet thinking and what most moves the market

A disciplined corn market view usually decomposes price into (i) expectations for production (acres × trend yield ± weather-driven yield risk), (ii) the demand stack (feed/residual; ethanol/industrial; exports), and (iii) the implied ending stocks and stocks-to-use ratio, which often acts as a market-wide “tightness”

summary. USDA ERS frequently visualizes how use composition and stocks-to-use evolve over time, emphasizing that different end uses shift under different price and policy regimes.<sup>6</sup> A practical way to connect this to tradeable risk is to map each demand block to its dominant driver: Feed and residual demand is closely tied to livestock production economics and feed substitution across grains. Ethanol demand is tied to fuel policy and energy markets (and in practice to ethanol crush margins). Exports respond to global supply conditions, freight, currency, and competitiveness.

## Inventories and the “stock” shock channel

Quarterly inventory information matters because it “disciplines” balance-sheet expectations: futures spreads and flat price frequently react to surprises in reported stocks, because in a storable commodity, inventories are the buffer that absorbs production and demand shocks. USDA NASS provides regular visibility into corn stocks by quarter and marketing year, emphasizing how supply and stocks levels have varied across recent seasons.

## CME liquidity signals that matter to traders

CME positions corn as a benchmark grain market with high activity, pointing to average daily traded volume on the order of hundreds of thousands of contracts and open interest peaks in the million-contract range (liquidity that supports tight spreads, efficient execution, and scalable hedging).<sup>8</sup> From a microstructure perspective, two CME-published pieces are especially useful: CME’s published settlement procedures define when and how daily/final settlements are derived for ZC (important for basis traders, options traders, and “mark-to-market” P&L).<sup>9</sup> CME’s expiration/critical date tooling is essential for roll planning, delivery risk management, and avoiding accidental entry into the delivery process when running front-month exposure.<sup>10</sup>

How to trade corn futures on CME

## Contract specifications and mechanics

Corn futures are governed by the CBOT Rulebook. The core “economic contract” is: Contract unit: 5,000 bushels.<sup>11</sup>

Deliverable grade: No.<sup>2</sup> Yellow corn at par, with premiums/discounts for other approved grades per ruledefined differentials.<sup>11</sup> Listing months: trading is “regularly conducted” in September, December, March, May, July (at any moment, the exchange determines how many months are listed).<sup>11</sup>

Minimum tick: ¼ cent per bushel, explicitly stated as $12.50 per contract (¼¢ × 5,000 bu).<sup>11</sup> Termination of trading / last trade day rule: “No trades… after the business day preceding the 15th calendar day” of the delivery month (the practical “expiration” anchor that informs roll timing).<sup>11</sup> Delivery points and delivery system: the rulebook specifies shipping certificates, regular facilities, and location differentials tied to defined districts (Chicago and other delivery territories).<sup>11</sup>

## Margin, leverage, and what “margin” really is

CME uses performance bonds (margins) as good-faith deposits to ensure obligations can be met, with required amounts varying by product and volatility. CME explicitly notes that performance bond requirements vary according to product and market volatility, and provides education on how margins function.<sup>12</sup>

Two operational implications matter most for corn traders:

Margin is dynamic: you must treat margin as a risk control variable that can change, not a fixed cost-of-entry. CME issues margin/performance bond advisories as part of its risk management process.<sup>13</sup> Leverage cuts both ways: because daily mark-to-market can trigger intraday or overnight margin calls, position sizing must be anchored in volatility, not just in exchange minimums.

## Delivery and “avoiding accidental delivery”

Most financial-position traders exit or roll prior to the delivery period. CBOT rules make explicit what happens if you hold open contracts too long: contracts remaining open after last trade must be settled by delivery (with timing rules) or liquidated via permitted exchange mechanisms such as EFRP-type processes by specified deadlines.<sup>11</sup>

For a non-commercial trader, the practical rule is: treat the first notice/expiration window as a hard operational constraint and roll/exit earlier than required unless you are intentionally engaging with delivery economics.

## Roll strategies and spread frameworks

Corn is a classic “storage + seasonality + policy” commodity; rolling a position is not a clerical step—it is part of the strategy.

A calendar-based roll policy (systematic): roll a fixed number of business days before key dates (often well ahead of the expiring contract’s termination-of-trading rule), using the CME expiration calendar to avoid surprises.<sup>14</sup>

A liquidity-based roll policy: roll when volume and open interest have clearly migrated to the next active month (commonly Dec, then Mar, etc.), minimizing slippage.

Many commercial and relative-value traders express views via:

Calendar spreads: old-crop/new-crop (e.g., Jul/Dec) or carry spreads (nearby vs deferred), which embed storage/carry economics, inventory tightness, and delivery optionality. Inter-commodity spreads: corn vs wheat vs soybeans, reflecting acreage competition and feed substitution (useful when the macro driver is “row-crop complex” rather than corn-specific).

## Hedging vs speculation

Hedging seeks to reduce cash-market risk (e.g., growers locking in a forward price; feed users locking in input cost). Speculation seeks to profit from price moves—directional (outright long/short), relative value (spreads), or volatility (options).

A key operational difference: hedgers often care about basis and local cash pricing, while speculators often care about futures curve dynamics, event risk, and liquidity/volatility conditions—especially around USDA releases and major weather windows.

Common strategy families, timeframes, and liquidity considerations Common timeframes:

Intraday to days: event-driven (USDA releases, surprise geopolitical headlines, energy shocks), technical breakouts, liquidity/flow signals.

Weeks to months: seasonal patterns (planting, pollination, harvest), carry/stock dynamics via spreads, and macro regime shifts.

Liquidity considerations include:

Which month you trade: often the most active contract months provide tighter spreads and better execution, while “off months” can gap more during shocks.

Bid/ask and slippage: even in a liquid contract, spreads widen during reports or sudden geopolitical headlines, so stop orders can fill at worse-than-expected prices.

## Risk management

Position sizing: anchor size to a volatility budget and the contract’s tick value ($12.50/tick) and $/cent move ($50 per 1¢/bu move per contract). Tick economics are explicit in CBOT rules (¼¢ tick = $12.50).<sup>11</sup> Stop-loss: in grains, stops should explicitly account for report gaps. Consider “time stops” and “event stops” (flatten ahead of scheduled USDA releases, then re-enter post-report) if you cannot tolerate gap risk. Correlation and cross-market risk:

Energy linkage: corn can co-move with energy through ethanol economics and macro inflation channels; historical research has documented periods where corn and crude oil indices rose together in the biofuel era.<sup>15</sup>

Input-cost linkage: fertilizer volatility directly affects corn production economics; USDA ERS highlights recent fertilizer price volatility and notes fertilizer’s importance in corn operating costs.<sup>16</sup>

Nonfood uses of corn and demand drivers

## Ethanol and biofuels

Fuel ethanol is a defining structural demand component for US corn. A commonly cited conversion benchmark is that one bushel of corn can produce about 2.8 gallons of ethanol, alongside livestock feed co-products (distillers grains) and corn oil.<sup>17</sup>

Demand drivers for corn ethanol typically include gasoline consumption/blending economics, renewable fuel policy, and the relative pricing of ethanol vs gasoline and corn. Because ethanol is intertwined with energy markets, energy shocks can transmit into corn through ethanol margins and through the broader “inflation + input cost” channel.

## Animal feed and feed-system linkages

Corn is a core energy feed grain for livestock. Feed demand is not purely “nonfood,” because it is an input into meat, dairy, and eggs, but it is distinct from direct human food demand. Feed demand tends to be more stable than speculative export demand, but it is sensitive to livestock margins, substitution with other grains, and macro demand conditions.

## Industrial starches and sweeteners

Corn refining produces starches, syrups, and sweeteners (including HFCS) used across food manufacturing and industrial applications. While this category is typically smaller than the combined feed + ethanol blocks, it can be relatively “sticky” and consumer-demand linked.

## Bioplastics, pharmaceuticals, and emerging uses

Corn-derived sugars and starches can be used as feedstocks for bioplastics (for example, fermentationderived biopolymers) and as inputs into pharmaceutical/medical products (e.g., dextrose solutions, excipients). These segments are generally smaller in volume than ethanol/feed but can grow through policy, sustainability-driven procurement, and innovation.

## Fertilizer as an indirect “nonfood” driver of corn supply

Even when fertilizer is not a “use” of corn, it is a primary driver of corn’s marginal cost and therefore its supply response. USDA ERS documents that nitrogen fertilizer prices (including anhydrous ammonia and urea) were volatile in 2021–2024 and provides context that fertilizer represented a large share of operating costs for corn in recent years.<sup>16</sup>

## Scenario analysis: armed conflict involving Iran and potential corn price impacts

This section is a structured scenario framework—not a prediction. Probabilities are subjective “base-rate” weights intended to support risk management and trade planning rather than forecasting.

### Impact-channel map

```mermaid
flowchart LR

A[Iran conflict escalation] --> B[Energy shock: crude oil & refined fuels]
A --> C[Risk premia & volatility]

A --> D[Shipping disruption & insurance]

A --> E[Fertilizer cost & availability shock]

A --> F[Macro shock: inflation, rates, growth]

B --> B1[Ethanol blending economics / margins]

B --> B2[Farm input costs: diesel, drying, transport]

D --> D1[Higher freight; port congestion; rerouting]

E --> E1[Higher N costs: urea/ammonia]

F --> F1[USD strength, risk-off flows]

F --> F2[Demand destruction: feed, exports]

B1 --> G[Corn demand shock]

B2 --> H[Corn supply cost shock]

D1 --> I[Export competitiveness shock]

E1 --> H

C --> J[Futures curve shifts; margin changes]

G --> K[Corn futures price response]

H --> K

I --> K

J --> K
```

## Key “transmission facts” to anchor the scenario

Energy chokepoint risk: EIA reports that in 2024, oil flows through the Strait of Hormuz averaged roughly 20 million b/d, about 20% of global petroleum liquids consumption, with few alternative options if the strait is disrupted.<sup>18</sup> IEA similarly emphasizes the strait’s critical role and comparable flow magnitudes.<sup>19</sup> Broader chokepoint network: EIA’s “World Oil Transit Chokepoints” analysis provides a framework for understanding how disruptions at major routes (including Middle East passages and other maritime chokepoints) can propagate through freight and energy pricing.<sup>20</sup> Fertilizer energy intensity: IEA estimates global ammonia production consumes around 2% of total final energy and notes a substantial share of energy input is feedstock, with the remainder largely process energy.<sup>21</sup> Because ammonia is a primary precursor for nitrogen fertilizers, energy shocks can translate into fertilizer shocks.<sup>22</sup>

## Scenario set with probabilities and directional sensitivities

Baseline reference: the scenarios below describe incremental pressure on corn relative to the pre-shock path implied by current expectations (as reflected in USDA balance sheets and market pricing).<sup>23</sup> Short-term horizon: days to weeks

Contained conflict with risk premium but no sustained transit disruption (probability 55%): oil risk premium rises but physical flows remain largely intact. Corn reaction is dominated by “headline beta” (risk-on commodity bid) vs “risk-off USD/rates” (pressure on exports). Expect higher implied volatility and wider bid/ ask around headlines rather than a clean trend. The mechanism is largely financial (risk premia), not yet supply constrained.<sup>24</sup>

Sustained threat/partial disruption of Hormuz transit (probability 30%): higher and more persistent energy prices raise farm input costs and can improve ethanol’s relative value in fuel blends depending on refined product dynamics. Corn may rally with energy-linked ag commodities as a basket, and volatility rises meaningfully.<sup>25</sup>

Severe disruption / near-closure conditions (probability 15%): outsized oil spikes, extreme volatility, and large freight/insurance disruptions. Corn can spike on inflation/biofuel/input-cost channels, but recessionrisk expectations can later cap the rally if demand destruction dominates.<sup>26</sup> Medium-term horizon: months

In medium horizons, fertilizer becomes the key tail: if energy-driven ammonia/urea costs remain elevated into the next cropping decision window, producers may alter application rates or marginal acreage decisions, potentially impacting yields and future supply (especially if weather is also adverse). The relevance of energy cost to ammonia is directly highlighted in IEA/FAO discussions of ammonia’s energy requirements and pathways.<sup>27</sup>

Medium-term outcomes are thus highly sensitive to:

## How long energy stays “high” (weeks vs quarters).<sup>28</sup>

Whether fertilizer prices re-spike (USDA ERS documents fertilizer volatility and its cost importance).<sup>16</sup> Macro policy reaction (rates, USD), which can tighten financial conditions and weigh on feed/export demand even as costs push upward.

Long-term horizon: year and beyond

Longer-run impacts are dominated by structural adjustments:

Biofuel policy and infrastructure: if energy security concerns accelerate alternative fuels or change blending economics, ethanol-linked corn demand could shift.

Agronomic/technology adaptation: higher fertilizer volatility can accelerate nutrient efficiency, precision ag, and rotation adjustments, potentially lowering corn’s nitrogen intensity at the margin (a structural supplyside adaptation). Trade reconfiguration: persistent geopolitical risk can change trade routes, freight premia, and import diversification, influencing US export competitiveness on a multi-year view.

## Trading implications and actionable strategies by scenario

This is an educational strategy playbook, not investment advice. Use sizing, margin, and risk controls consistent with your own constraints, and verify current exchange/broker specifications and margin requirements before trading.<sup>29</sup>

Strategy table: scenario playbook and hedges

Scenario

Contained conflict (risk premium, limited physical disruption)

Sustained threat / partial disruption

Severe disruption / near-closure risk

What to expect in markets

Futures approach

Options approach

Cross-hedges & monitoring indicators

Volatility spikes on headlines; trend may be choppy

Consider reduced size directional trades; prefer spreads to dampen flat-price risk; avoid holding max size through headline windows

Short-dated straddles/ strangles only if you can manage gamma and gap risk; otherwise defined-risk call spreads/put spreads

Monitor: Hormuz risk headlines and

EIA chokepoint analysis; corn implied vol (CVOL);

USDA report calendar 30

Higher energy; potential

“commodity beta” bid; higher costs

Long corn or long deferred vs short nearby depending on carry/tightness; consider old/new crop spreads if supply shock risk is forward-looking

Call spreads to control premium; risk reversals

(long call/short put) only with high risk tolerance and robust margin plan

Monitor: oil flows and transit chokepoints (EIA/

IEA), fertilizer prices (ERS), ethanol/corn linkage 31

Extreme vol, possible limit moves; macro recession risk later

Prefer optionsdefined risk over large futures; if futures used, keep size small and use hard risk limits

Long volatility structures (calls, call spreads, or straddles)

depending on skew; consider staged entries

Monitor:

emergency policy actions, shipping/ freight stress, implied vol, margin advisories 32

## Concrete “how-to” tactics tied to corn contract mechanics

Directional futures entries: because CBOT corn’s tick size is ¼¢/bu ($12.50), a disciplined approach is to define risk in cents per bushel, convert to $/contract, then scale contracts so worst-case loss fits your risk budget.<sup>11</sup>

Calendar spread focus during geopolitical volatility: spreads can reduce outright price exposure and focus on inventory/carry expectations. Corn’s standardized listed months make spreads a natural strategy family (e.g., Sep/Dec; Dec/Mar; Jul/Dec old/new crop), and they are often less “headline whippy” than outright flat price.

Event risk management around expiration/roll: use CME’s rule-defined termination-of-trading timing (business day preceding the 15th calendar day) and the CME expiration tooling to set hard operational rules for exit/roll and to prevent unintended delivery exposure.<sup>14</sup>

## Monitoring dashboard: indicators to watch

Energy transit risk: EIA’s Strait of Hormuz analysis and world chokepoint framework for escalation context and crude flow importance.<sup>33</sup>

Fertilizer cost pressure: USDA ERS fertilizer price monitoring and cost-share context for corn profitability and supply response.<sup>16</sup>

Corn-energy co-movement regime: historical evidence that corn and crude oil indices have co-moved in certain periods, supporting the “energy transmits into corn” thesis—mainly through biofuel economics and broad commodity inflation regimes.<sup>15</sup>

Contract mechanics risk: CBOT Corn futures rules on tick size, listing months, and termination of trading.<sup>11</sup>

Volatility regime: CME’s corn volatility tools and settlement procedures, which matter both for option pricing and for daily mark-to-market P&L.<sup>34</sup>

USDA release shocks: WASDE and Grain Stocks are repeatedly highlighted as key market-moving reports.<sup>35</sup>

Tables requested

CME corn futures contract specs

Attribute

CBOT Corn futures (ZC)

Source

Contract unit

5,000 bushels

Minimum tick

¼¢/bu

$12.50 per contract

Regular listing months

Sep, Dec, Mar, May, Jul

Termination of trading

No trades after business day preceding 15th calendar day of delivery month

## Settlement/delivery

Deliverable; shipping certificate framework with delivery points and location differentials

Tick value

Strategy comparison

Strategy

Strengths

Weaknesses / common failure modes

Best-use context

Outright long/ short futures

Simple, liquid, direct exposure

Gap risk around reports/ headlines; leverage/margin calls

Strong conviction directional view; tight risk control

Calendar spreads

Dampens outright volatility; expresses carry/tightness

Can move “counterintuitively”

in shocks; requires curve literacy

Inventory/carry views; seasonal positioning

Strategy

Strengths

Weaknesses / common failure modes

Best-use context

Options (calls/ puts; spreads)

Defined-risk structures; volatility expression

Premium decay; implied vol can be expensive in crises

High-uncertainty scenarios; event risk windows

Reduces gap exposure

Can miss large moves; requires re-entry plan

Smaller accounts; low tolerance for report shocks

“Flatten before

USDA” event discipline

## Nonfood use “share” framework

Because corn use categories are defined in USDA balance sheets, the cleanest way to quantify “market share” is to use USDA’s categories (feed & residual; ethanol/industrial; exports, etc.) for the current marketing year. The conceptual map below reflects the standard decomposition that traders use when translating USDA balance sheets into a demand story.

| Nonfood / non-direct-humanfood channel | How it shows up in market | Key demand driver |
| --- | --- | --- |
| Ethanol + co-products | Industrial demand; energylinked | Gasoline/ethanol economics, policy, energy shocks <sup>37</sup> |
| Animal feed | Feed & residual use | Livestock margins, substitution across grains |
| Fertilizer cost (supply-side) | Affects future supply via cost and yield | Natural gas/ammonia energy intensity <sup>38</sup> |
| Industrial starch/sweeteners | Food + industrial manufacturing inputs | Consumer demand, manufacturing trends |
| Emerging materials (bioplastics) | Small today; innovationdriven | Sustainability policy, packaging shifts |

## Prioritized sources

USDA World Agricultural Supply and Demand Estimates (WASDE) reports and datasets.<sup>39</sup> USDA ERS Feed Outlook (contextual analysis; charts on corn use and stocks-to-use).<sup>40</sup> USDA NASS Grain Stocks and corn stocks visualizations.<sup>41</sup>

CME Group CBOT Rulebook, Chapter<sup>10</sup> Corn Futures (contract specs, tick, listing months, expiration/ delivery rules).<sup>11</sup>

CME Group market resources (corn liquidity framing; calendar/expiration tools; settlement procedures).<sup>42</sup> U.S. EIA: Strait of Hormuz and world oil transit chokepoints (energy shock transmission).<sup>33</sup> International Energy Agency: Strait of Hormuz overview and ammonia technology roadmap (fertilizer energy linkage).<sup>43</sup>

USDA ERS Charts of Note: fertilizer price volatility and cost importance.<sup>16</sup>

Corn–oil co-movement evidence (historical indices visualization).<sup>15</sup> Corn-to-ethanol conversion benchmarks (2.8 gallons/bushel and co-products).

https://www.usda.gov/oce/commodity/wasde/wasde0326.pdf https://www.usda.gov/oce/commodity/wasde/wasde0326.pdf https://www.cmegroup.com/rulebook/CBOT/I/10.pdf https://www.cmegroup.com/rulebook/CBOT/I/10.pdf https://www.agmrc.org/commodities-products/renewable-energy/ethanol https://www.agmrc.org/commodities-products/renewable-energy/ethanol 4 https://www.eia.gov/todayinenergy/detail.php?id=65504 https://www.eia.gov/todayinenergy/detail.php?id=65504 https://www.usda.gov/about-usda/general-information/staff-offices/office-chief-economist/commoditymarkets/wasde-report 5 https://www.usda.gov/about-usda/general-information/staff-offices/office-chief-economist/commodity-markets/wasde-report 6 https://ers.usda.gov/sites/default/files/_laserfiche/outlooks/113683/FDS-26A.pdf?v=48043 https://ers.usda.gov/sites/default/files/_laserfiche/outlooks/113683/FDS-26A.pdf?v=48043 7 https://www.nass.usda.gov/Charts_and_Maps/Field_Crops/cornstks.php https://www.nass.usda.gov/Charts_and_Maps/Field_Crops/cornstks.php 8 https://www.cmegroup.com/markets/agriculture/grains/corn.margins.html https://www.cmegroup.com/markets/agriculture/grains/corn.margins.html 9 https://cmegroupclientsite.atlassian.net/wiki/spaces/EPICSANDBOX/pages/457090243/Corn https://cmegroupclientsite.atlassian.net/wiki/spaces/EPICSANDBOX/pages/457090243/Corn 10 https://www.cmegroup.com/tools-information/calendars/expiration-calendar.html https://www.cmegroup.com/tools-information/calendars/expiration-calendar.html 12 https://www.cmegroup.com/solutions/risk-management/performance-bonds-margins.html https://www.cmegroup.com/solutions/risk-management/performance-bonds-margins.html 13 https://www.cftc.gov/media/10226/AAC121423presentation_SuzanneSprague/download https://www.cftc.gov/media/10226/AAC121423presentation_SuzanneSprague/download https://www.researchgate.net/figure/Indices-of-Vegetable-Oil-Corn-and-Crude-OilPrices_fig18_23510638 15 https://www.researchgate.net/figure/Indices-of-Vegetable-Oil-Corn-and-Crude-Oil-Prices_fig18_23510638 16 https://www.ers.usda.gov/data-products/charts-of-note/chart-detail?chartId=111221 https://www.ers.usda.gov/data-products/charts-of-note/chart-detail?chartId=111221 19 https://www.iea.org/about/oil-security-and-emergency-response/strait-of-hormuz https://www.iea.org/about/oil-security-and-emergency-response/strait-of-hormuz 20 https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints 21 https://www.iea.org/reports/ammonia-technology-roadmap/executive-summary https://www.iea.org/reports/ammonia-technology-roadmap/executive-summary

22 https://openknowledge.fao.org/server/api/core/bitstreams/8ca92ed9-4991-42c3-99ad-b6127c76c926/ content https://openknowledge.fao.org/server/api/core/bitstreams/8ca92ed9-4991-42c3-99ad-b6127c76c926/content 41 https://www.nass.usda.gov/Publications/Todays_Reports/reports/grst0126.pdf https://www.nass.usda.gov/Publications/Todays_Reports/reports/grst0126.pdf 42 https://www.cmegroup.com/markets/agriculture/grains/corn.contractSpecs.html https://www.cmegroup.com/markets/agriculture/grains/corn.contractSpecs.html
