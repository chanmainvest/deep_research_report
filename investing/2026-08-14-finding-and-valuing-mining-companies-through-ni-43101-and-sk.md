# Finding and Valuing Mining Companies Through NI 43-101 and S-K 1300 Technical Reports

Original report saved in ChatGPT Library: 2026-08-07 Archive PDF prepared: November 2, 2026 Coverage: U.S./Canada-listed investments where applicable

Archive fidelity. The analysis below reproduces the available original research text, with page layout and wide-table presentation adjusted for print. It has not been re-verified using November 2026 financial or market data; consult source disclosures before trading.

![](2026-08-14-finding-and-valuing-mining-companies-cover.png)

## Executive summary

NI 43-101 technical reports and SEC Regulation S-K Subpart 1300 technical report summaries are the best public starting points for reconstructing the geology, mine plan, capital requirements, operating economics and principal risks of publicly traded mining assets. They are technical-disclosure documents, however, rather than audited forecasts, fairness opinions or valuations of the issuing corporation. The correct analytical sequence is therefore:

1.

Identify the issuer and its material properties.

2.

Retrieve the latest regulator-filed technical report and determine its effective date.

3.

Extract the reserve/resource model, production schedule, recovery assumptions, costs, commodity prices, taxes, royalties, streams and closure obligations.

4.

Reconstruct or audit the project cash flow.

5.

value resources outside the mine plan separately and cautiously.

6.

Convert project value into attributable corporate net asset value.

7.

Compare corporate NAV with enterprise value, market capitalization and fully diluted per-share value.

8.

Stress-test prices, grades, recoveries, capital costs, operating costs, timing, permitting and financing.

In Canada, SEDAR+ is the source of record. NI 43-101 reports are normally found under an issuer profile with a document type such as Technical report, accompanied where required by Qualified Person certificates and consents. The current instrument remains the June 9, 2023 consolidation while Canadian regulators continue a modernization process that began with proposed replacement instruments in 2025. In the United States, S-K 1300 technical report summaries are filed on EDGAR as Exhibit 96 documents, commonly EX-96.1 , EX-96.2 , and so forth, attached to Forms 10-K, 20-F, 8-K or registration statements. The rules require technical disclosure concerning material mining properties to be based on information prepared by a qualified person, and a dated and signed technical report summary is required when mineral resources or reserves are first disclosed or materially changed. For valuation, the most defensible anchor is a reserve-based, after-tax project DCF. CIMVAL recognizes income, market and cost approaches; identifies DCF and comparable transactions as primary methods; and explicitly states that gross in-situ metal value is not an acceptable valuation method. CIMVAL also emphasizes that the market determines the required return and that lower-confidence resources should be addressed through higher discount rates, probability weighting, reduced quantities, deferred timing or sensitivities. The worked examples illustrate why a reported project NPV should not be mechanically compared with market capitalization:

ENTRY 1

Company and regime: Artemis Gold, NI 43-101 Reported project NPV: C$3.25 billion at 5% Current basic market capitalization: Approximately C$9.35 billion Market cap ÷ reported NPV: 2.88× Initial interpretation: Market is using much higher gold prices, operating information and/or valuing expansion and optionality beyond the old report assumptions

ENTRY 2

Company and regime: MP Materials, S-K 1300 Reported project NPV: US$5.193 billion at 6% Current basic market capitalization: Approximately US$8.454 billion Market cap ÷ reported NPV: 1.63× Initial interpretation: Corporate value includes downstream separation, magnet and strategic-business considerations not fully represented by the Mountain Pass mine TRS

ENTRY 3

Company and regime: Perpetua Resources, NI 43-101 history and current S-K 1300 Reported project NPV: US$3.457 billion at 5% Current basic market capitalization: Approximately US$2.847 billion Market cap ÷ reported NPV: 0.82× Initial interpretation: Discount plausibly reflects construction, financing, dilution and execution risk despite a permitted and economically attractive project

The Artemis calculation uses 233 million shares and an August 6, 2026 closing price of C$40.15. MP and Perpetua market capitalizations are current to August 6, 2026 market data. Technical-report values retain their respective report dates and price assumptions, so the ratios are diagnostic rather than directly comparable valuation conclusions.

## Regulatory architecture and how to find filers

### Source hierarchy

The regulator-filed document should control the analysis. Company websites are often faster to navigate and may offer better- formatted PDFs, but the analyst should confirm the report title, effective date, filing date, QPs and amendments against SEDAR+ or EDGAR.

Source Best use Practical search method Reliability and limitations

SEDAR+ Official Canadian filings, including NI 43-101 reports, certificates and consents

Search issuer name or profile number; select the issuer; filter by document type Technical report, filing date and project name

Canadian source of record; interface is better for issuer-by-issuer work than unrestricted bulk extraction

