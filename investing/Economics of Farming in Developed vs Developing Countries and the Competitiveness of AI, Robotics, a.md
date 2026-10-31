# Economics of Farming in Developed vs Developing Countries and the Competitiveness of AI, Robotics, a

Economics of Farming in Developed vs Developing

Countries and the Competitiveness of AI, Robotics, and Controlled-Environment Agriculture

## Executive summary

Conventional (open-field) agriculture in developed economies tends to be capital- and input-intensive (machinery, fertilizer/chemicals, paid services) and often carries a large implicit or explicit land cost (cash rent or opportunity cost), while developing-economy smallholder systems are typically more laborintensive and operate under tighter capital constraints, with lower cash wages but often weaker infrastructure (cold chain, logistics, reliable power).<sup>1</sup>

For field crops in a developed setting, land and nonland overhead can be a large share of economic cost. One concrete, well-documented benchmark is Illinois grain farming (2024): total corn cost $5.20/bushel with cost shares 46% cash costs, 31% other nonland costs, 23% land costs; soybeans $12.90/bushel with 33% cash costs, 37% other nonland costs, 31% land costs.<sup>2</sup> These cost structures are precisely the “problem” that precision ag, autonomy, and input-optimization target: reducing paid labor, chemical use, fuel, and machinery hours per acre while improving yield stability.<sup>3</sup> Controlled-environment agriculture (CEA) changes the cost equation by trading land and biological risk for energy and capital. In a peer-reviewed Washington State case study comparing open-field tomatoes to high-tech greenhouse tomatoes, the greenhouse achieved ~6.4× yield per area (about 60–72 kg/m² vs 10.6 kg/m²) but with dramatically higher energy and emissions per kg: ~231× energy footprint and ~18× GHG footprint per kg, and a modeled production cost roughly $0.90–$1.06/kg vs $0.06/kg for open-field (2018$).<sup>4</sup> This illustrates a central theme: CEA can be “more productive per land,” yet still “more expensive per kg” unless it reliably earns a price premium (quality, seasonality, supply assurance) or benefits from unusually low-cost/low-carbon power and heat integration.<sup>4</sup> For leafy greens, indoor vertical farms can deliver enormous land productivity but are commonly constrained by electricity. A recent LCA comparison (open-field vs indoor vertical lettuce) reports yield around 97.3 kg/m² (vertical) versus 3.9 kg/m² (open-field), with energy ~72.4 MJ/kg vs 0.65 MJ/kg, and climate impact 0.93 kg CO₂e/kg vs 0.58 kg CO₂e/kg (values depend materially on the electricity mix and system boundary).<sup>5</sup> Industry-facing benchmarking work similarly finds current vertical farms at roughly 10–18 kWh/kg of energy use for “basic” operations, while “theoretical best” is estimated at ~3.1–7.4 kWh/ kg, implying headroom but also a hard physics-and-thermodynamics floor.<sup>6</sup> A 5–10 year view: the “most investable” theme is less “vertical-farm operators will commoditize calories” and more “automation + sensing + decision intelligence will keep shifting agriculture’s cost base from labor and chemicals toward capital and software,” while greenhouses/CEA expand selectively where land/water/ pesticide constraints and logistics economics support a sustained premium. Global robotics diffusion is still rising (industrial robot installations reported at 542,000 in 2024, more than double 10 years earlier, per IFR), reinforcing the notion that robotics costs and capability improve with scale, tooling, and supply chains— even if agricultural robots remain harder than factories.<sup>7</sup>

A practical trading posture consistent with the economics: overweight “picks-and-shovels” (precision ag machinery, automation components, greenhouse infrastructure, robotics/AI toolchains) and underweight high-leverage, high-energy-cost vertical farm operators, which have repeatedly been stress-tested by power prices and financing conditions (e.g., vertical-farm bankruptcies and shutdowns in 2023–2025, including Plenty’s filing).<sup>8</sup>

Cost structure fundamentals in developed versus developing agriculture

What “cost” means in farming and why comparisons are tricky

Farm cost comparisons are often distorted unless you separate:

