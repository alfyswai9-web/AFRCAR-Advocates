export interface Testimonial {
  slug: string;
  name: string;
  role: string;
  city: string;
  category: string;
  quote: string;
  stars: number;
  /** Full testimonial narrative shown on the detail page */
  fullStory: string[];
  /** Short author profile snippet */
  author: {
    about: string;
    organisation: string;
    industry: string;
  };
  matter: {
    service: string;
    year: string;
    outcome: string;
  };
}

export const categories = [
  "All",
  "Real Estate",
  "Alternative Dispute Resolution",
  "Corporate & Commercial",
  "Banking & Finance",
  "Employment & Immigration",
  "Regulatory & Compliance",
  "Energy & Natural Resources",
  "Civil Litigation",
  "Intellectual Property",
  "Tax Law",
  "Family Law",
  "Environmental Law",
  "Telecommunications & Technology",
];

export const testimonials: Testimonial[] = [
  {
    slug: "grace-mwakasege",
    name: "Grace Mwakasege",
    role: "Business Owner",
    city: "Dar es Salaam",
    category: "Civil Litigation",
    quote:
      "AFRCAR Advocates guided us through a complex commercial dispute with professionalism and deep expertise. Their strategic approach saved our company significant resources and led to a favorable outcome.",
    stars: 5,
    fullStory: [
      "Our supplier contract collapsed midway through delivery and we were suddenly facing a claim in the High Court Commercial Division that threatened the cash flow of the entire business.",
      "AFRCAR Advocates took time to understand our trade before touching the pleadings. They mapped out the evidence, identified weaknesses in the claim early, and gave us a realistic view of cost and timelines instead of promises.",
      "The matter was concluded far sooner than we expected and on terms that protected our working capital. Their team never left us guessing about the next step.",
    ],
    author: {
      about:
        "Grace runs a family-owned wholesale distribution business serving retailers across the Coast and Morogoro regions.",
      organisation: "Wholesale distribution business",
      industry: "Consumer Goods & Retail",
    },
    matter: { service: "Commercial dispute resolution", year: "2024", outcome: "Settled on favourable terms" },
  },
  {
    slug: "joseph-kimaro",
    name: "Joseph Kimaro",
    role: "Property Developer",
    city: "Arusha",
    category: "Real Estate",
    quote:
      "I was facing a challenging land ownership dispute that had been ongoing for years. The team at AFRCAR resolved the matter efficiently and kept me informed at every stage. Truly outstanding service.",
    stars: 5,
    fullStory: [
      "A parcel I acquired for a residential development was subject to overlapping claims and an unresolved title history that had frustrated two previous advocates.",
      "AFRCAR reconstructed the ownership chain from the land registry, engaged the relevant land office, and pursued the matter through the Land Division with steady pressure.",
      "Title was cleared and construction started the following season. What stood out was the discipline of their updates: I always knew where the file stood.",
    ],
    author: {
      about:
        "Joseph develops mid-market residential housing in and around Arusha, with a focus on serviced plots.",
      organisation: "Independent property developer",
      industry: "Real Estate",
    },
    matter: { service: "Land dispute and title regularisation", year: "2023", outcome: "Title cleared, project resumed" },
  },
  {
    slug: "amina-hassan",
    name: "Amina Hassan",
    role: "HR Director, TanzaCorp Ltd",
    city: "Mwanza",
    category: "Employment & Immigration",
    quote:
      "Their employment law expertise is unmatched. AFRCAR helped us restructure our HR policies and handled several labor disputes with remarkable skill. I highly recommend their services.",
    stars: 5,
    fullStory: [
      "We were carrying legacy contracts and a staff handbook that no longer matched the Employment and Labour Relations Act, which exposed us during CMA referrals.",
      "AFRCAR audited every contract template, rewrote our disciplinary and redundancy procedures, and trained line managers on how to run a fair hearing.",
      "Our CMA exposure dropped sharply the following year, and the two matters that did proceed were defended successfully.",
    ],
    author: {
      about:
        "Amina leads human resources for a manufacturing group employing more than 400 staff across three regions.",
      organisation: "TanzaCorp Ltd",
      industry: "Industrials",
    },
    matter: { service: "HR policy review and CMA representation", year: "2024", outcome: "Compliant policies, disputes defended" },
  },
  {
    slug: "david-mushi",
    name: "David Mushi",
    role: "Family Client",
    city: "Dodoma",
    category: "Family Law",
    quote:
      "During a very difficult family matter, the attorneys at AFRCAR were compassionate, understanding, and fiercely protective of my interests. They made a stressful process manageable.",
    stars: 5,
    fullStory: [
      "A matrimonial matter involving the custody of two children and the division of jointly acquired property had become adversarial and painful for everyone involved.",
      "The team explained my options plainly, encouraged mediation where it made sense, and only escalated to court where my position genuinely required protection.",
      "The final arrangement preserved my relationship with my children and shielded assets that supported them. I was treated as a person, not a file number.",
    ],
    author: {
      about: "David is a public sector professional based in Dodoma and a father of two.",
      organisation: "Private individual",
      industry: "Private client",
    },
    matter: { service: "Matrimonial and custody proceedings", year: "2023", outcome: "Negotiated custody and property settlement" },
  },
  {
    slug: "esther-mrosso",
    name: "Esther Mrosso",
    role: "Founder, Jenga Holdings",
    city: "Dar es Salaam",
    category: "Corporate & Commercial",
    quote:
      "From company registration to shareholder agreements, AFRCAR made every step of our corporate restructuring clear and compliant. Their commercial acumen is exceptional.",
    stars: 5,
    fullStory: [
      "We were folding three separate trading entities into a single holding structure ahead of bringing in an outside investor.",
      "AFRCAR handled the BRELA filings, drafted the shareholders' agreement and share transfer documents, and flagged the tax and regulatory consequences before we committed.",
      "The restructuring closed on schedule and our investor's counsel raised no material issues during due diligence.",
    ],
    author: {
      about: "Esther founded and chairs a group with interests in construction supply and logistics.",
      organisation: "Jenga Holdings",
      industry: "Industrials",
    },
    matter: { service: "Group restructuring and shareholder agreements", year: "2025", outcome: "Investment-ready structure delivered" },
  },
  {
    slug: "robert-kibona",
    name: "Robert Kibona",
    role: "CFO, Mara Microfinance",
    city: "Mwanza",
    category: "Banking & Finance",
    quote:
      "AFRCAR structured our secured lending documentation with precision and ensured BoT regulatory requirements were fully met. A trusted partner for financial transactions.",
    stars: 5,
    fullStory: [
      "Our lending book was growing faster than our documentation could support, and inconsistent security instruments were creating enforcement risk.",
      "AFRCAR standardised our facility letters, debentures and mortgage documentation, and aligned our processes with Bank of Tanzania microfinance requirements.",
      "Enforcement is now predictable, and our last regulatory review passed without an adverse documentation finding.",
    ],
    author: {
      about: "Robert oversees finance and risk for a microfinance institution serving the Lake Zone.",
      organisation: "Mara Microfinance",
      industry: "Financial Services",
    },
    matter: { service: "Secured lending documentation and BoT compliance", year: "2024", outcome: "Standardised, enforceable security package" },
  },
  {
    slug: "halima-said",
    name: "Halima Said",
    role: "Creative Director",
    city: "Zanzibar",
    category: "Intellectual Property",
    quote:
      "They registered our trademarks with BRELA and swiftly acted against counterfeiters. I finally feel our brand is protected in Tanzania.",
    stars: 5,
    fullStory: [
      "Our textile label was being copied openly in local markets and we had no registered rights to rely on.",
      "AFRCAR filed our word and device marks, advised on classes we had overlooked, and issued cease and desist notices once registration was secured.",
      "Two persistent infringers stopped trading under our name, and we now have a clear enforcement route for the future.",
    ],
    author: {
      about: "Halima leads design for a Zanzibar-based textile and fashion label sold across East Africa.",
      organisation: "Textile and fashion label",
      industry: "Consumer Goods & Retail",
    },
    matter: { service: "Trademark registration and enforcement", year: "2025", outcome: "Marks registered, infringement halted" },
  },
  {
    slug: "patrick-lugendo",
    name: "Patrick Lugendo",
    role: "Managing Partner, Lugendo & Co",
    city: "Dar es Salaam",
    category: "Tax Law",
    quote:
      "AFRCAR represented us in a complex TRA dispute and delivered a settlement that far exceeded our expectations. Their tax knowledge is outstanding.",
    stars: 5,
    fullStory: [
      "We received an assessment that we believed misapplied the treatment of several deductible expenses over three financial years.",
      "AFRCAR prepared the objection, engaged the Tanzania Revenue Authority constructively, and prepared us properly for the Tax Revenue Appeals Board.",
      "The assessment was substantially reduced and we agreed a payment schedule that did not disturb the practice's cash flow.",
    ],
    author: {
      about: "Patrick manages a professional services firm advising SMEs on accounting and audit.",
      organisation: "Lugendo & Co",
      industry: "Professional Services",
    },
    matter: { service: "Tax objection and TRAB preparation", year: "2024", outcome: "Assessment substantially reduced" },
  },
  {
    slug: "irene-masanja",
    name: "Dr. Irene Masanja",
    role: "Project Director, Solar Tanzania",
    city: "Dodoma",
    category: "Energy & Natural Resources",
    quote:
      "Their guidance on licensing and local content compliance was invaluable for our renewable energy project. Professional, thorough, and always available.",
    stars: 5,
    fullStory: [
      "Our solar generation project required EWURA licensing, land rights over the site, and a local content plan acceptable to the regulator.",
      "AFRCAR sequenced the approvals so that nothing stalled the construction programme, and negotiated the power offtake terms alongside our technical advisers.",
      "The project reached financial close and energised on time, with every permit in place.",
    ],
    author: {
      about: "Dr. Masanja directs utility-scale renewable projects across central Tanzania.",
      organisation: "Solar Tanzania",
      industry: "Energy & Natural Resources",
    },
    matter: { service: "EWURA licensing, land rights and local content", year: "2025", outcome: "Financial close and on-time energisation" },
  },
];

export const getTestimonial = (slug: string) => testimonials.find((t) => t.slug === slug);