Official U.S. filings and their exhibits Search ticker, legal name or CIK; open 10-K, 20-F, 8-K, S-1 or S-3; inspect Exhibit Index for 96-series documents U.S. source of record

EDGAR company search

Excellent for building a filer universe; searches filing text rather than only issuer metadata

EDGAR full-text search Discover S-K 1300 filers across issuers Search exact phrases such as "technical report summary" , "S-K 1300" , "Item 601(b)(96)" , and property or commodity names

Programmatic issuer-level filing inventory Download company submission JSON by CIK; identify filings whose exhibit types begin with EX-96 Free, machine-readable and suitable for automation

EDGAR submissions API

TSX/TSXV directories Seed a Canadian mining- company universe Download or screen listed issuers by sector, symbol and exchange Identifies candidates, not whether a report has actually been filed

NYSE/Nasdaq directories Seed a U.S.-listed mining universe Search listings by name and ticker, then map to EDGAR CIKs Exchange listing does not by itself establish S-K 1300 applicability

Fast access to current and historical reports Search the investor or project section for “technical reports,” “NI 43-101” or “S-K 1300” Convenient but not the legal source of record

Company technical- report pages

Filter by commodity, country, stage, reserve size, capex, NPV or study date Useful secondary data; always reconcile important numbers to the filed report

Commercial mining databases

Screening, peer selection, cost benchmarking and report indexing

SEDAR+ supports document searches by issuer profile and document attributes. EDGAR offers company search, full-text search over more than two decades of filings and downloadable submissions APIs. TSX/TSXV and NYSE directories are useful universe- building tools before the regulatory search. Commercial products such as S&P Capital IQ Pro Metals & Mining, Mining Intelligence, Mining Data Online and Costmine can accelerate peer selection, project screening and cost benchmarking. Mining Data Online, for example, indexes reserves, resources, cut-off grades, recoveries, capex, opex, NPV and IRR, while Costmine provides engineering- oriented cost databases. Such services should be treated as indexes or normalization layers, not substitutes for the regulatory filing.

### Practical Canadian search workflow

A reproducible Canadian filer search begins with the TMX mining-company universe or another issuer list. For each issuer:

1.

Search the exact legal name in SEDAR+.

2.

Open the issuer profile rather than relying on a broad keyword result.

3.

Filter filings for Technical report.

4.

Sort newest first and capture:

- filing date;

- report title;

- project or property;

- effective date;

- report date;

- QP names;

- whether it is a resource update, PEA, PFS, FS, expansion study or operating-mine update.

5.

Check for separately filed QP certificates and consents.

6.

Search material-change reports, annual information forms and news releases around the same date to identify the disclosure that triggered the report.

7.

Retain prior reports because changes in price assumptions, reserve classifications, capex and design are often analytically important.

Useful external discovery queries include:

site:sedarplus.ca "Technical report" "Issuer Legal Name" "Issuer Legal Name" "NI 43-101" "Project Name" site:company-domain.com ("NI 43-101" OR "technical report") filetype:pdf "Project Name" ("PEA" OR "PFS" OR "feasibility study") "effective date"

NI 43-101 requires reports in connection with specified disclosure about material properties, including certain first-time disclosures of resources, reserves or a PEA. In some acquisition-related circumstances, the report may be filed within 45 days after the triggering disclosure. When sections 4.1 or 4.2 trigger a report, the technical report, QP certificates and applicable consents are mandated SEDAR+ filings.

### Practical U.S. search workflow

For S-K 1300, the most efficient discovery method is EDGAR full-text search rather than searching company websites individually.

Recommended searches include:

"technical report summary" AND "S-K 1300" "Item 601(b)(96)" "Subpart 1300" AND "mineral reserves" "EX-96.1" "qualified person" AND "initial assessment" "technical report summary" AND "gold" "technical report summary" AND "lithium"

Filter results by:

- filing dates beginning in 2022, when mandatory compliance became broadly visible;

- Forms 10-K, 10-K/A, 20-F, 20-F/A, 8-K, S-1, S-3, F-1 and F-3;

- company, CIK, state or country;

- exhibit numbers 96.1, 96.2, 96.3 and higher.

At issuer level, inspect the filing’s exhibit index. A 10-K might contain separate TRSs for each material property. Do not stop after finding one EX-96.1 ; multi-asset producers can file many Exhibit 96 documents.

For automation, maintain a table containing:

CIK | issuer | ticker | form | accession number | filing date exhibit type | exhibit file | project | effective date | QP | report status

The SEC requires summary disclosure for material mining operations, individual-property disclosure for each material property and internal-control disclosure concerning exploration and resource/reserve estimation. Resources and reserves must be summarized annually, and reserve tables include tonnage, grade or quality, cut-off and metallurgical recovery. A dual listing does not necessarily mean the issuer files both report types. Filing status depends on the issuer’s Canadian reporting obligations, SEC filer status, forms used, materiality conclusions and available cross-border regimes. The most reliable test is the actual SEDAR+ and EDGAR filing record, not the exchange symbols.