Real cash outlays (seed, fertilizer, chemicals, hired labor, fuel, repairs, custom services), which drive shortrun “can I plant this year?” decisions. Economic costs (cash + opportunity costs of owned land and unpaid family labor + capital recovery), which drive long-run viability and investment. USDA’s commodity cost-and-return framework explicitly treats costs as “historical accounts” based on producer-incurred costs and reports for the U.S. and major regions across many commodities.<sup>9</sup>

A developed-country farm can “look expensive” because it prices capital and land at market opportunity cost; a developing-country smallholder may have low cash wages and partially unpriced family labor, but may face high implicit costs through yield volatility, post-harvest losses, lack of cold chain, and expensive credit.<sup>10</sup>

Regional factor prices that most determine “high-tech versus labor-intensive” competition

The competition between labor-intensive methods and high-tech is governed by a small set of “factor prices” and constraints:

Labor. A U.S. benchmark for crop/nursery/greenhouse labor is the BLS estimate for “Farmworkers and laborers, crop, nursery, and greenhouse,” with a mean wage around $16.81/hour (May 2023).<sup>11</sup> In India, a policy-relevant wage floor in rural areas is the statutory MGNREGA unskilled wage rate, which in FY2025–26 varies by state/UT from ₹241/day to ₹400/day (effective April 1, 2025, per Gazette notification).<sup>12</sup>

In Nigeria, the national monthly minimum wage has been reported at ₦70,000/month following 2024 updates (legal commentary and wage references vary; treat as a floor, not a typical agricultural day wage).<sup>13</sup>

Land. In the U.S., USDA-NASS reported cropland value averaging $5,830/acre in 2025 and farm real estate value $4,350/acre.<sup>14</sup>

For the EU, Eurostat reports average arable land price ~€15,224/ha in 2024 and average rental price of €295/ha for arable land and permanent grassland.<sup>15</sup>

(Developing-country land markets are less standardized; peri-urban land can be expensive even where rural land is cheap, which is precisely where “no-land” CEA tries to operate.) Electricity. Vertical and high-tech greenhouse systems are structurally sensitive to power prices. As one U.S. reference point, the U.S. industrial retail electricity price is commonly around $0.085/kWh (varies by state and month).<sup>16</sup>

Carbon intensity of power. Indoor farms’ climate footprint is often dominated by electricity. The EIA estimates U.S. electricity generation emitted about 0.81 lb CO₂/kWh in 2023 (~0.37 kg/kWh).<sup>17</sup> Nigeria’s electricity carbon intensity has been estimated around 383 gCO₂e/kWh (dataset methodology differs across sources).<sup>18</sup>

## A concrete developed-country open-field cost anatomy

Illinois grain farming illustrates how developed-country economics distribute costs across categories: Corn (2024): total corn cost $1,221/acre; cost shares 46% cash costs, 31% other nonland, 23% land, and average yield 235 bu/acre, yielding total cost $5.20/bu.<sup>2</sup>

Soybeans (2024): total soybean cost $903/acre; cost shares 33% variable cash, 37% other nonland, 31% land, yield 70 bu/acre, total cost $12.90/bu.<sup>2</sup>

These patterns imply: in high-wage regions, labor-saving technology has leverage, but land and capital costs remain decisive, and crop margins can still be negative when commodity prices fall.<sup>19</sup>

## Productivity, yields, and scale effects across farming systems

Land productivity: open-field versus high-tech greenhouse versus vertical A peer-reviewed simulation-based comparison for Washington State tomatoes provides unusually clean “apples-to-apples” metrics (yield, water, energy, GHG, and modeled costs):

System (tomato, WA case study)

Yield

(kg/m²)

Water footprint (L/ kg)

Energy footprint (MJ/ kg)

GHG footprint

(kg CO₂e/kg)

Production cost

($/kg, 2018$)

Open-field

10.6 ±

1.<sup>3</sup>

46.6 ± 6

0.05 ± 0.<sup>01</sup>

0.05 ± 0.002

0.06 ± 0.<sup>01</sup>

High-tech greenhouse (range across sites)

60.2–

