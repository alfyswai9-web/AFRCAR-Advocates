import {
  ShoppingBag,
  Zap,
  Landmark,
  Factory,
  ShieldCheck,
  Building,
  Cpu,
  MoreHorizontal,
  type LucideIcon,
} from "lucide-react";

import imgConsumer from "@/assets/sector-consumer-goods-retail.jpg";
import imgEnergy from "@/assets/sector-energy-natural-resources.jpg";
import imgFinancial from "@/assets/sector-financial-services.jpg";
import imgIndustrials from "@/assets/sector-industrials.jpg";
import imgInsurance from "@/assets/sector-insurance.jpg";
import imgRealEstate from "@/assets/sector-real-estate.jpg";
import imgTechnology from "@/assets/sector-technology.jpg";
import imgOther from "@/assets/sector-other-sectors.jpg";

export type Sector = {
  slug: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  title: string;
  tagline: string;
  shortDesc: string;
  overview: string;
  services: { title: string; desc: string }[];
  regulators: string[];
  relatedPractices: string[];
};

export const sectors: Sector[] = [
  {
    slug: "consumer-goods-retail",
    image: imgConsumer,
    imageAlt: "Shoppers in a modern Tanzanian supermarket aisle stocked with consumer goods",
    icon: ShoppingBag,
    title: "Consumer Goods & Retail",
    tagline: "Counsel for FMCG, distribution, and retail across Tanzania.",
    shortDesc: "Advisory for FMCG, distribution networks, and retail chains across Tanzania.",
    overview:
      "We advise manufacturers, distributors, importers, and retail chains operating across Tanzania and the East African Community. Our team combines commercial pragmatism with deep familiarity with TBS, TFDA, FCC, and TRA requirements to keep products moving and brands protected.",
    services: [
      { title: "Distribution & Franchise Agreements", desc: "Drafting and negotiating exclusive and non-exclusive distribution, agency, and franchise contracts." },
      { title: "Product Compliance & Labelling", desc: "TBS standards, TFDA registration, weights & measures, and consumer protection compliance." },
      { title: "Competition & Consumer Protection", desc: "Fair Competition Commission filings, merger notifications, and unfair trade defence." },
      { title: "Trademark & Brand Protection", desc: "Registration with BRELA, anti-counterfeit enforcement, and IP licensing." },
      { title: "Supply Chain Disputes", desc: "Recovery actions, breach of supply contracts, and cross-border trade disputes." },
    ],
    regulators: ["TBS", "TFDA", "FCC", "BRELA", "TRA"],
    relatedPractices: ["Corporate Law", "Civil Litigation", "Banking & Finance"],
  },
  {
    slug: "energy-natural-resources",
    image: imgEnergy,
    imageAlt: "Solar farm and power transmission lines across the Tanzanian savannah at sunset",
    icon: Zap,
    title: "Energy & Natural Resources",
    tagline: "Oil, gas, mining, and renewables — from licence to litigation.",
    shortDesc: "Oil, gas, mining, and renewable energy regulatory and transactional support.",
    overview:
      "Tanzania's energy and extractives sectors operate under a distinctive local-content and revenue-sharing framework. We advise IOCs, mining houses, EPC contractors, and IPPs on licensing, joint ventures, PSAs, and disputes before the Mining Commission, EWURA, and the High Court.",
    services: [
      { title: "Mining Licences & Title", desc: "Prospecting, mining, and processing licence applications and transfers under the Mining Act." },
      { title: "PSAs & Production Sharing", desc: "Negotiating production sharing agreements with TPDC and joint operating agreements." },
      { title: "Power Purchase Agreements", desc: "PPAs with TANESCO, REA off-grid projects, and EWURA tariff approvals." },
      { title: "Local Content Compliance", desc: "Structuring local equity participation and procurement under local content regulations." },
      { title: "Environmental & Social", desc: "NEMC EIA approvals, community development agreements, and ESG advisory." },
    ],
    regulators: ["Mining Commission", "EWURA", "TPDC", "NEMC", "TANESCO"],
    relatedPractices: ["Corporate Law", "Land & Property", "Civil Litigation"],
  },
  {
    slug: "financial-services",
    image: imgFinancial,
    imageAlt: "Modern bank tower in the Dar es Salaam city skyline",
    icon: Landmark,
    title: "Financial Services",
    tagline: "Banking, capital markets, fintech, and microfinance counsel.",
    shortDesc: "Banking, capital markets, fintech, and microfinance regulatory counsel.",
    overview:
      "We act for commercial banks, microfinance institutions, mobile money operators, SACCOS, and fintech start-ups. Our practice covers BoT licensing, CMSA filings, AML/CFT compliance, and recovery proceedings before the Commercial Division of the High Court.",
    services: [
      { title: "Banking Licensing", desc: "BoT licence applications, ownership changes, and prudential compliance." },
      { title: "Capital Markets", desc: "DSE listings, bond issuances, and CMSA disclosure obligations." },
      { title: "Fintech & Mobile Money", desc: "Payment system licensing, e-money regulations, and partnership structuring." },
      { title: "AML, CFT & Data Protection", desc: "FIU compliance programmes and Personal Data Protection Act readiness." },
      { title: "Debt Recovery & Enforcement", desc: "Mortgage realisation, summary suits, and insolvency proceedings." },
    ],
    regulators: ["Bank of Tanzania", "CMSA", "DSE", "FIU", "TIRA"],
    relatedPractices: ["Banking & Finance", "Civil Litigation", "Corporate Law"],
  },
  {
    slug: "industrials",
    image: imgIndustrials,
    imageAlt: "Workers in safety gear inside a Tanzanian manufacturing plant",
    icon: Factory,
    title: "Industrials",
    tagline: "Manufacturing, construction, and infrastructure advisory.",
    shortDesc: "Manufacturing, construction, and infrastructure project advisory.",
    overview:
      "We support manufacturers, EPC contractors, and infrastructure sponsors across Tanzania's industrial corridor — from EPZA-licensed plants in Dar es Salaam to SGR and port-related projects. Our work spans project structuring, FIDIC contracts, and dispute resolution.",
    services: [
      { title: "EPC & FIDIC Contracts", desc: "Drafting and negotiating Red, Yellow, and Silver Book contracts with adjudication clauses." },
      { title: "EPZA & SEZ Licensing", desc: "Export Processing Zones and Special Economic Zones investment incentives." },
      { title: "OSHA & Workplace Safety", desc: "Occupational Safety and Health Authority compliance and incident response." },
      { title: "Procurement & PPP", desc: "PPRA-compliant tendering and Public-Private Partnership structuring." },
      { title: "Construction Disputes", desc: "Arbitration before NCC, TIArb, and ad-hoc tribunals." },
    ],
    regulators: ["EPZA", "OSHA", "PPRA", "NEMC", "NCC"],
    relatedPractices: ["Corporate Law", "Employment Law", "Civil Litigation"],
  },
  {
    slug: "insurance",
    image: imgInsurance,
    imageAlt: "Container ships and cranes at Dar es Salaam port",
    icon: ShieldCheck,
    title: "Insurance",
    tagline: "Insurance regulation, claims, and reinsurance counsel.",
    shortDesc: "Insurance regulation, claims disputes, and reinsurance arrangements.",
    overview:
      "We act for insurers, reinsurers, brokers, and corporate insureds on regulatory matters before TIRA and on contentious claims across motor, marine, life, and bancassurance lines. Our team is regularly briefed on subrogation and recovery actions.",
    services: [
      { title: "TIRA Licensing & Compliance", desc: "Insurer, broker, and bancassurance agent licensing and ongoing reporting." },
      { title: "Policy Drafting & Wordings", desc: "Bespoke commercial policy wordings aligned with the Insurance Act 2009." },
      { title: "Claims & Coverage Disputes", desc: "Defending and prosecuting claims in court and arbitration." },
      { title: "Reinsurance & Treaties", desc: "Facultative and treaty reinsurance arrangements with regional reinsurers." },
      { title: "Subrogation & Recovery", desc: "Post-payment recovery actions against third parties and carriers." },
    ],
    regulators: ["TIRA", "Bank of Tanzania", "FIU"],
    relatedPractices: ["Civil Litigation", "Banking & Finance", "Corporate Law"],
  },
  {
    slug: "real-estate",
    image: imgRealEstate,
    imageAlt: "Apartment towers under construction in Dar es Salaam",
    icon: Building,
    title: "Real Estate",
    tagline: "Land, development, and property dispute counsel.",
    shortDesc: "Land acquisition, development, leasing, and property dispute resolution.",
    overview:
      "Land in Tanzania is governed by the Land Act and Village Land Act, with rights of occupancy granted by the State. We guide developers, investors, and landowners through acquisition, derivative titles, and disputes before the Land Division of the High Court.",
    services: [
      { title: "Title Investigation & Conveyancing", desc: "Due diligence at the Ministry of Lands and registration of transfers." },
      { title: "Derivative Rights for Foreigners", desc: "Structuring through TIC-issued derivative rights of occupancy." },
      { title: "Lease & Development Agreements", desc: "Commercial leases, joint development agreements, and off-plan sales." },
      { title: "Compulsory Acquisition", desc: "Compensation negotiations and challenges to government acquisition." },
      { title: "Land Disputes", desc: "Boundary, ownership, and customary land claims before Land Tribunals." },
    ],
    regulators: ["Ministry of Lands", "TIC", "NEMC", "Local Government Authorities"],
    relatedPractices: ["Land & Property", "Civil Litigation", "Corporate Law"],
  },
  {
    slug: "technology",
    image: imgTechnology,
    imageAlt: "Young Tanzanian tech professionals working on laptops in a coworking space",
    icon: Cpu,
    title: "Technology",
    tagline: "Data, IP, e-commerce, and emerging tech regulation.",
    shortDesc: "Data protection, IP, e-commerce, and emerging tech regulatory guidance.",
    overview:
      "Tanzania's digital economy operates under the EPOCA framework, the Personal Data Protection Act 2022, and TCRA licensing. We advise software companies, telcos, payment platforms, and start-ups on compliance, IP protection, and commercial contracts.",
    services: [
      { title: "Data Protection Compliance", desc: "PDPC registration, DPIAs, and data subject rights frameworks." },
      { title: "TCRA Licensing", desc: "Application service licences, content service licences, and SIM registration compliance." },
      { title: "SaaS & Platform Agreements", desc: "Master services, EULAs, and cross-border data transfer terms." },
      { title: "IP & Software Protection", desc: "Copyright, trademarks via BRELA, and trade secret programmes." },
      { title: "Cybercrime & Incident Response", desc: "Advice under the Cybercrimes Act and breach notification handling." },
    ],
    regulators: ["TCRA", "PDPC", "BRELA", "FCC"],
    relatedPractices: ["Corporate Law", "Civil Litigation"],
  },
  {
    slug: "other-sectors",
    image: imgOther,
    imageAlt: "Freight trucks on a highway beside green farmland in rural Tanzania",
    icon: MoreHorizontal,
    title: "Other Sectors",
    tagline: "Tailored counsel across agriculture, transport, hospitality, healthcare, and beyond.",
    shortDesc: "Tailored counsel across agriculture, transport, hospitality, healthcare, and beyond.",
    overview:
      "Beyond our core sectors, we regularly advise clients in agribusiness, logistics and transport, hospitality and tourism, healthcare, education, and NGOs. Each engagement is staffed with lawyers who understand the regulator and the commercial reality.",
    services: [
      { title: "Agribusiness", desc: "Out-grower schemes, TPRI compliance, and agricultural land leases." },
      { title: "Transport & Logistics", desc: "SUMATRA/LATRA licensing, freight contracts, and cargo claims." },
      { title: "Hospitality & Tourism", desc: "TTB licensing, hotel management agreements, and concession structuring." },
      { title: "Healthcare", desc: "Pharmacy Council, TFDA, and medical practitioner regulatory advisory." },
      { title: "NGOs & Civil Society", desc: "Registration, compliance with the NGO Act, and donor agreement review." },
    ],
    regulators: ["LATRA", "TTB", "TFDA", "Registrar of NGOs"],
    relatedPractices: ["Corporate Law", "Employment Law", "Land & Property"],
  },
];

export const getSector = (slug: string) => sectors.find((s) => s.slug === slug);