## What to extract from each report

### Report architecture and responsible experts

NI 43-101 Form 43-101F1 contains 27 major items, including summary; property description; geology; exploration; drilling; sampling and QA/QC; data verification; metallurgical testing; resources; reserves; mining; recovery methods; infrastructure; market studies; environmental, permitting and social matters; capital and operating costs; economic analysis; interpretation; recommendations; and references. Under NI 43-101, a Qualified Person is an engineer or geoscientist with relevant education, at least five years of relevant experience, subject-matter experience and good standing in an appropriate professional association. Reports include certificates identifying each QP’s responsibility; independence is required in specified circumstances rather than universally for every report. S- K 1300 similarly requires exploration results, resources and reserves to be based on information prepared by a qualified person. The registrant remains responsible for determining that the person is qualified and that the filed disclosure accurately reflects the QP’s work. The TRS is filed under Item 601(b)(96), and its prescribed structure covers property description, geology, exploration, sample methods, data verification, processing, resources, reserves, mining, infrastructure, markets, environmental matters, costs, economics, conclusions, recommendations, references and reliance on registrant-supplied information.

### Valuation field map

Information Questions to answer Valuation effect

Effective date and study level Is the report current? Resource update, initial assessment/PEA, PFS, FS or operating update? Determines confidence, applicable discount rate and whether costs need escalation

Ownership and tenure What percentage is owned? Are claims, leases and surface rights secure? Multiply project value by attributable ownership; deduct option, earn-in and acquisition obligations

Resource categories Measured, indicated and inferred tonnes, grades and contained metal? Inclusive or exclusive of reserves? Defines longer-term optionality; avoid adding resources and reserves twice

Reserve categories Proven and probable tonnes and grades? Reference point? Primary basis for the mine-plan DCF

Cut-off grade or value What prices, recoveries, costs and optimization shell support it? A report using a high metal price may show more tonnes but lower average grade

Dilution and mining recovery How much waste enters ore and how much ore is lost? Converts in-situ grade and tonnage into delivered mill feed

Metallurgical recovery Recovery by ore type, grade, oxidation or mineralogy? Directly affects payable production and revenue

Payability and product terms Concentrate deductions, treatment/refining charges, penalties, transport and moisture? Converts recovered metal into payable revenue

Production schedule Annual ore, grade, throughput, recovery, strip ratio and product? Timing drives NPV; averages alone can be materially misleading

Capital costs Initial, growth, sustaining, deferred, closure and contingency? Initial capex drives financing; sustaining capex belongs in free cash flow

Operating costs Mining, processing, G&A, transport and off-site costs per tonne or unit? Determines operating margin and cut-off grade

Commodity prices and FX Constant or escalated? Real or nominal? Long-term or spot? Usually the largest value driver

Royalties, streams and taxes NSR, gross-metal royalty, profit royalty, streams, tax holidays and loss pools? Can materially reduce equity NAV despite an attractive mine

Environmental and permitting status Existing permits, amendments, water rights, tailings approvals, reclamation security and consultation obligations? Affects schedule, capex, probability of development and discount rate

Economic analysis Pre-/after-tax NPV, IRR, payback, cash flow, discount date and sensitivity? Provides the initial benchmark and a reconciliation target

QP qualifications and reliance Who is responsible for resources, reserves, metallurgy, costs and environmental inputs? What came from the registrant? Helps identify unsupported or lower-confidence inputs

Recommendations Additional drilling, tests, engineering or permitting work? Indicates future expenditure and unresolved technical risk

A critical review should reconcile tables across the report. Resource tonnes must be consistent with the stated cut-off; reserve tonnes should reconcile to the mine schedule; processed tonnes, grades and recoveries should reproduce payable production; and the cost tables should reconcile to the economic model.

### Resource and reserve discipline

A mineral resource is not automatically economically mineable, and an inferred resource cannot simply be converted into a reserve by applying a percentage. Reserves require application of modifying factors through at least the appropriate technical and economic study. Artemis’s Blackwater report, for example, states that proven and probable reserves were modified from measured and indicated resources and that inferred resources were treated as waste in the reserve mine plan. CIMVAL permits reserve-based income valuation and, in appropriate circumstances, use of resources, but requires the uncertainty of lower-confidence material to be explicitly recognized. It advises particular caution where inferred resources dominate and rejects the use of non-resource exploration potential as though it were mineable inventory. A practical model should therefore use three separate value blocks:

Value block Preferred method

Reserve mine plan Full annual after-tax DCF

Measured and indicated resources outside reserves Separate development scenario or probability-weighted extension case