71.<sup>6</sup>

31.6–37.<sup>8</sup>

10.96–12.<sup>51</sup>

0.86–0.<sup>96</sup>

0.90–1.<sup>06</sup>

Interpretation: greenhouses can be order-of-magnitude more land productive while still costing ~15× more per kg in this case study. That gap must be closed by (a) higher realized prices (quality/season), (b) materially lower energy prices and emissions, (c) better capex utilization, and/or (d) operational excellence and automation.<sup>4</sup>

For leafy greens, published LCA comparisons show vertical systems can achieve extremely high land productivity but at a very large energy intensity:

System (lettuce, LCA comparison)

Yield

(kg/m²)

Energy

(MJ/kg)

Water (L/ kg)

Land use

(m²·year per kg)

Climate impact

(kg CO₂e/kg)

Open-field

3.<sup>9</sup>

0.<sup>65</sup>

11.<sup>2</sup>

0.<sup>26</sup>

0.<sup>58</sup>

Indoor vertical

97.<sup>3</sup>

72.<sup>4</sup>

3.<sup>5</sup>

0.<sup>01</sup>

0.<sup>93</sup>

Two caveats matter for decision-making: (1) the climate result depends strongly on the assumed electricity mix and upstream boundary; (2) “kg/m²” in vertical farming depends on how “area” is defined (floor footprint vs stacked growing area).<sup>5</sup>

Scale effects: why “bigger is cheaper” holds differently in each system Open-field mechanized farming typically experiences classic scale economies (fixed machinery and management overhead spread over more acres, better utilization, purchasing power). USDA’s long-run costand-return system and farm management literature repeatedly show structural change toward fewer, larger operations in many crops and livestock segments, consistent with scale advantages (though not universal).<sup>20</sup>

High-tech greenhouses have strong scale effects because capex-heavy systems (glass, heating, supplemental lighting, fertigation) benefit from standardization, purchasing, and continuous operation; but their scale is bounded by (a) proximity to market, (b) logistics and labor availability, and (c) grid capacity/ heat supply.

Vertical farms also have scale effects, but with a twist: shipping “local freshness” is part of the value proposition, so scaling beyond a metro region can destroy the premium. The industry’s repeated restructuring and bankruptcies (e.g., Plenty’s 2025 filing) highlight how unforgiving fixed costs and power costs are when scale is not paired with long-term offtake and low-cost energy.<sup>21</sup>

AI, robotics, and technology cost trajectories in agriculture and CEA What AI/robotics actually change in the cost stack

AI/robotics primarily target four line items:

Labor substitution and task redesign (autonomous equipment, automated harvesting/packing, reduced seasonal labor risk). FAO reviews note autonomous crop robots can save labor and improve timing/ precision, and a review of cases found economic feasibility “in certain circumstances” for tasks like harvesting, seeding, and weeding.<sup>22</sup>

Input efficiency (fertilizer, pesticides, water) via sensing, variable-rate application, and targeted weeding/ spraying.

Yield stability (better decisions under weather variability; earlier detection of disease/pests). Utilization of capital (autonomous machines can run longer hours; greenhouse automation can increase crop cycles/year).

These are powerful in open-field contexts because even small percentage reductions apply to vast acreage and total global production.

Technology trajectories that matter most for indoor and greenhouse CEA LED lighting efficacy. A practical 2024 benchmark from Michigan State University shows horticultural LED fixtures on the DLC qualified list with PAR efficacies roughly ~2.4 to ~3.2 μmol/J, compared with highpressure sodium (HPS) examples around 0.94 μmol/J (magnetic ballast) and 1.70 μmol/J (double-ended HPS with electronic ballast). The same piece notes the DLC horticultural qualified product count grew from <100 (early 2020) to ~1,500 (early 2024), implying rapid product iteration and market depth.<sup>23</sup> Energy benchmarks for vertical farms. Benchmarking work estimates current vertical farms at ~10–18 kWh/ kg for “basic” operations, while theoretical best performance is ~3.1–7.4 kWh/kg, implying a large but bounded efficiency runway.<sup>6</sup>

