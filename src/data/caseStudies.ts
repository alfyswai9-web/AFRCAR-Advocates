import highCourtImg from "@/assets/cases/high-court.jpg";
import portTradeImg from "@/assets/cases/port-trade.jpg";
import miningImg from "@/assets/cases/mining-site.jpg";
import constructionImg from "@/assets/cases/construction.jpg";
import landImg from "@/assets/insights/land.jpg";
import bankingImg from "@/assets/insights/banking.jpg";
import employmentImg from "@/assets/insights/employment.jpg";
import disputeImg from "@/assets/insights/dispute.jpg";
import corporateImg from "@/assets/insights/corporate.jpg";
import regulatoryImg from "@/assets/insights/regulatory.jpg";
import ipImg from "@/assets/practice-ip.jpg";
import taxImg from "@/assets/practice-tax.jpg";
import familyImg from "@/assets/practice-family.jpg";
import environmentImg from "@/assets/practice-environment.jpg";
import telecomImg from "@/assets/practice-telecom.jpg";

export interface CaseStudy {
  slug: string;
  areaSlug: string;
  title: string;
  summary: string;
  client: string;
  location: string;
  /** Human readable period, e.g. "March 2024 – November 2024" */
  period: string;
  /** ISO date used for structured data and sorting */
  date: string;
  forum: string;
  image: string;
  imageAlt: string;
  challenge: string;
  approach: string[];
  outcome: string[];
  services: string[];
}