Inferred resources and exploration upside Low-weight scenario, comparable-transaction method or real-option treatment; never full in-situ value

## Valuation methodology

### Core project DCF

The annual model should be built in physical units before money:

$$\text{Contained metal}_t = \text{Ore tonnes}_t \times \text{head grade}_t \times \text{unit conversion}$$

For gold reported in grams per tonne:

$$\text{Contained ounces}_t = \frac{\text{tonnes}_t \times \text{grade g/t}_t}{31.1035}$$

$$\text{Payable metal}_t = \text{Contained metal}_t \times \text{metallurgical recovery}_t \times \text{payability}_t$$

$$\text{Revenue}_t = \sum_i \left( \text{payable units}_{i,t} \times \text{price}_{i,t} \right) - \text{treatment, refining, freight and penalties}_t$$

$$\text{Operating cash flow before tax}_t = \text{Revenue}_t - \text{mining cost}_t - \text{processing cost}_t - \text{site G\&A}_t - \text{royalties}_t$$

$$\text{Free cash flow}_t = \text{operating cash flow}_t - \text{cash taxes}_t - \text{initial/growth capex}_t - \text{sustaining capex}_t - \Delta\text{working capital}_t - \text{closure spending}_t$$

$$NPV_r = \sum_{t=0}^{T} \frac{FCF_t}{(1+r)^t}$$

Real cash flows require a real discount rate; nominal cash flows require a nominal rate. Mixing constant-dollar report costs with nominal commodity-price escalation and a nominal discount rate is a common source of overvaluation.

### From project NPV to corporate equity value

The technical report usually values the property on a stated ownership and financing basis, not the public company’s equity. Corporate NAV should be constructed as:

$$\begin{aligned} \text{Equity NAV} =& \sum \text{attributable project NPVs} \\ &+ \text{cash and investments} \\ &+ \text{value of non-report assets} \\ &- \text{debt and lease liabilities} \\ &- \text{stream/royalty burdens not already modeled} \\ &- \text{PV of corporate G&A} \\ &- \text{unfunded reclamation and other liabilities} \\ &- \text{expected financing and dilution costs} \end{aligned}$$

Then:

$$\text{NAV per fully diluted share} = \frac{\text{Equity NAV}}{\text{fully diluted shares}}$$

Use enterprise value rather than market capitalization when the project NPV is an unlevered operating-asset value:

$$EV = \text{market capitalization} + \text{debt} - \text{cash}$$

Use market capitalization against equity NAV only after debt, cash, streams, royalties and corporate costs have been reconciled.

### Discount-rate and risk framework

NI 43-101 and S-K 1300 do not prescribe one universal valuation discount rate. CIMVAL requires the derivation and rationale to be explained and notes that the market determines the required rate of return. The following are practical screening bands, not regulatory rules:

Project condition Illustrative real after-tax discount rate Additional treatment

Stable, operating mine with established recoveries 5%–8% Reconcile actual performance to report assumptions

Funded construction project in a stable jurisdiction 7%–10% Add schedule and ramp-up cases

Permitted feasibility-stage project 8%–11% Model financing, dilution and capex overrun

Unpermitted FS or PFS project 9%–13% Probability-weight permit and financing outcomes

PEA or initial-assessment project 10%–15%+ Resource conversion, engineering and permitting scenarios

Early resource or high-risk jurisdiction DCF often secondary Prefer transactions, option value or explicit probability trees

One should generally avoid simultaneously applying a very high discount rate, a low probability-of-success factor and deeply discounted cash-flow assumptions unless each adjustment represents a distinct risk. Otherwise risk is counted multiple times.

### Capex, opex and schedule stress tests

Absolute “typical” mine capex and opex ranges are not portable across commodities, deposit geometry, mining method, infrastructure and jurisdiction. Better screening ranges are percentage changes around the technical-report estimate:

Input Base Moderate downside Severe downside

Initial/growth capex Report estimate +15% +30% to +50%

Operating cost Report estimate +10% +20% to +30%

Sustaining capital Report estimate +15% +30%

Construction schedule Report schedule +1 year +2 years or more

Metallurgical recovery Report estimate −2 percentage points −5 percentage points

Head grade Mine plan −5% −10%

Commodity price Long-term case −10% −20%

Adverse FX move Report rate 5% 10%–15%

Closure and financial assurance Report estimate +25% +50%

For early-stage studies, practitioners commonly test broad cost-estimate uncertainty bands—approximately ±30%–50% for conceptual or PEA-level work, ±20%–30% for PFS work and ±10%–15% for detailed FS-level estimates. These are screening conventions, not guarantees or requirements under NI 43-101 or S-K 1300. The actual basis of estimate, quote dates, engineering completion, contingency and exclusions in the report take precedence.

### Jurisdictional, permitting and stage adjustments