Robotics diffusion and learning curves. While agricultural robots face harsher environments and biological variability, the broader robotics ecosystem is scaling. IFR reports global industrial robot installations of 542,000 in 2024, more than double a decade earlier, and provides installation and forecast datasets— important because actuator, sensor, and supply-chain scale often spill over into adjacent domains like agriculture.<sup>7</sup>

## Why “developed vs developing” matters for high-tech adoption

High-tech systems need (a) reliable power, (b) affordable capital, (c) skilled operators/maintenance, and (d) markets that pay for quality or reliability.

Developed markets usually have higher wages (which makes automation more attractive), but also higher compliance burdens and sometimes higher land rents, pushing producers toward capital-intensive yield and labor productivity.<sup>24</sup>

Developing markets have lower cash wages (making labor substitution less valuable), but face higher postharvest losses and weaker cold chains, which can make “produce grown near demand, with predictable quality” economically valuable—if energy and financing are available. Globally, FAO reports ~13.2% of food is lost between harvest and retail, and additional waste occurs at retail/food service/households.<sup>25</sup>

Quantitative breakeven and sensitivity analysis

## A transparent “bottom-up” cost model for vertical leafy greens

Because many vertical-farm operators do not publish standardized cost accounts, the most rigorous way to compare is to build a parametric model and stress test it. Below is a stylized vertical lettuce cost model (USD/kg), calibrated to be consistent with published energy ranges and realistic capex/labor magnitudes. Energy intensity is anchored to the 10–18 kWh/kg benchmark range.<sup>26</sup> Assumed baseline (2026) for a developed-market vertical farm: - Electricity use: 12 kWh/kg (within benchmark range).<sup>6</sup>

- Electricity price: $0.10/kWh (illustrative; regional variation is large; U.S. industrial benchmarks are often ~8– 9¢/kWh).<sup>16</sup>

- Labor: 0.03 labor-hours/kg (≈1.8 minutes/kg) at $20/hour (wage proxy). 11 - Capex: $800 per m² of growing area, amortized over 12 years at 8% discount rate (stylized). - Yield: 80 kg per m² of growing area per year (stylized; consistent with high multi-cycle production). - Other inputs + packaging + consumables: $0.40/kg (stylized).

- Local distribution: $0.20/kg (stylized).

This yields the following modeled 2026 cost stack:

Cost component

Modeled 2026 ($/ kg)

Key driver

Annualized capex + maintenance

1.<sup>63</sup>

Capex per m², financing, utilization

Building/space (lease equivalent)

0.<sup>23</sup>

Urban/industrial rents, stacking factor

Electricity

1.20 kWh/kg × $/kWh

Direct labor

0.60 minutes/kg × wage

Inputs/consumables

0.40 seeds, nutrients, packaging, water treatment

Logistics

0.20 local delivery, cold chain

Total

4.<sup>26</sup>

## Electricity + capital dominate

(Arithmetic shown for transparency; this is a scenario model, not a claim that any specific operator has this exact cost.)

## Five- and ten-year scenarios for vertical leafy greens

To represent plausible technology/cost movement, this scenario set assumes improvements in (a) energy efficiency (LED + HVAC optimization), (b) automation/AI reducing labor minutes/kg, and (c) capex standardization, while allowing wages to rise.

These “improvement directions” are consistent with observed LED performance dispersion and ongoing product evolution (2.4–3.2 μmol/J for modern horticulture fixtures) and with the existence of a theoretical lower bound on vertical-farm kWh/kg.<sup>27</sup>

Modeled total costs ($/kg):

Scenario

2026

2031

2036

Optimistic

4.<sup>26</sup>

3.<sup>48</sup>

2.<sup>77</sup>

Base

4.<sup>26</sup>

3.<sup>77</sup>

3.<sup>25</sup>

Pessimistic

4.<sup>26</sup>

4.<sup>29</sup>

4.<sup>26</sup>

Key takeaway: even with meaningful learning, a “typical” developed-market vertical leafy-green system remains in the ~$2.8–$4.3/kg cost band in this stylized model—meaning it competes only where wholesale/ contract pricing plus reduction in shrink/spoilage supports that level, or where electricity and financing are unusually favorable.

