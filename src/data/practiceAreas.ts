export interface PracticeService {
  title: string;
  desc: string;
}

export interface PracticeArea {
  slug: string;
  title: string;
  tagline: string;
  overview: string;
  keyServices: PracticeService[];
  experience: string[];
}

export const practiceAreas: PracticeArea[] = [
  {
    slug: "real-estate",
    title: "Real Estate",
    tagline: "Securing land and property interests across Tanzania.",
    overview:
      "Tanzania's land tenure system — with its mix of granted rights of occupancy, customary tenure and derivative titles — demands careful navigation. We advise developers, investors, lenders and individuals on every stage of the property lifecycle, from due diligence and acquisition through to development, leasing and dispute resolution.",
    keyServices: [
      { title: "Land acquisition & due diligence", desc: "Title searches, ownership verification and risk assessment before you commit capital." },
      { title: "Conveyancing & derivative titles", desc: "Transfers, grants of right of occupancy, and registration at the land registry." },
      { title: "Leasing & tenancy", desc: "Commercial and residential leases, renewals, rent review and termination." },
      { title: "Property & land disputes", desc: "Boundary disputes, title conflicts and representation before the Land Division of the High Court and District Land and Housing Tribunals." },
    ],
    experience: [
      "Cleared overlapping title claims on a residential development parcel in Arusha, allowing construction to resume.",
      "Acted for lenders on mortgage documentation and enforcement over commercial properties in Dar es Salaam.",
      "Advised a hospitality investor on long-term lease structuring for a coastal development site.",
    ],
  },
  {
    slug: "alternative-dispute-resolution",
    title: "Alternative Dispute Resolution",
    tagline: "Resolving disputes efficiently, outside the courtroom.",
    overview:
      "Litigation is not always the best route. We represent clients in mediation, negotiation and arbitration — including proceedings before the Tanzania Institute of Arbitrators (TIArb), the National Construction Council (NCC) arbitration panels and ad-hoc tribunals — to reach commercially sensible outcomes faster and at lower cost.",
    keyServices: [
      { title: "Mediation & negotiation", desc: "Structured settlement discussions designed around your commercial objectives." },
      { title: "Domestic arbitration", desc: "Advocacy before TIArb, NCC and ad-hoc arbitral tribunals." },
      { title: "Arbitration clause drafting", desc: "Dispute resolution clauses that protect your position before disputes arise." },
      { title: "Enforcement of awards", desc: "Recognition and enforcement of arbitral awards through the Tanzanian courts." },
    ],
    experience: [
      "Resolved a construction payment dispute through NCC arbitration, avoiding a multi-year court process.",
      "Secured a negotiated settlement in a High Court commercial claim that protected the client's working capital.",
      "Drafted arbitration frameworks for joint venture agreements in the energy sector.",
    ],
  },
  {
    slug: "corporate-commercial",
    title: "Corporate & Commercial",
    tagline: "Practical counsel for doing business in Tanzania.",
    overview:
      "From company formation to complex restructurings, we act as commercial partners to businesses at every stage. Our advice combines technical company law expertise under the Companies Act with a clear-eyed view of what makes commercial sense for your organisation.",
    keyServices: [
      { title: "Company formation & BRELA filings", desc: "Incorporation, statutory compliance and corporate secretarial support." },
      { title: "Mergers & acquisitions", desc: "Due diligence, transaction structuring, share and asset purchase agreements." },
      { title: "Shareholder & joint venture agreements", desc: "Governance frameworks that prevent disputes before they start." },
      { title: "Commercial contracts", desc: "Supply, distribution, agency and service agreements tailored to your trade." },
    ],
    experience: [
      "Folded three trading entities into a single holding structure ahead of outside investment, closing on schedule with clean due diligence.",
      "Advised on a cross-border supply arrangement for a consumer goods distributor.",
      "Acted as ongoing commercial counsel to manufacturing and logistics groups.",
    ],
  },
  {
    slug: "banking-finance",
    title: "Banking & Finance",
    tagline: "Precise documentation for secure lending.",
    overview:
      "We advise banks, microfinance institutions and borrowers on lending transactions, security packages and regulatory compliance with the Bank of Tanzania (BoT) framework. Our focus is documentation that stands up to enforcement and regulatory scrutiny.",
    keyServices: [
      { title: "Lending transactions", desc: "Facility letters, loan agreements and syndicated lending documentation." },
      { title: "Security documentation", desc: "Debentures, mortgages, charges and guarantees drafted for enforceability." },
      { title: "BoT regulatory advisory", desc: "Licensing, prudential requirements and compliance reviews for financial institutions." },
      { title: "Debt recovery", desc: "Enforcement of security and recovery actions through the courts." },
    ],
    experience: [
      "Standardised the full security documentation suite for a Lake Zone microfinance institution, passing regulatory review with no adverse findings.",
      "Advised on security perfection for a multi-lender commercial facility.",
      "Recovered outstanding facilities through negotiated restructuring and, where necessary, enforcement.",
    ],
  },
  {
    slug: "employment-immigration",
    title: "Employment & Immigration",
    tagline: "Compliant workplaces, mobile talent.",
    overview:
      "We help employers build compliant HR frameworks under the Employment and Labour Relations Act and represent them before the Commission for Mediation and Arbitration (CMA) and the Labour Court. We also manage work and residence permits for expatriate staff.",
    keyServices: [
      { title: "Employment contracts & policies", desc: "Contracts, staff handbooks, disciplinary and redundancy procedures." },
      { title: "Workplace disputes", desc: "Representation at the CMA and Labour Court in unfair termination and discrimination claims." },
      { title: "Work & residence permits", desc: "Applications and renewals for expatriate employees and their dependants." },
      { title: "Restructuring & redundancy", desc: "Lawful retrenchment processes, severance and consultation." },
    ],
    experience: [
      "Audited and rewrote the HR framework of a 400-staff manufacturing group, sharply reducing CMA exposure.",
      "Successfully defended contested CMA referrals for multiple employers.",
      "Managed permit portfolios for expatriate teams in energy and construction projects.",
    ],
  },
  {
    slug: "regulatory-compliance",
    title: "Regulatory & Compliance",
    tagline: "Staying ahead of the regulator.",
    overview:
      "Tanzania's regulated sectors demand proactive compliance. We design and implement compliance programmes covering sector licensing, anti-money laundering (AML/CFT), data protection under the Personal Data Protection Act, and ongoing regulatory engagement.",
    keyServices: [
      { title: "Sector licensing", desc: "Applications and renewals before EWURA, TCRA, BoT, BRELA and other regulators." },
      { title: "AML/CFT programmes", desc: "Policies, training and reporting frameworks under anti-money laundering legislation." },
      { title: "Data protection", desc: "Registration, policies and breach response under the Personal Data Protection Act." },
      { title: "Compliance audits", desc: "Gap analyses and remediation plans across regulated operations." },
    ],
    experience: [
      "Built an AML/CFT compliance programme for a financial services provider ahead of regulatory inspection.",
      "Guided a technology company through data protection registration and policy rollout.",
      "Secured multi-regulator approvals for a project spanning energy and telecoms licensing.",
    ],
  },
  {
    slug: "energy-natural-resources",
    title: "Energy & Natural Resources",
    tagline: "Powering projects from licence to energisation.",
    overview:
      "We advise on mining, oil & gas and renewable energy projects across their full lifecycle: licensing, production sharing agreements, power purchase agreements, local content compliance and project land rights, with deep familiarity with EWURA, the Mining Commission and PURA processes.",
    keyServices: [
      { title: "Mining licences & PSAs", desc: "Licence applications, production sharing agreements and joint operating arrangements." },
      { title: "Power purchase agreements", desc: "Negotiation and review of offtake terms for generation projects." },
      { title: "Local content compliance", desc: "Local content plans and reporting under sector legislation." },
      { title: "Renewable energy projects", desc: "EWURA licensing, land rights and project documentation for solar and wind." },
    ],
    experience: [
      "Sequenced EWURA licensing, land rights and local content approvals for a utility-scale solar project to financial close.",
      "Advised a mining services company on licence compliance and community agreements.",
      "Negotiated power offtake terms alongside technical advisers on a renewable project.",
    ],
  },
  {
    slug: "civil-litigation",
    title: "Civil Litigation",
    tagline: "Firm, strategic advocacy before the courts.",
    overview:
      "When disputes must be fought, we fight them well. We represent clients in commercial disputes, debt recovery, land litigation and contractual claims before the High Court and subordinate courts, with a strategy-first approach that keeps cost and timeline under control.",
    keyServices: [
      { title: "Commercial disputes", desc: "Contract claims, shareholder disputes and business torts." },
      { title: "Debt recovery", desc: "Demand, suit and execution against defaulting counterparties." },
      { title: "Land litigation", desc: "Title and boundary disputes before the Land Division and tribunals." },
      { title: "Appeals & judicial review", desc: "Appellate advocacy and challenges to administrative decisions." },
    ],
    experience: [
      "Defended a wholesale distributor in a High Court Commercial Division claim to a favourable settlement.",
      "Recovered substantial trade debts for suppliers through coordinated recovery actions.",
      "Cleared a contested land title through the Land Division after years of stalemate.",
    ],
  },
  {
    slug: "intellectual-property",
    title: "Intellectual Property",
    tagline: "Protecting the value of your ideas and brand.",
    overview:
      "We register, protect and enforce intellectual property rights in Tanzania — from trademark filings with BRELA to anti-counterfeit enforcement and IP licensing — so that your brand and creative work remain yours.",
    keyServices: [
      { title: "Trademark registration", desc: "Word and device mark filings with BRELA across the right classes." },
      { title: "Copyright protection", desc: "Advisory and enforcement for creative and digital works." },
      { title: "Anti-counterfeit enforcement", desc: "Cease and desist actions and market enforcement against infringers." },
      { title: "IP licensing", desc: "Licensing, franchising and assignment agreements that monetise your IP safely." },
    ],
    experience: [
      "Registered and enforced trademarks for a Zanzibar textile label, halting two persistent infringers.",
      "Advised a technology firm on software licensing and IP ownership in development contracts.",
      "Conducted brand-protection audits for consumer goods distributors.",
    ],
  },
  {
    slug: "tax-law",
    title: "Tax Law",
    tagline: "Clear positions on complex tax questions.",
    overview:
      "We advise businesses and individuals on tax planning, compliance and disputes with the Tanzania Revenue Authority (TRA) — from objections and appeals before the Tax Revenue Appeals Board (TRAB) to transfer pricing and cross-border structuring.",
    keyServices: [
      { title: "Tax planning & advisory", desc: "Structuring transactions and operations for legitimate tax efficiency." },
      { title: "TRA dispute resolution", desc: "Objections, negotiations and settlement of assessments." },
      { title: "TRAB & appeals", desc: "Representation before the Tax Revenue Appeals Board and beyond." },
      { title: "Transfer pricing", desc: "Documentation and defence of related-party pricing policies." },
    ],
      experience: [
      "Secured a substantial reduction of a three-year TRA assessment for a professional services firm, with a manageable payment schedule.",
      "Advised on VAT and withholding treatment for a cross-border services arrangement.",
      "Prepared transfer pricing documentation for a group with regional operations.",
    ],
  },
  {
    slug: "family-law",
    title: "Family Law",
    tagline: "Compassionate counsel when it matters most.",
    overview:
      "Family matters require both legal precision and human understanding. We handle marriage and divorce, child custody and maintenance, estate planning and succession under Tanzanian law — protecting your interests while preserving what matters.",
    keyServices: [
      { title: "Marriage & divorce", desc: "Petitions, separation agreements and matrimonial property division." },
      { title: "Child custody & maintenance", desc: "Custody arrangements and maintenance orders centred on the child's welfare." },
      { title: "Estate planning & wills", desc: "Wills, trusts and succession planning for family assets." },
      { title: "Probate & administration", desc: "Grants of probate and letters of administration of estates." },
    ],
    experience: [
      "Negotiated a custody and property settlement that preserved the client's relationship with their children.",
      "Administered a contested multi-property estate to distribution among heirs.",
      "Advised on cross-border maintenance enforcement for a client with dependants abroad.",
    ],
  },
  {
    slug: "environmental-law",
    title: "Environmental Law",
    tagline: "Legal foundations for sustainable projects.",
    overview:
      "We support developers, investors and NGOs on environmental compliance and green project finance — from environmental impact assessments and NEMC licensing to climate finance documentation and environmental dispute resolution.",
    keyServices: [
      { title: "Environmental impact assessments", desc: "EIA processes and environmental management plans for projects." },
      { title: "Licensing & compliance", desc: "NEMC approvals, environmental audits and ongoing compliance." },
      { title: "Climate finance", desc: "Legal documentation for green bonds, carbon credits and climate funds." },
      { title: "Environmental disputes", desc: "Representation in environmental claims and regulatory enforcement matters." },
    ],
    experience: [
      "Coordinated EIA approval for an infrastructure project on a tight construction programme.",
      "Advised a developer on carbon credit documentation for a reforestation initiative.",
      "Defended a manufacturer in an environmental compliance enforcement action.",
    ],
  },
  {
    slug: "telecommunications-technology",
    title: "Telecommunications & Technology",
    tagline: "Counsel for Tanzania's digital economy.",
    overview:
      "We advise telecoms operators, fintechs and technology companies on TCRA licensing, fintech regulation, data protection, infrastructure agreements and technology transactions — helping innovators navigate a fast-evolving regulatory landscape.",
    keyServices: [
      { title: "TCRA licensing", desc: "Network, service and application licences before the communications regulator." },
      { title: "Fintech regulation", desc: "Payment systems, mobile money and digital lending compliance." },
      { title: "Data protection", desc: "Compliance with the Personal Data Protection Act for digital businesses." },
      { title: "Technology transactions", desc: "SaaS, software development, and telecom infrastructure agreements." },
    ],
    experience: [
      "Advised a fintech on licensing and compliance for a digital lending product launch.",
      "Negotiated tower infrastructure agreements for a telecoms infrastructure provider.",
      "Guided a SaaS company through data protection registration and cross-border data transfers.",
    ],
  },
];

export const getPracticeArea = (slug: string) => practiceAreas.find((p) => p.slug === slug);