A transparent risk adjustment is preferable to a single opaque “country-risk premium.” A useful probability tree is:

$$\text{Risk-adjusted NAV} = NPV \times P_{\text{permit}} \times P_{\text{finance}} \times P_{\text{construction}} \times P_{\text{ramp-up}}$$

Illustrative aggregate NAV factors often used for preliminary screening—not prescribed by regulators—might be:

Stage Illustrative NAV factor

Established operating mine 85%–100%

Construction, substantially funded 70%–90%

Permitted and financeable FS 60%–85%

Stage Illustrative NAV factor

Unpermitted FS 40%–70%

PFS 30%–60%

PEA or initial assessment 15%–40%

Resource only 5%–25%

The factor should be derived from project-specific milestones: environmental approvals, Indigenous consultation and agreements, water rights, land tenure, tailings approvals, power and road access, financing commitments, contractor availability, local inflation, foreign-exchange controls, fiscal stability and evidence that comparable projects have actually been built.

### Comparables

DCF should be corroborated with market evidence. Useful multiples include:

$$EV/\text{reserve ounce}$$

$$EV/\text{resource ounce}$$

$$EV/\text{annual production}$$

$$P/NAV$$

$$EV/EBITDA \quad\text{and}\quad FCF\ yield$$

Peers must be normalized for commodity mix, reserve grade, recovery, mine type, jurisdiction, remaining mine life, development stage, ownership, royalties, streams, tax regime, infrastructure and balance-sheet leverage. An ounce in a permitted high-grade reserve is not comparable to an inferred ounce in a remote, unpermitted deposit.

CIMVAL categorizes comparable transactions as a primary market method but market-capitalization analysis as a secondary method, while expressly rejecting gross in-situ metal value.

### End-to-end workflow

```mermaid
flowchart TD
    A[Build mining issuer universe] --> B[Search SEDAR+ and EDGAR]
    B --> C[Identify latest report and effective date]
    C --> D[Extract ownership, resources, reserves and mine plan]
    D --> E[Extract recovery, prices, FX, royalties, taxes, capex and opex]
    E --> F[Reconstruct annual physical production]
    F --> G[Build after-tax project DCF]
    G --> H[Add separately risked resource and exploration optionality]
    H --> I[Apply attributable ownership]
    I --> J[Add cash and non-mining assets]
    J --> K[Deduct debt, streams, corporate G&A and liabilities]
    K --> L[Calculate equity NAV and NAV per diluted share]
    L --> M[Compare with market cap, EV and peer multiples]
    M --> N[Run price, cost, grade, recovery, timing and permitting sensitivities]
```

## Worked company examples

All calculations below are deliberately simplified and are intended to demonstrate extraction and reconciliation. They are not investment recommendations and do not replace the reports’ annual cash-flow tables.

### Artemis Gold and the Blackwater Mine

Artemis’s April 2024 NI 43-101 expansion report has an effective date of February 21, 2024. It reports proven and probable reserves of 334.3 million tonnes grading 0.75 g/t gold and 5.8 g/t silver, a 17-year mine plan, average life-of-mine gold-equivalent production of approximately 469,000 ounces annually, growth capital of C$1.497 billion, sustaining capital of C$1.122 billion, operating cost of C$20.03 per tonne milled and life-of-mine AISC of US$781 per ounce. The report’s economic case uses US$1,800 per ounce gold and US$23 per ounce silver for its gold-equivalent calculations. It reports average annual free cash flow of C$489 million for the first ten years, C$413 million over the full 17-year life and an after-tax NPV of C$3.25 billion at 5%. The NPV includes the effects of a C$385 million loan repayment and gold and silver streaming arrangements; Phase 1 capital is treated as sunk.

#### Simplified DCF

The report supplies average first-ten-year and life-of-mine FCF. Derive the average for years 11–17:

$$\text{Total LOM FCF} = 17 \times C\$413\text{M} = C\$7{,}021\text{M}$$

$$\text{First-ten-year FCF} = 10 \times C\$489\text{M} = C\$4{,}890\text{M}$$

$$\text{Years 11–17 average} = \frac{7{,}021-4{,}890}{7} = C\$304.4\text{M}$$

Discounting the two blocks at 5%:

$$PV_{1-10} = 489 \times \frac{1-(1.05)^{-10}}{0.05} = C\$3{,}775.9\text{M}$$

$$PV_{11-17} = 304.4 \times \frac{1-(1.05)^{-7}}{0.05} \times (1.05)^{-10} = C\$1{,}081.4\text{M}$$

$$\text{Simplified NPV} = C\$4{,}857.4\text{M}$$

The simplified result is C$1.61 billion above the filed NPV because averaging moves uneven cash flows into smoother and often earlier-looking periods, while the detailed report model incorporates actual phase capital, loan repayments, streams, taxes, inventory timing and annual production variation. The discrepancy demonstrates why average annual FCF is insufficient to reproduce an engineering model.