## Sensitivity analysis: the drivers that matter most

A simple one-at-a-time “tornado” shows which variables move cost the most in the 2026 baseline model: Cost at low ($/kg)

Cost at high ($/kg)

Range impact ($/kg)

3.<sup>66</sup>

4.<sup>86</sup>

1.<sup>20</sup>

Electricity is structurally large in vertical farms

Yield/utilization (60 →

100 kg/m²·yr)

4.<sup>88</sup>

3.<sup>89</sup>

0.<sup>99</sup>

Fixed costs dilute with throughput

Capex ($600 → $1,000 per m²)

3.<sup>85</sup>

4.<sup>67</sup>

0.<sup>81</sup>

Financing + depreciation dominate cash burn risk

4.<sup>06</sup>

4.<sup>66</sup>

0.<sup>60</sup>

Automation value rises with wages/turnover

Discount rate (6% →

12%)

4.<sup>13</sup>

4.<sup>55</sup>

0.<sup>42</sup>

“Cost of capital” is a hidden killer

Wage ($15 → $25/hr)

4.<sup>11</sup>

4.<sup>41</sup>

0.<sup>30</sup>

Less sensitive than energy/ capex in many cases

Parameter (low → high)

Electricity price ($0.<sup>05</sup>

→ $0.15/kWh)

Labor minutes/kg (0.<sup>02</sup>

→ 0.05 hr/kg)

## Why it matters

This ranking explains why vertical-farm outcomes have been so binary: operators can fail even with strong horticulture if power contracts and financing terms are unfavorable, while others can survive with a superior power/heat situation and long-term offtake.

Breakeven logic: why developing-country labor advantage often “wins” unless land/ quality/logistics dominate

If a low-wage region produces the same crop with much lower labor cost, high-tech must compensate via: higher yields per land (important mainly where land is binding), - lower losses (important where cold chain is weak), - higher quality/price premium, - or lower total cost through cheap power + cheap capital. But note the counterweight: in many developing contexts the cost of capital is often higher and power reliability lower, which hits CEA directly.

A useful “rule-of-thumb” derived from the energy benchmark: if a vertical farm uses ~12 kWh/kg (midrange of the 10–18 kWh/kg benchmark), then at a grid carbon intensity like the U.S. average (~0.37 kg CO₂/ kWh), electricity alone implies ~4.4 kg CO₂/kg of product if electricity dominates energy and no low-carbon procurement is used.<sup>28</sup> That is why many favorable LCAs for vertical farming effectively assume lowcarbon electricity or system-specific energy integration. 5 xychart-beta title "Stylized vertical leafy-greens cost trajectory (USD/kg)"

x-axis [2026, 2031, 2036]

y-axis "Cost ($/kg)" 2.0 --> 5.0 line "Optimistic" [4.26, 3.48, 2.77]

line "Base" [4.26, 3.77, 3.25]

line "Pessimistic" [4.26, 4.29, 4.26]

## Energy, carbon footprints, supply chains, crop suitability, and barriers

Energy and carbon: why “controlled environment” is often “controlled by electricity” High-tech greenhouse tomatoes vs open-field tomatoes (WA case study) show energy footprint rising from ~0.05 MJ/kg to ~11–12.5 MJ/kg and GHG footprint from ~0.05 kg CO₂e/kg to ~0.86–0.96 kg CO₂e/kg.<sup>4</sup> This is consistent with the intuition that greenhouses can shift “land constraint” into an “energy constraint.” Vertical lettuce case metrics show 72.4 MJ/kg energy for indoor production versus 0.65 MJ/kg open-field. Converting units (1 kWh = 3.6 MJ), 72.4 MJ/kg corresponds to roughly 20 kWh/kg, which is directionally consistent with the “10–18 kWh/kg” benchmarking range when system boundaries differ. 29 5

Because grid mixes differ, the same vertical farm can be: - carbon-heavy on fossil grids, - carbon-moderate on gas/hydro mixes, - carbon-competitive when backed by low-carbon PPAs or co-located renewables and heat recovery.