/**
 * Representative matters handled by AFRCAR ADVOCATES. Client names and
 * commercially sensitive details are anonymised in line with our
 * professional duty of confidentiality.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "kigamboni-double-allocation-title-dispute",
    areaSlug: "real-estate",
    title: "Clearing a double allocation over a 4-acre Kigamboni development plot",
    summary:
      "Two competing claimants held documents over the same surveyed plot. We traced the allocation chain and secured a clean, registrable title for our client.",
    client: "Local property developer",
    location: "Kigamboni, Dar es Salaam",
    period: "March 2024 – November 2024",
    date: "2024-11-18",
    forum: "District Land and Housing Tribunal, Temeke",
    image: landImg,
    imageAlt: "Land surveyor measuring boundary beacons on a peri-urban plot outside Dar es Salaam",
    challenge:
      "Our client purchased a surveyed four-acre parcel in Kigamboni intending a phased residential development. Weeks after mobilising contractors, a second party produced a letter of offer from the local authority over the same plot and obtained an injunction stopping site works. Financing draw-downs were suspended and the client faced holding costs on idle plant.",
    approach: [
      "Ordered full official searches at the Ministry of Lands and the Temeke land registry, reconstructing the allocation chain back to the original village land formalisation.",
      "Commissioned an independent cadastral survey to reconcile on-the-ground beacons against registered coordinates.",
      "Filed a defence and counterclaim at the District Land and Housing Tribunal, supported by a chronology of registry entries showing the competing offer was issued after our client's right of occupancy was registered.",
      "Ran parallel settlement talks so the opposing claimant had a dignified exit rather than a prolonged fight.",
    ],
    outcome: [
      "Injunction lifted within four months of instruction.",
      "Tribunal confirmed our client's right of occupancy and dismissed the competing claim.",
      "Construction resumed with an estimated eight months of programme delay avoided.",
      "Client adopted our standard pre-acquisition due diligence checklist for all future land purchases.",
    ],
    services: ["Title searches and due diligence", "Land tribunal advocacy", "Settlement negotiation"],
  },
  {
    slug: "ncc-arbitration-construction-payment-claim",
    areaSlug: "alternative-dispute-resolution",
    title: "Recovering a stalled contractor payment through NCC arbitration",
    summary:
      "A certified but unpaid interim payment threatened a contractor's cash flow. Arbitration delivered an enforceable award in under a year.",
    client: "Grade I building contractor",
    location: "Dar es Salaam",
    period: "January 2023 – December 2023",
    date: "2023-12-08",
    forum: "National Construction Council arbitration",
    image: constructionImg,
    imageAlt: "High-rise construction site with tower crane overlooking the Dar es Salaam skyline",
    challenge:
      "Our client completed structural works on a commercial tower but the employer withheld payment on two certified interim certificates, alleging unquantified defects. Court litigation would have taken years and the contractor could not carry the exposure across two further projects.",
    approach: [
      "Invoked the stepped dispute clause, issuing a formal notice of dispute and attempting without-prejudice negotiation first.",
      "Referred the matter to arbitration under the National Construction Council rules and secured appointment of a quantity-surveying arbitrator.",
      "Assembled a claim bundle built on the engineer's own certificates, site records and a delay analysis rather than narrative correspondence.",
      "Kept the defects allegation contained by proposing an agreed independent inspection instead of duelling expert reports.",
    ],
    outcome: [
      "Award issued in the contractor's favour for the full certified sum plus interest.",
      "Dispute resolved in eleven months against an estimated three to four years in court.",
      "Award recognised and enforced through the High Court without a substantive challenge.",
      "Client's dispute clause redrafted to shorten notice periods in later contracts.",
    ],
    services: ["Arbitration advocacy", "Claim preparation", "Award enforcement"],
  },
  {
    slug: "brela-beneficial-ownership-group-restructuring",
    areaSlug: "corporate-commercial",
    title: "Beneficial ownership remediation for a multi-tier trading group",
    summary:
      "A group's BRELA filings no longer matched its ownership chain, blocking bank facilities. We rebuilt the record and cleared KYC.",
    client: "Regional trading and distribution group",
    location: "Dar es Salaam and Mwanza",
    period: "February 2025 – July 2025",
    date: "2025-07-22",
    forum: "BRELA Online Registration System",
    image: corporateImg,
    imageAlt: "Tanzanian corporate lawyer reviewing company register documents in a Dar es Salaam law office",
    challenge:
      "After two rounds of investment through offshore holding vehicles, the group's Register of Beneficial Owners was out of date. Its principal bank froze a facility renewal pending accurate beneficial ownership evidence, and annual return filings were being rejected.",
    approach: [
      "Mapped the full ownership chain across three jurisdictions to identify every ultimate natural person holding 5% or more, or exercising effective control.",
      "Collected and legalised supporting documentation for nominee and trust layers, replacing bare declarations with evidenced instruments.",
      "Filed corrected Beneficial Ownership Forms for each Tanzanian entity through BRELA's Online Registration System and brought annual returns current.",
      "Aligned the group's beneficial owner data handling with the Personal Data Protection Act, including retention and onward-sharing rules.",
    ],
    outcome: [
      "All eight Tanzanian entities returned to good standing with BRELA.",
      "Bank facility renewed within six weeks of the corrected filings.",
      "Penalty exposure resolved without enforcement proceedings.",
      "Group adopted a quarterly ownership refresh calendar managed with our corporate secretarial team.",
    ],
    services: ["Corporate secretarial", "Beneficial ownership filings", "Bank KYC remediation"],
  },
  {
    slug: "mortgage-enforcement-commercial-property",
    areaSlug: "banking-finance",
    title: "Security enforcement over commercial property after borrower default",
    summary:
      "A lender needed to realise its security without triggering a lengthy borrower challenge. Careful process delivered a clean sale.",
    client: "Tier 1 commercial bank",
    location: "Ilala, Dar es Salaam",
    period: "August 2024 – April 2025",
    date: "2025-04-30",
    forum: "High Court of Tanzania (Land Division)",
    image: bankingImg,
    imageAlt: "Tanzanian entrepreneur using a mobile banking application at a shop counter in Dar es Salaam",
    challenge:
      "A borrower defaulted on a facility secured by a mortgage over commercial premises. Earlier enforcement attempts by the lender had been derailed by procedural challenges to notice, and the borrower had filed a suit alleging defective demand.",
    approach: [
      "Audited the entire security file — facility letter, mortgage instrument, registration particulars and demand history — before any further enforcement step.",
      "Reissued statutory notices strictly in the form and timelines required under the Land Act and Mortgage Financing regulations.",
      "Defended the borrower's suit on the pleadings while running the enforcement process in parallel so momentum was not lost.",
      "Coordinated a transparent, valuer-supported public auction to close off any later claim of undervalue.",
    ],
    outcome: [
      "Borrower's challenge dismissed and the enforcement process upheld.",
      "Property realised at above the forced-sale valuation.",
      "Facility recovered in full including accrued interest and costs.",
      "Lender's standard notice templates revised following our review.",
    ],
    services: ["Security review", "Enforcement litigation", "Auction and realisation support"],
  },
  {
    slug: "class-b-work-permits-energy-contractor",
    areaSlug: "employment-immigration",
    title: "Class B work permits and a credible succession plan for an energy contractor",
    summary:
      "Twelve specialist expatriate roles needed permits under local content scrutiny. All were approved on first submission.",
    client: "International EPC contractor",
    location: "Dar es Salaam and Mtwara",
    period: "May 2025 – October 2025",
    date: "2025-10-14",
    forum: "Labour Commissioner and Immigration Department",
    image: employmentImg,
    imageAlt: "Employers and expatriate staff reviewing work permit paperwork in a Dar es Salaam office",
    challenge:
      "Our client won a contract requiring twelve specialist expatriate engineers on site within a single mobilisation window. Earlier applications by the client's own HR team had been refused for generic succession plans and job titles that did not match the corporate organogram.",
    approach: [
      "Rebuilt each role description so the Class B application, employment contract and organogram told one consistent story.",
      "Prepared evidenced labour market documentation showing the unavailability of the specific skills locally.",
      "Drafted a role-by-role succession plan naming identified Tanzanian counterparts, training milestones and handover dates.",
      "Sequenced residence permit and immigration steps so no engineer worked before their permit was issued.",
    ],
    outcome: [
      "All twelve Class B permits approved without a request for further information.",
      "Mobilisation met the contractual site date with no penalty exposure.",
      "Sector local content reporting accepted by the regulator at first filing.",
      "Client retained us on a rolling renewal and compliance mandate.",
    ],
    services: ["Work permit applications", "Succession planning", "Local content compliance"],
  },
  {
    slug: "pdpa-and-sector-licensing-compliance-review",
    areaSlug: "regulatory-compliance",
    title: "Data protection and licensing health check for a consumer platform",
    summary:
      "A fast-growing platform needed to fix its licensing and personal data position before a funding round diligence exercise.",
    client: "Consumer services platform",
    location: "Dar es Salaam",
    period: "September 2025 – February 2026",
    date: "2026-02-11",
    forum: "Personal Data Protection Commission and sector regulators",
    image: regulatoryImg,
    imageAlt: "Tanzanian government officials with documents outside the Ministry of Finance building",
    challenge:
      "The client had scaled quickly on the strength of a general business licence, collecting substantial customer personal data without registration as a data controller. An incoming investor's diligence questionnaire exposed both gaps weeks before signing.",
    approach: [
      "Ran a rapid regulatory mapping exercise identifying every licence, permit and registration the business model actually required.",
      "Registered the client as a data controller and drafted a Personal Data Protection Act-aligned privacy notice, consent flows and retention schedule.",
      "Put data processing agreements in place with cloud and marketing vendors, including cross-border transfer terms.",
      "Prepared a remediation timetable and disclosure schedule the investor could rely on rather than a defensive denial.",
    ],
    outcome: [
      "Data controller registration completed and privacy documentation deployed within eight weeks.",
      "Two outstanding sector licences obtained before signing.",
      "Diligence issues closed without a price adjustment or indemnity holdback.",
      "Annual compliance calendar handed over to the client's in-house team.",
    ],
    services: ["Regulatory mapping", "PDPA compliance", "Transaction diligence support"],
  },
  {
    slug: "mining-licence-transfer-and-local-content",
    areaSlug: "energy-natural-resources",
    title: "Mineral right transfer and local content plan for a mid-tier mine",
    summary:
      "A change of control over a mining licence required regulator consent, revised local content commitments and community engagement.",
    client: "Mid-tier mining company",
    location: "Geita Region",
    period: "June 2024 – May 2025",
    date: "2025-05-27",
    forum: "Mining Commission",
    image: miningImg,
    imageAlt: "Engineers reviewing plans at an open-pit mining operation in Tanzania",
    challenge:
      "An incoming shareholder wanted control of an operating mining licence. The transfer required Mining Commission approval, updated local content and corporate social responsibility plans, and reassurance for a community already sceptical after an earlier operator's withdrawal.",
    approach: [
      "Structured the transaction so regulatory consent conditions were satisfied before completion rather than as post-closing undertakings.",
      "Prepared the licence transfer application with revised local content, procurement and employment plans meeting Mining Commission expectations.",
      "Negotiated an updated corporate social responsibility plan with the district authority covering water, road and schooling commitments.",
      "Advised on free carried interest and state participation implications under the mining legislation.",
    ],
    outcome: [
      "Licence transfer approved without conditions requiring renegotiation of the deal terms.",
      "Local content plan accepted at first submission.",
      "Community memorandum signed with the district council ahead of completion.",
      "Operations continued uninterrupted through the change of control.",
    ],
    services: ["Mineral rights", "Regulatory approvals", "Local content and CSR"],
  },
  {
    slug: "commercial-debt-recovery-high-court",
    areaSlug: "civil-litigation",
    title: "Summary judgment on a supply contract debt in the Commercial Division",
    summary:
      "A supplier faced a defendant raising every possible technicality. Summary procedure cut through it in under a year.",
    client: "Industrial equipment supplier",
    location: "Dar es Salaam",
    period: "April 2025 – January 2026",
    date: "2026-01-20",
    forum: "High Court of Tanzania, Commercial Division",
    image: highCourtImg,
    imageAlt: "Advocates in robes leaving the High Court of Tanzania in Dar es Salaam",
    challenge:
      "The client delivered equipment against signed delivery notes and an acknowledged statement of account, but the buyer refused payment and signalled it would defend on quality, jurisdiction and limitation grounds — a strategy designed to delay rather than to win.",
    approach: [
      "Filed a summary suit supported by the acknowledgement of debt, removing the need for a full trial on liability.",
      "Applied for an attachment before judgment over identified assets to protect recovery prospects.",
      "Met the technical objections head-on in preliminary submissions rather than allowing a separate objection track to develop.",
      "Kept a settlement window open throughout, with clear numbers the defendant could accept at any stage.",
    ],
    outcome: [
      "Leave to defend refused and judgment entered for the full principal sum.",
      "Interest and costs awarded to the client.",
      "Recovery completed through negotiated instalments backed by the judgment.",
      "Total elapsed time from filing to payment: nine months.",
    ],
    services: ["Commercial litigation", "Summary procedure", "Judgment enforcement"],
  },
  {
    slug: "trade-mark-portfolio-and-counterfeit-enforcement",
    areaSlug: "intellectual-property",
    title: "Trade mark protection and counterfeit seizure for a consumer brand",
    summary:
      "Counterfeits were eroding a household brand. Registration clean-up plus enforcement removed them from the main trade channels.",
    client: "Tanzanian consumer goods manufacturer",
    location: "Dar es Salaam and Arusha",
    period: "November 2024 – August 2025",
    date: "2025-08-19",
    forum: "BRELA Registrar of Trade Marks and Fair Competition Commission",
    image: ipImg,
    imageAlt: "Trade mark and intellectual property documents on a lawyer's desk",
    challenge:
      "Counterfeit packaging closely imitating our client's flagship product appeared across informal markets. The client's own trade mark registrations covered only one class and one mark variant, leaving the current packaging largely unprotected.",
    approach: [
      "Audited the existing portfolio and filed fresh applications covering the current word mark, device and packaging trade dress across the relevant classes.",
      "Recorded the marks for customs border enforcement to intercept imported counterfeits.",
      "Issued cease and desist notices to identified distributors, offering a wind-down window for genuine stock.",
      "Coordinated with the Fair Competition Commission on market inspections and seizures against persistent infringers.",
    ],
    outcome: [
      "Portfolio expanded from two to eleven registrations covering the live product range.",
      "Counterfeit product removed from the three largest wholesale channels.",
      "Two consignments intercepted at the border before entering the market.",
      "No court proceedings required against the majority of distributors.",
    ],
    services: ["Trade mark filing", "Border enforcement", "Anti-counterfeiting"],
  },
  {
    slug: "tra-tax-assessment-objection-and-settlement",
    areaSlug: "tax-law",
    title: "Reducing a disputed TRA assessment on transfer pricing grounds",
    summary:
      "An assessment threatened a manufacturer's cash position. A documented objection cut the exposure substantially.",
    client: "Manufacturing subsidiary of a foreign group",
    location: "Dar es Salaam",
    period: "October 2024 – September 2025",
    date: "2025-09-16",
    forum: "Tanzania Revenue Authority and Tax Revenue Appeals Board",
    image: taxImg,
    imageAlt: "Tax documents, calculator and financial statements on a desk",
    challenge:
      "The Tanzania Revenue Authority issued an assessment disallowing management fees and royalties paid to the parent company, treating them as non-deductible and raising withholding tax and penalty exposure that exceeded a full year of the subsidiary's profit.",
    approach: [
      "Filed a timely notice of objection with the required deposit position negotiated to protect working capital.",
      "Commissioned and reviewed contemporaneous transfer pricing documentation benchmarking the intra-group charges.",
      "Assembled evidence of services actually rendered — timesheets, deliverables and correspondence — rather than relying on the intercompany agreement alone.",
      "Engaged the assessment team directly in a technical meeting before escalating to the Appeals Board.",
    ],
    outcome: [
      "Assessment reduced by the substantial majority of the disputed amount at objection stage.",
      "Penalty element waived on the basis of demonstrated good faith and documentation.",
      "Remaining balance settled under an agreed instalment arrangement.",
      "Transfer pricing policy and documentation cycle put on an annual footing.",
    ],
    services: ["Tax objections and appeals", "Transfer pricing", "Revenue authority engagement"],
  },
  {
    slug: "matrimonial-property-division-and-custody",
    areaSlug: "family-law",
    title: "Matrimonial property division and child custody resolved by consent",
    summary:
      "A contested separation involving jointly acquired property was settled without exposing the children to a courtroom battle.",
    client: "Individual client (name withheld)",
    location: "Dar es Salaam",
    period: "February 2025 – December 2025",
    date: "2025-12-05",
    forum: "Conciliation board and Resident Magistrate's Court",
    image: familyImg,
    imageAlt: "Family law consultation between an advocate and a client",
    challenge:
      "Our client sought division of matrimonial property including a family home and a jointly operated business, alongside custody of two school-age children. The other party disputed our client's non-monetary contribution to the acquisition of the home.",
    approach: [
      "Completed the mandatory conciliation board process properly, preserving the client's position for court if needed.",
      "Documented non-monetary contribution — homemaking, business administration and childcare — as recognised under the Law of Marriage Act.",
      "Valued the family home and the business independently so negotiations proceeded from agreed numbers.",
      "Kept the children's schooling stability at the centre of the custody proposal rather than treating access as a bargaining chip.",
    ],
    outcome: [
      "Consent order recognising our client's contribution and awarding an equitable share of the matrimonial property.",
      "Custody granted to our client with a structured, workable access schedule.",
      "Maintenance terms agreed and recorded as enforceable orders.",
      "No contested trial, and the children were never required to testify.",
    ],
    services: ["Matrimonial property", "Custody and maintenance", "Conciliation and settlement"],
  },
  {
    slug: "eia-certificate-and-community-engagement",
    areaSlug: "environmental-law",
    title: "Securing an EIA certificate for a coastal processing facility",
    summary:
      "An environmental impact approval had stalled amid community objections. Structured engagement unlocked the certificate.",
    client: "Agro-processing investor",
    location: "Coast Region",
    period: "January 2024 – March 2025",
    date: "2025-03-12",
    forum: "National Environment Management Council",
    image: environmentImg,
    imageAlt: "Coastal environmental landscape in Tanzania with mangroves and open water",
    challenge:
      "The investor's environmental impact assessment had been returned twice by the National Environment Management Council following objections from neighbouring communities over effluent discharge and water abstraction. Construction financing was conditional on the certificate.",
    approach: [
      "Re-scoped the EIA with the appointed experts so the discharge and abstraction issues were addressed directly rather than deferred to conditions.",
      "Designed and documented a genuine public participation process, including recorded village meetings and a written response to each objection.",
      "Negotiated an environmental management plan with measurable monitoring commitments and a community grievance mechanism.",
      "Coordinated the parallel water use permit with the basin water board so approvals landed together.",
    ],
    outcome: [
      "EIA certificate issued with workable, negotiated conditions.",
      "Community objections withdrawn following the engagement process.",
      "Water use permit granted in the same quarter.",
      "Financing condition satisfied and construction commenced on the revised schedule.",
    ],
    services: ["Environmental permitting", "Community engagement", "Environmental compliance"],
  },
  {
    slug: "tcra-licensing-for-digital-service-provider",
    areaSlug: "telecommunications-technology",
    title: "TCRA licensing and cross-border data terms for a digital service provider",
    summary:
      "A regional technology provider needed to serve Tanzanian customers lawfully, with hosting outside the country.",
    client: "Regional software and connectivity provider",
    location: "Dar es Salaam",
    period: "July 2025 – January 2026",
    date: "2026-01-29",
    forum: "Tanzania Communications Regulatory Authority",
    image: telecomImg,
    imageAlt: "Telecommunications infrastructure and data connectivity in Tanzania",
    challenge:
      "The client was already serving Tanzanian business customers from a regional platform hosted abroad, without local licensing. A prospective public sector customer required proof of TCRA authorisation and lawful cross-border data handling before contracting.",
    approach: [
      "Assessed the service against the converged licensing framework to identify the correct licence category and avoid over-licensing.",
      "Incorporated a Tanzanian entity with the shareholding and local participation the licence category required.",
      "Prepared the licence application with network architecture, quality of service and consumer protection documentation.",
      "Drafted cross-border data transfer terms and a hosting notification consistent with the Personal Data Protection Act.",
    ],
    outcome: [
      "Licence granted within the regulator's standard processing window.",
      "Local entity established and operational before award of the public sector contract.",
      "Cross-border hosting retained, with compliant transfer safeguards in place.",
      "Client now bidding for further public sector work on the strength of its licensed status.",
    ],
    services: ["Telecoms licensing", "Corporate establishment", "Data transfer compliance"],
  },
  {
    slug: "port-logistics-joint-venture-and-supply-contracts",
    areaSlug: "corporate-commercial",
    title: "Structuring a port logistics joint venture at Dar es Salaam Port",
    summary:
      "A foreign operator and a Tanzanian logistics firm needed a durable joint venture, with deadlock and exit terms that hold.",
    client: "Joint venture partners (logistics)",
    location: "Dar es Salaam Port",
    period: "March 2024 – February 2025",
    date: "2025-02-26",
    forum: "Transactional",
    image: portTradeImg,
    imageAlt: "Container cranes and cargo ship at Dar es Salaam Port at sunrise",
    challenge:
      "The partners had agreed heads of terms but no mechanism for deadlock, capital calls or exit. The foreign partner also needed comfort on repatriation of profits and on the enforceability of the arbitration clause.",
    approach: [
      "Structured the joint venture vehicle and shareholding to satisfy both local participation expectations and investor protections.",
      "Drafted a shareholders' agreement with reserved matters, capital call mechanics, deadlock resolution and pre-emption rights.",
      "Negotiated the operating and services agreements linking the JV to each partner's existing business.",
      "Advised on Bank of Tanzania requirements for dividend repatriation and on a seat and rules selection that is enforceable under the New York Convention.",
    ],
    outcome: [
      "Joint venture incorporated and operational within eleven months of first instruction.",
      "Full suite of transaction documents executed, including services and secondment agreements.",
      "Deadlock and exit mechanics tested and accepted by both partners' boards.",
      "Ongoing corporate secretarial and commercial contracting support retained.",
    ],
    services: ["Joint ventures", "Shareholders' agreements", "Commercial contracting"],
  },
  {
    slug: "board-level-mediation-family-owned-business",
    areaSlug: "alternative-dispute-resolution",
    title: "Mediating a shareholder deadlock in a family-owned business",
    summary:
      "Three siblings deadlocked over control of a profitable trading company. Mediation preserved both the business and the family.",
    client: "Family-owned trading company",
    location: "Dar es Salaam",
    period: "September 2025 – March 2026",
    date: "2026-03-04",
    forum: "Private mediation",
    image: disputeImg,
    imageAlt: "A mediator guiding two business parties to agreement in a Dar es Salaam boardroom",
    challenge:
      "Following the founder's death, three sibling shareholders held equal stakes with no casting vote. Board meetings had failed for eight months, suppliers were withdrawing credit and one sibling had begun preparing a winding-up petition.",
    approach: [
      "Persuaded all parties to pause the petition and enter private mediation with an agreed independent mediator.",
      "Separated the commercial questions (management, remuneration, dividends) from the inheritance questions so each could be resolved on its own terms.",
      "Used an independent valuation as the shared reference point for any buy-out scenario.",
      "Drafted the settlement as an amended shareholders' agreement with a permanent deadlock-breaking mechanism, not just a one-off compromise.",
    ],
    outcome: [
      "Winding-up petition withdrawn before filing.",
      "One sibling exited on valued terms; two continued as operating shareholders.",
      "Supplier credit lines restored within the quarter.",
      "Business retained its workforce and continued trading throughout.",
    ],
    services: ["Mediation", "Shareholder disputes", "Governance restructuring"],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

export const caseStudiesForArea = (areaSlug: string) =>
  caseStudies.filter((c) => c.areaSlug === areaSlug);