Market comparison

Artemis reported 233 million issued shares as of March 31, 2026, and a closing price of C$40.15 on August 6, 2026:

$$\text{Market capitalization} = 233\text{M} \times C\$40.15 = C\$9.355\text{B}$$

$$\frac{\text{Market cap}}{\text{reported NPV}} = \frac{9.355}{3.25} = 2.88\times$$

$$\frac{\text{Market cap}}{\text{simplified NPV}} = \frac{9.355}{4.857} = 1.93\times$$

The apparent premium should not automatically be labeled overvaluation. The report’s US$1,800 gold assumption is far below 2026 gold prices, the mine has since entered operation, and market capitalization may incorporate de-risking, higher realized prices, resource expansion and operating information unavailable at the February 2024 effective date. Conversely, a proper current analysis must also include corporate costs, balance-sheet items and any new operating or expansion risks. Artemis’s report itself shows that NPV is most sensitive to gold price, gold grade and foreign exchange.

### MP Materials and Mountain Pass

MP Materials’ Mountain Pass S-K 1300 TRS, effective October 1, 2023 and filed with its 2023 reporting, presents 28.1 million short tons of probable in-situ reserves grading 6.26% total rare-earth oxide plus approximately 0.6 million short tons of proven stockpile reserves grading 4.33% TREO. The modeled mine life is 34 years. The report uses long-term real 2023 prices including US$10.94 per kilogram for rare-earth concentrate and US$131.60 per kilogram for PrNd oxide. It reports total revenue of US$20.040 billion, operating costs of US$5.772 billion, after-tax undiscounted FCF of US$9.775 billion and after-tax NPV of US$5.193 billion at 6%. No new initial mine capex is deducted because the mine is already operating; sustaining and closure capital are modeled.

#### Simplified DCF

Assume total after-tax FCF is earned evenly over 34 years:

$$\text{Average annual FCF} = \frac{US\$9.775\text{B}}{34} = US\$287.5\text{M}$$

The 34-year annuity factor at 6% is:

$$AF_{6\%,34} = \frac{1-(1.06)^{-34}}{0.06} = 14.368$$

$$\text{Simplified NPV} = 287.5 \times 14.368 = US\$4.131\text{B}$$

The simplified NPV is below the filed US$5.193 billion. That implies the actual report schedule is more front-loaded than the uniform- annuity assumption, which is consistent with higher-value early production, grade and product-mix periods. The report identifies grades, commodity prices, recoveries and mass yield as major sensitivities.

#### Market comparison

Using an August 6, 2026 market capitalization of approximately US$8.454 billion:

$$\frac{\text{Market cap}}{\text{Mountain Pass NPV}} = \frac{8.454}{5.193} = 1.63\times$$

$$\frac{\text{Market cap}}{\text{simplified NPV}} = \frac{8.454}{4.131} = 2.05\times$$

This is not a clean mine-NAV comparison. MP Materials owns and is developing downstream separation and magnet-related businesses and strategic commercial capabilities that are not equivalent to the Mountain Pass mineral-property NPV. The TRS also notes that certain permits extend through 2042 although the mine plan extends to 2056, requiring future amendments and related arrangements for the full reserve plan. Thus the market may capitalize downstream growth while discounting long-duration mine- plan permitting and rare-earth price risk.

### Perpetua Resources and the Stibnite Gold Project

Perpetua is a useful dual-regime case: the company retains a Canadian NI 43-101 feasibility-study history for Stibnite and, as an SEC domestic reporting company, filed a current S-K 1300 TRS as Exhibit 96.1 to its 2025 Form 10-K. The latest TRS is effective December 31, 2025, and identifies the qualified persons responsible for the report. The 2025 S-K 1300 case uses US$3,250 per ounce gold, US$10 per pound antimony and US$40 per ounce silver. It reports initial capital of US$2.576 billion, including approximately US$191.9 million of contingency; life-of-mine AISC of US$833 per ounce; after-tax NPV of US$3.457 billion at 5%; IRR of 23.5%; and payback of 2.4 years. Average after-tax FCF is stated at US$1.111 billion during the first four operating years and US$607 million across the mine life.

#### Simplified two-stage DCF

Using a 15-year operating life, total undiscounted FCF implied by the average is:

$$15 \times US\$607\text{M} = US\$9.105\text{B}$$

First-four-year FCF is:

$$4 \times US\$1.111\text{B} = US\$4.444\text{B}$$

The implied average for the remaining 11 years is:

$$\frac{9.105-4.444}{11} = US\$423.7\text{M per year}$$

For an illustrative construction schedule, assume initial capex is paid 40% in year 0, 40% in year 1 and 20% in year 2, with first production cash flow in year 3.

Present value of capex at 5%:

$$PV_{\text{capex}} = 0.4(2.576) + \frac{0.4(2.576)}{1.05} + \frac{0.2(2.576)}{1.05^2} = US\$2.479\text{B}$$

Present value of first-four-year FCF, in years 3–6:

$$PV_{\text{early FCF}} = US\$3.573\text{B}$$

Present value of remaining FCF, in years 7–17:

$$PV_{\text{later FCF}} = US\$2.626\text{B}$$

$$\text{Simplified NPV} -2.479+3.573+2.626 = US\$3.721\text{B}$$

The result is reasonably close to the report’s US$3.457 billion despite the simplified timing. The remaining difference arises from the actual annual production profile, tax deductions, antimony and silver credits, working capital, royalties, detailed capex and closure timing. Financing costs and debt service are not the same as project capex and require a separate equity-financing model.

Market comparison

Using a current market capitalization of approximately US$2.847 billion:

$$\frac{\text{Market cap}}{\text{reported NPV}} = \frac{2.847}{3.457} = 0.82\times$$

$$\frac{\text{Market cap}}{\text{simplified NPV}} = \frac{2.847}{3.721} = 0.77\times$$

The base-case discount to project NPV is approximately 18%. That is not necessarily a market anomaly: Perpetua must fund a multi- billion-dollar build, and market capitalization before project financing does not include the future shares, debt, interest, fees, financial assurance and potential cost overruns needed to reach production. The Form 10-K notes that initial capital excludes debt service, financing costs and financial-assurance requirements. The report also provides unusually useful commodity-price sensitivity. At US$4,500 per ounce gold, its after-tax NPV at 5% rises to approximately US$6.045 billion, compared with US$3.457 billion at US$3,250. This shows why comparing a static report NPV with a market capitalization formed under a different commodity-price environment can be misleading.

### Consolidated results

Metric Artemis MP Materials Perpetua

Reporting regime used NI 43-101 S-K 1300 Current S-K 1300; NI 43-101 history

Project Blackwater Mountain Pass Stibnite

Report currency C$ US$ US$

Report NPV 3.250B 5.193B 3.457B

Report discount rate 5% 6% 5%

Simplified DCF 4.857B 4.131B 3.721B

Metric Artemis MP Materials Perpetua

Current market capitalization 9.355B 8.454B 2.847B

Market cap / report NPV 2.88× 1.63× 0.82×

Market cap / simplified DCF 1.93× 2.05× 0.77×

Principal comparability issue Old, low gold-price case and subsequent operating de-risking Corporate downstream assets versus mine-only NPV Financing, dilution and construction risk

## Sensitivity analysis and interpretation

### Discount-rate sensitivity

The following chart normalizes each simplified DCF to 100 at a 5% discount rate. It shows the stronger duration effect at Mountain Pass because its mine life is 34 years.

xychart-beta title "Simplified DCF sensitivity, 5% value = 100" x-axis ["5%", "8%", "10%", "12%"] y-axis "Normalized NPV" 0 --> 110 line "Artemis" [100, 82.7, 73.6, 66.1] line "MP Materials" [100, 71.6, 59.3, 50.4] line "Perpetua" [100, 70.8, 55.7, 43.1]

The underlying simplified NPVs are:

Discount rate Artemis, C$B MP, US$B Perpetua, US$B

5% 4.857 4.655 3.721

8% 4.015 3.331 2.635

10% 3.576 2.762 2.071

12% 3.210 2.345 1.604

MP’s 5% value in this sensitivity differs from its primary simplified calculation because the filed report uses 6%. These figures are based on the simplified cash-flow shapes described above, not the companies’ full annual models.

### Market capitalization relative to reported NPV

xychart-beta title "Current market capitalization divided by reported project NPV" x-axis ["Artemis", "MP Materials", "Perpetua"] y-axis "Multiple" 0 --> 3.2 bar [2.88, 1.63, 0.82]

A ratio above 1.0 can mean:

- commodity prices are above report assumptions;

- the market expects reserve growth, mine-life extensions or improved recoveries;

- construction or operating risk has fallen since the report date;

- the company owns additional mines, processing assets or downstream businesses;

- the reported discount rate is higher than the market’s required return;

- strategic scarcity or takeover value is being capitalized;

- market speculation has exceeded supportable NAV.

A ratio below 1.0 can mean:

- funding requires substantial dilution or expensive debt;

- the project is unpermitted or subject to litigation;

- capex is expected to rise;

- the market uses lower long-term prices or recoveries;

- the report is seen as technically stale;

- the project is long-dated or jurisdictionally risky;

- corporate liabilities, royalties, streams or G&A consume project value;

- the market is applying a probability of development materially below 100%.

The ratio should be decomposed rather than interpreted in isolation:

$$\frac{\text{Market cap}}{\text{Project NPV}} = \frac{\text{Market cap}}{\text{Corporate NAV}} \times \frac{\text{Corporate NAV}}{\text{Project NPV}}$$

The first term reflects market valuation; the second captures ownership, balance sheet, financing, corporate costs and non-project assets.

## Data inputs, implementation and caveats

### Underlying data sources

Input Preferred source Notes

Regulatory technical report SEDAR+ or EDGAR Exhibit 96 Preserve the original PDF or HTML and accession/filing metadata

Shares outstanding Latest annual or quarterly filing cover page and equity note Reconcile subsequent financings, buybacks and conversions

Options, warrants and RSUs Equity-compensation and capital-structure notes Use treasury-stock or if-converted treatment as appropriate

Stock price Primary exchange closing price Match the valuation date and currency

Cash and debt Latest financial statements Adjust for post-period financings and restricted cash

FX Bank of Canada daily/monthly rates or Federal Reserve data Use an average rate for income items and period-end rate for balance-sheet items where appropriate

Commodity-price history Recognized exchange or benchmark administrator Use the benchmark that corresponds to the project’s payable product

Long-term consensus Multiple independent forecasts or market-implied curves Avoid treating a single spot price as a perpetual price

Mine-cost benchmarking Costmine, S&P Capital IQ Pro, Mining Data Online or comparable engineering databases Normalize year, location, mining method, scale and currency

Sovereign and permitting risk Government records, court registries, environmental agencies and Indigenous consultation documents Company summaries alone may omit procedural uncertainty

The Bank of Canada publishes daily and monthly indicative exchange rates and a commodity price index with downloadable methodology and data. Commercial mining databases provide cost and asset screening, but the technical report and financial statements remain the primary inputs.

### Recommended model workbook

A robust workbook should contain separate tabs for:

Tab Contents

Source log Filing identifiers, report dates, effective dates, page references and links

Assumptions Commodity prices, FX, inflation, discount rates, taxes and scenario switches

Resources and reserves Categories, tonnes, grades, contained metal, cut-offs and reconciliation

Mine schedule Ore, waste, strip ratio, grade, dilution and mining recovery by year

Processing Throughput, recovery, product, payability and plant constraints

Revenue Commodity-specific payable production and price assumptions

Tab Contents

Operating costs Mining, processing, G&A, transport and off-site costs

Capital Initial, growth, sustaining, deferred, closure and reclamation

Taxes and royalties Tax pools, depreciation, mining taxes, royalties and streams

DCF Annual free cash flow, NPV, IRR and payback

Corporate NAV Ownership, cash, debt, corporate G&A, other assets and liabilities

Dilution Options, warrants, convertibles and project financing

Sensitivities Prices, grades, recovery, costs, capex, schedule, FX and discount rate

Comparables Peer metrics and transaction adjustments

Audit checks Mass balance, reserve depletion, production and cost reconciliations

Every hard-coded input should have a report page or filing citation. Every derived value should have a visible formula. Avoid hidden plugs that force the reconstructed NPV to equal the report.

### Legal and analytical limitations

NI 43-101 and S-K 1300 reports provide regulated scientific and technical disclosure, but neither regime guarantees that a mine will be permitted, financed, built on budget or operated at design performance. The reports depend on assumptions about geology, continuity, geotechnical conditions, recovery, input prices, taxation, infrastructure, environmental obligations and community relationships. The S-K rules expressly leave the registrant responsible for ensuring that filed disclosure accurately reflects qualified- person information. A report’s effective date is crucial. Market prices, exchange rates, engineering scope, permits and costs can change materially between the effective date, filing date and valuation date. Updating only commodity prices while leaving old capex, opex, taxes and exchange rates untouched creates a false precision.

A technical-report NPV may be stated:

- before or after tax;

- before or after debt;

- on a 100%-project or attributable basis;

- before or after streams and royalties;

- at the start of construction, report effective date or first production;

- in real or nominal terms;

- using sunk-cost treatment for previously spent capital.

Those bases must be reconciled before comparison.

Market capitalization is not enterprise value and is not the value of a mining property. It excludes debt and adds no credit for cash, while project NPV often excludes corporate overhead, financing costs, dilution and unrelated assets. CIMVAL itself is directed at mineral-property valuation and expressly does not purport to value the corporation that owns the property. The arithmetic of contained metal is not valuation. Multiplying resource ounces by spot price ignores recovery, dilution, payability, mining and processing costs, capital, taxes, royalties, time and risk. CIMVAL explicitly classifies gross in-situ metal value as unacceptable. Finally, Canadian mineral-disclosure rules are undergoing modernization. Analysts should confirm the effective version of NI 43-101 and Form 43-101F1 at the valuation date rather than assuming that a proposed amendment has entered force. The OSC’s current materials continue to identify the June 9, 2023 consolidation while also documenting the later reform process.