This is why “low-cost, low-carbon power + demand for local premium produce” is often the winning combination for CEA economics.

## Supply chain impacts: shrink, spoilage, and locality

Globally, FAO estimates ~13.2% of food is lost between harvest and retail, and additional waste occurs at retail/food service/households (referencing UNEP statistics).<sup>25</sup> These averages conceal much higher loss rates for perishables in contexts with weak cold chains—exactly where CEA proximity could create value by reducing time-to-shelf and variability.

However, vertical farms also introduce new supply-chain dependencies: spare parts, nutrient supply, trained operators, and uninterrupted power. In low-reliability grids, backup power and power-quality equipment can materially raise capex/opex.

## Crop types best suited to each method

Open-field remains structurally dominant for calorie and protein commodities (grains, oilseeds) because their market price per kg is too low to carry large electricity and capex loads, and because field photosynthesis is “free light.”

High-tech greenhouses (often with some supplemental lighting) are most suited to crops that have: - high value per kg, - strong seasonality premiums, - quality differentiation (taste, appearance), - and high sensitivity to pests/weather in open-field.

Tomatoes are a canonical example: greenhouse can deliver much higher yield per land but needs energy and capital discipline to compete on cost per kg.<sup>4</sup>

Indoor vertical farms are best suited to compact, fast-cycle crops where: - the product price is high enough, - consistent quality and pesticide-free claims matter, - and the production can be standardized for automation.

The industry’s focus on lettuce and leafy greens (and the availability of more reliable lettuce data noted even in academic modeling discussions) reflects this crop–process fit.<sup>30</sup>

## Regulatory and market barriers

Market structure and procurement: Large retailers often require consistent volume, strict food safety documentation, and pricing that can reset annually or quarterly. Vertical farms with high fixed costs are exposed to contract repricing risk.

Zoning/building/energy interconnection: Indoor farms can be limited by industrial zoning, water discharge rules, and grid interconnection capacity—especially as loads resemble small data centers. Financing and interest rates: High fixed-cost systems are disproportionately sensitive to discount rates (as the sensitivity table shows), making macro conditions a first-order driver of viability. Technology risk: Even if LEDs improve (2.4–3.2 μmol/J today across fixtures), operations must convert that into lower $/kg through better HVAC integration, better scheduling, and fewer downtime events.<sup>27</sup>

Sector shakeout evidence: Multiple vertical-farming firms have struggled under high operating costs; Plenty’s bankruptcy filing (2025) is one prominent marker, and broader industry coverage describes repeated failures and restructuring. 21 flowchart LR

A[Regional factor prices<br/>Labor • Land • Power • Capital] --> B[Farm production system choice]

B --> C[Open-field]

B --> D[High-tech greenhouse]

B --> E[Indoor vertical farm]

C --> C1[Low energy cost<br/>High weather/pest risk]

C --> C2[Scale economies in machinery]

D --> D1[High land productivity<br/>Sunlight + controls]

D --> D2[Energy for heat/light becomes binding]

E --> E1[Near-zero land constraint<br/>High kWh/kg]

E --> E2[Capex & power contracts critical]

E1 --> F[Delivered cost & quality to buyer]

D1 --> F

C1 --> F

Investment thesis and a concrete trading idea over five to ten years

## Thesis: where value likely accrues

The biggest addressable “cost pools” in agriculture are still in open-field and livestock supply chains, not in indoor leafy greens. Therefore, over 5–10 years, the most robust thesis is: Automation and decision intelligence will keep penetrating agriculture because developed-market labor scarcity/high wages raise the ROI of labor-saving tools, while environmental constraints push growers toward input efficiency and traceability. FAO’s review of digital automation and robotics emphasizes labor saving and precision benefits, while IFR data show the broader robotics ecosystem scaling rapidly.<sup>3</sup> CEA grows, but selectively. High-tech greenhouse systems can be economically compelling where they win on land productivity and seasonality/quality, but they must manage energy intensity (as shown in tomato comparisons).<sup>4</sup> Indoor vertical farms remain electricity- and capex-constrained; the sector has already seen a financing-driven shakeout, implying future winners are likely those with structural advantages (cheap clean power, superior automation, superior offtake terms).<sup>21</sup> “Picks and shovels” are generally more resilient than operators. Instead of betting on which farmer wins, invest in the enabling stack: machinery autonomy, sensors, industrial automation, greenhouse HVAC/ controls, and (in some portfolios) fertilizer/input firms whose economics are linked to ag cycles rather than to a single operational model. A diversified agribusiness ETF such as VanEck Agribusiness ETF (MOO) holds large, established names (e.g., Deere, Corteva, Nutrien) alongside other agrifood exposures; robotics/AI ETFs like BOTZ target broader automation beneficiaries.<sup>31</sup>

## A concrete trading idea

This is not personalized investment advice; it is a research-driven example of how one might express the thesis. (Use your own risk constraints and verify holdings, liquidity, taxes, and suitability.) Core idea: a “barbell” that is long enabling tech + diversified agribusiness, while avoiding (or hedging) the most power- and financing-sensitive vertical farm operators.

Instruments (liquid public markets) - Long agribusiness exposure: MOO (VanEck Agribusiness ETF) to capture equipment, seeds/traits, fertilizer, and processing. Example holdings lists show meaningful weights in names such as Bayer, Deere, Zoetis, Corteva, Nutrien, ADM (holdings change; verify). 32 - Long automation exposure: BOTZ (Global X Robotics & Artificial Intelligence ETF) for broad robotics/AI beneficiaries; the issuer describes the fund’s robotics & AI focus and provides fund information (AUM, expense ratio).<sup>33</sup>

A complementary (more diversified) robotics basket is ROBO; third-party holdings summaries show broad industrial and tech exposure (verify).<sup>34</sup>

Position sizing range (example, not tailored) - Conservative diversified portfolio: 2%–6% total thematic allocation split across MOO and BOTZ/ROBO (e.g., 1–3% each).

- Higher-risk thematic sleeve: up to ~10% combined only if you accept high volatility and tracking error relative to broad indices.

Timing and entry signals (what to monitor) - Power economics: regional industrial electricity prices and forward curves; vertical/greenhouse economics are highly power-sensitive (vertical benchmarks ~10–18 kWh/kg). 35 - Capex/financing: credit spreads and real rates (discount-rate sensitivity is material in capexheavy systems, as shown in the model). - Robotics adoption cycle: IFR installation trends and automation capex cycles; sustained industrial robotics growth supports the hardware/software ecosystem. 7 - Sector health: vertical-farm restructurings/bankruptcies as a “stress indicator” (e.g., Plenty’s 2025 bankruptcy) and whether survivors are signing long-term power + offtake contracts.<sup>21</sup> Risk factors - Commodity cycle risk: agribusiness and fertilizer-linked equities can be cyclical and sensitive to input price shocks and geopolitical disruptions. - Policy/regulatory risk: pesticide, water, and carbon policy can shift competitive balance quickly between regions and methods. - Technology disappointment: agricultural autonomy may diffuse slower than expected due to edge cases, liability, and agronomic complexity. - Energy shocks: power price spikes can crush indoor-farm margins in weeks. Exit and hedge logic - If the thesis is “automation + agribusiness,” a reasonable exit trigger is a structural break such as multi-year stagnation in robotics deployments, or a collapse in farm capex that is not cyclical but structural. - If using options: consider defined-risk structures (e.g., call spreads) rather than naked calls. - If holding exposure to CEA operators (directly or via suppliers), consider hedging with power exposure (where available) because electricity is a first-order margin driver in vertical farming.

In short: the economics suggest open-field automation and high-tech greenhouse efficiency are the higher-probability, scalable cost-reduction paths, while fully indoor vertical farming can be competitive mainly in high-value perishables and only when it solves its two binding constraints—power and capex financing—better than the median operator. 36 https://farmdoc.illinois.edu/assets/management/crop-budgets/FBM-costgrowcornsb2024.pdf https://farmdoc.illinois.edu/assets/management/crop-budgets/FBM-costgrowcornsb2024.pdf https://openknowledge.fao.org/server/api/core/bitstreams/

1c329966-521a-4277-83d7-07283273b64b/content/sofa-2022/digital-automation-technologies-robotics.html 3 https://openknowledge.fao.org/server/api/core/bitstreams/1c329966-521a-4277-83d7-07283273b64b/content/sofa-2022/digitalautomation-technologies-robotics.html 4 https://par.nsf.gov/servlets/purl/10388671 https://par.nsf.gov/servlets/purl/10388671 https://u.osu.edu/greenhouse/hydroponic-crop-program-economic-budgets/ https://u.osu.edu/greenhouse/hydroponic-crop-program-economic-budgets/ 6 https://www.freightfarms.com/investment-calculator https://www.freightfarms.com/investment-calculator https://ifr.org/ifr-press-releases/news/global-robot-demand-in-factories-doubles-over-10-years https://ifr.org/ifr-press-releases/news/global-robot-demand-in-factories-doubles-over-10-years 8 https://www.axios.com/pro/climate-deals/2025/03/25/plenty-bankruptcy-vertical-farms https://www.axios.com/pro/climate-deals/2025/03/25/plenty-bankruptcy-vertical-farms 9 https://www.ers.usda.gov/data-products/commodity-costs-and-returns https://www.ers.usda.gov/data-products/commodity-costs-and-returns https://www.fao.org/policy-support/policy-themes/food-loss-and-food-waste/-Food-Loss-and-FoodWaste-Database/en 10 https://www.fao.org/policy-support/policy-themes/food-loss-and-food-waste/-Food-Loss-and-Food-Waste-Database/en 11 https://www.nigerianstat.gov.ng/pdfuploads/Annual_Nigerian_Labour_Force_Survey_Report.pdf https://www.nigerianstat.gov.ng/pdfuploads/Annual_Nigerian_Labour_Force_Survey_Report.pdf 12 https://nregaplus.nic.in/netnrega/writereaddata/Circulars/2485Wage_Rate_Notification_FY_2025-26.pdf https://nregaplus.nic.in/netnrega/writereaddata/Circulars/2485Wage_Rate_Notification_FY_2025-26.pdf 13 https://mywage.ng/salary/minimum-wage-1/ https://mywage.ng/salary/minimum-wage-1/ https://www.nass.usda.gov/Publications/Todays_Reports/reports/land0825.pdf https://www.nass.usda.gov/Publications/Todays_Reports/reports/land0825.pdf 15 https://ec.europa.eu/eurostat/en/web/products-eurostat-news/w/ddn-20260128-2 https://ec.europa.eu/eurostat/en/web/products-eurostat-news/w/ddn-20260128-2 16 https://ycharts.com/indicators/us_average_retail_price_of_electricity_industrial_sector https://ycharts.com/indicators/us_average_retail_price_of_electricity_industrial_sector https://www.eia.gov/tools/faqs/faq.php?id=74&t=11 https://www.eia.gov/tools/faqs/faq.php?id=74&t=11 https://lowcarbonpower.org/region/Nigeria https://lowcarbonpower.org/region/Nigeria https://www.ers.usda.gov/data-products/commodity-costs-and-returns/documentation https://www.ers.usda.gov/data-products/commodity-costs-and-returns/documentation 23 27 https://www.canr.msu.edu/floriculture/uploads/files/

2024-01%2C%20Update%20on%20LED%20efficacy.pdf https://www.canr.msu.edu/floriculture/uploads/files/2024-01%2C%20Update%20on%20LED%20efficacy.pdf 30 https://link.springer.com/article/10.1007/s10098-023-02473-8 https://link.springer.com/article/10.1007/s10098-023-02473-8 https://www.bestetf.net/etf/MOO/holdings/ https://www.bestetf.net/etf/MOO/holdings/ https://www.globalxetfs.com/funds/botz https://www.globalxetfs.com/funds/botz https://www.bestetf.net/etf/ROBO/holdings/ https://www.bestetf.net/etf/ROBO/holdings/
