import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Scale, Landmark, Banknote, Briefcase, ShieldCheck, Gavel, Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import regulatoryImg from "@/assets/insights/regulatory.jpg";
import landImg from "@/assets/insights/land.jpg";
import bankingImg from "@/assets/insights/banking.jpg";
import employmentImg from "@/assets/insights/employment.jpg";
import disputeImg from "@/assets/insights/dispute.jpg";
import corporateImg from "@/assets/insights/corporate.jpg";

interface Insight {
  title: string;
  topic: string;
  date: string;
  icon: typeof Scale;
  image: string;
  imageAlt: string;
  excerpt: string;
  content: string;
}

const insights: Insight[] = [
  {
    topic: "Regulatory",
    title: "Finance Act 2025: What the New Tax Rules Mean for Businesses",
    date: "May 28, 2026",
    icon: ShieldCheck,
    image: regulatoryImg,
    imageAlt: "Tanzanian Treasury building and officials reviewing Finance Act tax documents",
    excerpt:
      "Key amendments to income tax, VAT, and the Tax Administration Act introduced by the Finance Act, 2025, and how they affect Tanzanian taxpayers in the 2026 financial year.",
    content: `The Finance Act, 2025, effective from 1 July 2025, introduced a wave of amendments across Tanzania's tax statutes. Businesses operating in the 2026 financial year should re-examine their tax positions in several areas.\n\n**Income Tax**\nThe Act revised the alternative minimum tax framework for perennially loss-making companies, narrowed certain deductions for related-party management fees, and clarified the tax treatment of digital service providers earning Tanzania-sourced income.\n\n**VAT Reforms**\nThe VAT registration threshold was reviewed, and the scope of zero-rated and exempt supplies adjusted. Notably, certain financial and insurance services now attract VAT, while specified agricultural inputs were moved to the exempt list to support food security.\n\n**Tax Administration**\nThe Tanzania Revenue Authority (TRA) was granted enhanced powers around electronic data access, expanded use of Electronic Fiscal Devices (EFDs), and a reformed objection and appeals timeline before the Tax Revenue Appeals Board and Tribunal.\n\n**Withholding Tax**\nNew withholding tax obligations apply to specified payments to non-residents, including digital marketplaces, with practical implications for cross-border procurement and platform-based commerce.\n\n**Action Points**\n- Re-run effective tax rate models for FY2026\n- Audit related-party arrangements and transfer pricing documentation\n- Review VAT mappings on services previously treated as exempt\n- Update withholding tax compliance for cross-border vendor payments\n\nAFRCAR Advocates advises corporate taxpayers, multinationals, and digital platforms on compliance and dispute work under the new framework.`,
  },
  {
    topic: "Land & Real Estate",
    title: "Land Disputes in Peri-Urban Dar es Salaam: Lessons from Recent Cases",
    date: "May 6, 2026",
    icon: Landmark,
    image: landImg,
    imageAlt: "Tanzanian land surveyor measuring property boundary beacons in Dar es Salaam",
    excerpt:
      "Boundary disputes, double allocations, and spousal consent issues continue to dominate land litigation in Kinondoni, Ubungo, and Kigamboni — what recent High Court decisions teach us.",
    content: `Peri-urban expansion around Dar es Salaam has accelerated land disputes, particularly in Kinondoni, Ubungo, Kigamboni, and parts of Kibaha. Three categories of dispute now dominate the District Land and Housing Tribunals.\n\n**Double Allocations**\nWhere village land has been formalised into surveyed plots, overlapping allocations between earlier customary holders and later surveyed-plot allottees remain common. Courts have consistently emphasised the priority of validly issued Certificates of Customary Right of Occupancy where due process was followed.\n\n**Spousal Consent**\nThe Land Act and Village Land Act require spousal consent for transactions involving matrimonial property. Recent rulings have voided sales where consent was forged or where the disposing spouse failed to disclose marriage status. Buyers must verify marital status and obtain notarised consent.\n\n**Boundary Disputes**\nWith digitisation of cadastral records ongoing, conflicts often arise where on-the-ground beacons do not match registered coordinates. Courts increasingly rely on joint survey reports commissioned during proceedings rather than party-led surveys.\n\n**Due Diligence Checklist for Buyers**\n- Title search at the Ministry of Lands and the relevant Land Registry\n- Physical site visit and beacon verification\n- Spousal status confirmation and consent\n- Village authority confirmation for unsurveyed or recently formalised land\n- Encumbrance search for mortgages, caveats, and pending suits\n\nAFRCAR Advocates' Real Estate team conducts pre-acquisition due diligence and represents clients in DLHT and High Court (Land Division) proceedings.`,
  },
  {
    topic: "Banking & Finance",
    title: "Digital Lending Under the Microfinance Regulations: 2026 Compliance Brief",
    date: "April 14, 2026",
    icon: Banknote,
    image: bankingImg,
    imageAlt: "African professional using a mobile banking app in a Dar es Salaam fintech office",
    excerpt:
      "Tier 2 digital lenders face tightened licensing, pricing disclosure, and consumer protection rules under the Bank of Tanzania's updated supervisory approach.",
    content: `Digital lending has grown rapidly in Tanzania, but supervisory expectations have caught up. The Bank of Tanzania (BoT), acting under the Microfinance Act, 2018 and the Microfinance (Non-Deposit Taking Microfinance Service Providers) Regulations, has intensified its 2026 supervisory programme for Tier 2 microfinance service providers, including digital lenders.\n\n**Licensing and Ownership**\nAll digital lenders must hold a valid Tier 2 licence. The BoT now requires enhanced disclosure of ultimate beneficial owners, source of funds, and fit-and-proper documentation for directors and senior management.\n\n**Pricing Disclosure**\nLenders must disclose the total cost of credit using a standardised Effective Annual Interest Rate methodology. Hidden charges, undisclosed insurance bundling, and rollover fees that are not transparently disclosed have become enforcement targets.\n\n**Debt Collection Practices**\nThe Fair Debt Collection Guidelines prohibit harassment, contacting third parties without consent, and "social shaming" via contact list scraping. Borrower contact list access without a clear, narrowly-tailored purpose is increasingly treated as a PDPA violation as well.\n\n**Credit Reporting**\nMandatory reporting to licensed credit reference bureaus continues, but lenders must observe data accuracy and dispute-resolution duties. Erroneous adverse listings have generated successful borrower claims in 2026.\n\n**Outsourcing and Cloud Hosting**\nThe BoT now expects formal outsourcing notifications for material technology arrangements, including cloud hosting outside Tanzania, with security and data localisation considerations.\n\nAFRCAR Advocates supports digital lenders on licensing, product design, regulator engagement, and PDPA alignment.`,
  },
  {
    topic: "Employment & Immigration",
    title: "Work Permits and Local Content: Striking the Right Balance in 2026",
    date: "March 30, 2026",
    icon: Briefcase,
    image: employmentImg,
    imageAlt: "Tanzanian immigration officer reviewing work permit documents with an expatriate",
    excerpt:
      "Class A, B, and C permits, the Non-Citizens (Employment Regulation) Act, and sector-specific local content rules — what employers must get right before deploying expatriates.",
    content: `Tanzania's expatriate employment regime sits at the intersection of immigration law, labour law, and sector-specific local content regulation. Missteps lead to permit refusals, employee deportations, and reputational damage.\n\n**Permit Classes**\n- **Class A**: Investors and self-employed non-citizens\n- **Class B**: Employees with prescribed professional skills\n- **Class C**: Specified categories including missionaries, students, and researchers\n\nClass B remains the most relevant for corporate employers. Applications require evidence of unavailability of qualified Tanzanian nationals, a credible succession plan, and compliance with applicable quotas.\n\n**Local Content Overlay**\nSectors such as oil and gas, mining, telecommunications, and construction operate under additional local content rules requiring progressive Tanzanian-isation, training plans, and reporting to sectoral regulators (PURA, the Mining Commission, TCRA, and the CRB respectively).\n\n**Succession Planning**\nThe Labour Commissioner increasingly scrutinises the credibility of succession plans, including identified Tanzanian counterparts, documented training, and timelines for transfer of skills. Generic plans copied across applications are a leading cause of refusal.\n\n**Common Mistakes**\n- Engaging expatriates before the work permit is issued\n- Allowing permits to expire while renewal applications are pending without bridging documentation\n- Mismatched job titles between the Class B application and the corporate organogram\n\n**Penalties**\nNon-compliance can attract fines, deportation, and director-level liability, in addition to immigration consequences for the affected individuals.\n\nAFRCAR Advocates' Employment & Immigration team prepares Class B applications, succession plans, and represents employers in audits and disputes.`,
  },
  {
    topic: "Dispute Resolution",
    title: "Mediation First: Why Tanzanian Courts Are Pushing ADR in 2026",
    date: "February 18, 2026",
    icon: Gavel,
    image: disputeImg,
    imageAlt: "Tanzanian mediator guiding mediation between two business parties in Dar es Salaam",
    excerpt:
      "Court-annexed mediation, the Reconciliation, Negotiation, Mediation and Arbitration (RNMA) Rules, and how disputants can use ADR to shorten timelines and preserve commercial relationships.",
    content: `Tanzanian courts have moved decisively toward alternative dispute resolution (ADR) as a default, not an afterthought. The Civil Procedure Code and the Reconciliation, Negotiation, Mediation and Arbitration (RNMA) Rules require parties in many civil and commercial matters to attempt mediation before trial.\n\n**Court-Annexed Mediation**\nUpon filing a defence, the court typically refers the matter to mediation conducted by a judge, magistrate, or accredited mediator. Settlement reached at mediation is recorded as a consent decree and is directly enforceable.\n\n**Commercial Arbitration**\nThe Arbitration Act, 2020, and the Tanzania Arbitration Centre (TAC) provide a modern, institutional framework aligned with the UNCITRAL Model Law. Confidentiality, party autonomy, and enforceability under the New York Convention remain key drivers for cross-border contracts.\n\n**Hybrid Clauses**\nWell-drafted contracts now combine negotiation, mediation, and arbitration in a stepped clause. Clear timelines, seat selection, governing law, and language selections prevent later jurisdictional skirmishes.\n\n**When ADR Is the Wrong Tool**\n- Where urgent injunctive relief is required\n- Where a binding precedent is strategically desirable\n- Where one party is non-responsive and only court process will compel engagement\n\n**Practical Tips**\n- Brief mediators with concise position papers, not full pleadings\n- Empower negotiators with clear settlement authority\n- Use without-prejudice correspondence to explore creative commercial outcomes\n\nAFRCAR Advocates' Dispute Resolution team represents clients in court-annexed mediation, ad hoc and institutional arbitration, and complex multi-jurisdictional disputes.`,
  },
  {
    topic: "Corporate & Commercial",
    title: "Beneficial Ownership Disclosure: BRELA's Tightened 2026 Framework",
    date: "January 24, 2026",
    icon: Scale,
    image: corporateImg,
    imageAlt: "Tanzanian corporate lawyer reviewing company register documents on a laptop",
    excerpt:
      "Companies must keep an accurate Register of Beneficial Owners and file with BRELA. Non-compliance now triggers penalties, name strike-off risk, and difficulties opening or operating bank accounts.",
    content: `Beneficial ownership transparency has become a frontline compliance issue for Tanzanian companies. The Companies (Beneficial Ownership) Regulations require every company to identify, record, and file information about its beneficial owners with the Business Registrations and Licensing Agency (BRELA).\n\n**Who is a Beneficial Owner**\nA beneficial owner is generally a natural person who, directly or indirectly, holds at least 5% of shares or voting rights, exercises effective control, or receives substantial economic benefit. Nominee, trust, and complex group structures must be looked through to the ultimate natural person.\n\n**Filing Obligations**\nCompanies must file a Beneficial Ownership Form (BOF) with BRELA, update it within 30 days of any change, and maintain a Register of Beneficial Owners at the registered office. The BOF is submitted via BRELA's Online Registration System (ORS).\n\n**Enforcement and Practical Impact**\nNon-filing or inaccurate filing attracts administrative penalties, can block company filings (including annual returns and changes to directors), and is increasingly raised by banks as a KYC blocker for account opening or facility renewal.\n\n**Group Structures and Nominees**\nWhere shares are held by foreign holding companies, trusts, or nominee arrangements, additional documentation is required to evidence the chain of ownership up to the ultimate natural person. Generic representations without supporting documents are routinely rejected.\n\n**Data Protection Considerations**\nBeneficial owner data is personal data under the PDPA. Companies must align the collection, storage, and onward sharing of BO data with their PDPA obligations.\n\n**Compliance Action List**\n- Map current ownership chains and identify ultimate natural persons\n- Reconcile BRELA filings with internal cap tables and bank KYC files\n- Refresh templates for shareholder declarations and nominee arrangements\n- Schedule periodic BO data refresh and PDPA-aligned retention\n\nAFRCAR Advocates' Corporate & Commercial team supports BO mapping, filings, group reorganisations, and bank KYC remediation.`,
  },
];

const topics = ["All", "Regulatory", "Land & Real Estate", "Banking & Finance", "Employment & Immigration", "Dispute Resolution", "Corporate & Commercial"];

const relatedReading: Record<string, { practice: string; label: string; caseSlug: string; caseLabel: string }> = {
  "Regulatory": { practice: "tax-law", label: "Tax lawyers in Tanzania", caseSlug: "tra-tax-assessment-objection-and-settlement", caseLabel: "TRA tax assessment objection case study" },
  "Land & Real Estate": { practice: "real-estate", label: "Land and property lawyers in Tanzania", caseSlug: "kigamboni-double-allocation-title-dispute", caseLabel: "Kigamboni land title dispute case study" },
  "Banking & Finance": { practice: "banking-finance", label: "Banking and finance legal services in Tanzania", caseSlug: "mortgage-enforcement-commercial-property", caseLabel: "Commercial mortgage enforcement case study" },
  "Employment & Immigration": { practice: "employment-immigration", label: "Employment and immigration lawyers in Tanzania", caseSlug: "class-b-work-permits-energy-contractor", caseLabel: "Work permit case study" },
  "Dispute Resolution": { practice: "alternative-dispute-resolution", label: "Arbitration and mediation in Tanzania", caseSlug: "board-level-mediation-family-owned-business", caseLabel: "Shareholder mediation case study" },
  "Corporate & Commercial": { practice: "corporate-commercial", label: "Corporate and commercial lawyers in Tanzania", caseSlug: "brela-beneficial-ownership-group-restructuring", caseLabel: "BRELA beneficial ownership case study" },
};

const RelatedReading = ({ topic }: { topic: string }) => {
  const reading = relatedReading[topic];
  if (!reading) return null;
  return (
    <nav aria-label={`Related ${topic} reading`} className="mt-4 flex flex-col gap-2 font-sans text-sm">
      <Link to={`/practice-areas/${reading.practice}`} className="text-primary hover:text-accent underline underline-offset-4">{reading.label}</Link>
      <Link to={`/case-studies/${reading.caseSlug}`} className="text-primary hover:text-accent underline underline-offset-4">{reading.caseLabel}</Link>
    </nav>
  );
};

const LegalInsightsSection = () => {
  const [filter, setFilter] = useState<string>("All");
  const [selected, setSelected] = useState<Insight | null>(null);
  const triggerRef = useRef<HTMLDivElement | null>(null);

  const visible = filter === "All" ? insights : insights.filter((i) => i.topic === filter);

  const openItem = (item: Insight, el: HTMLDivElement | null) => {
    triggerRef.current = el;
    setSelected(item);
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setSelected(null);
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  };

  return (
    <>
      <section id="legal-insights" className="py-20 bg-background" aria-labelledby="legal-insights-heading">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <span className="font-sans text-sm uppercase tracking-[0.25em] text-accent">Tanzania Legal Insights</span>
            <h2 id="legal-insights-heading" className="font-serif text-3xl md:text-4xl font-bold text-primary mt-3">
              Tanzania Legal Insights: Land, Business & Disputes
            </h2>
            <div className="w-16 h-0.5 bg-accent mx-auto mt-4" />
            <p className="font-sans text-base text-muted-foreground max-w-2xl mx-auto mt-5">
              Explore legal commentary on land disputes in Dar es Salaam, Tanzania tax law, work permits,
              banking regulation, commercial mediation and BRELA company compliance.
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Filter insights by practice topic">
            {topics.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={filter === t}
                onClick={() => setFilter(t)}
                className={`px-4 py-2 text-xs font-sans uppercase tracking-wider rounded-full border transition-colors ${
                  filter === t
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-transparent text-muted-foreground border-border hover:border-accent hover:text-accent"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((item, i) => (
              <motion.div
                key={item.title}
                className="flex flex-col"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Card
                  className="group flex-1 cursor-pointer hover:shadow-lg transition-all border-border hover:border-accent/40"
                  onClick={(e) => openItem(item, e.currentTarget as HTMLDivElement)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openItem(item, e.currentTarget as HTMLDivElement);
                    }
                  }}
                  aria-label={`Read insight: ${item.title}`}
                >
                  <CardContent className="p-0 flex flex-col h-full">
                    <div className="relative w-full aspect-[800/512] overflow-hidden rounded-t-lg">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        width={800}
                        height={512}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 flex items-center gap-2 bg-primary/85 backdrop-blur-sm text-primary-foreground rounded-full px-3 py-1.5">
                        <item.icon size={14} aria-hidden="true" />
                        <span className="text-[10px] font-sans font-semibold uppercase tracking-wider">
                          {item.topic}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded bg-accent/15 flex items-center justify-center shrink-0">
                        <item.icon size={20} className="text-accent" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-sans font-semibold uppercase tracking-wider text-accent">
                        {item.topic}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-primary group-hover:text-accent transition-colors leading-snug mb-2">
                      {item.title}
                    </h3>
                    <p className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                      <Calendar size={12} aria-hidden="true" /> {item.date}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">{item.excerpt}</p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent mt-4 group-hover:gap-2 transition-all">
                      Read insight <ArrowRight size={12} aria-hidden="true" />
                    </span>
                    </div>
                  </CardContent>
                </Card>
                <RelatedReading topic={item.topic} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={!!selected} onOpenChange={handleOpenChange}>
        <DialogContent
          className="max-w-2xl max-h-[85vh] overflow-y-auto"
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            triggerRef.current?.focus();
          }}
        >
          {selected && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-sans font-semibold uppercase tracking-wider text-accent bg-accent/10 px-2.5 py-1 rounded">
                    {selected.topic}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar size={12} /> {selected.date}
                  </span>
                </div>
                <DialogTitle className="font-serif text-xl md:text-2xl font-bold text-primary leading-snug">
                  {selected.title}
                </DialogTitle>
              </DialogHeader>
              <img
                src={selected.image}
                alt={selected.imageAlt}
                loading="lazy"
                width={800}
                height={512}
                className="w-full rounded-lg object-cover mt-4 mb-2 aspect-[800/512]"
              />
              <div className="mt-2 prose prose-sm max-w-none">
                {selected.content.split("\n\n").map((paragraph, i) => {
                  if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
                    return (
                      <h3 key={i} className="font-serif text-base font-bold text-primary mt-6 mb-2">
                        {paragraph.replace(/\*\*/g, "")}
                      </h3>
                    );
                  }
                  const parts = paragraph.split(/(\*\*[^*]+\*\*)/g);
                  return (
                    <p key={i} className="text-sm text-muted-foreground leading-relaxed mb-3">
                      {parts.map((part, j) =>
                        part.startsWith("**") && part.endsWith("**") ? (
                          <strong key={j} className="font-semibold text-foreground">
                            {part.replace(/\*\*/g, "")}
                          </strong>
                        ) : (
                          <span key={j}>{part}</span>
                        )
                      )}
                    </p>
                  );
                })}
              </div>
              <RelatedReading topic={selected.topic} />
              <p className="font-sans text-xs text-muted-foreground">General information, not legal advice. Requirements may change; contact our advocates for advice on your circumstances.</p>
              <Link to="/contact" className="font-sans text-sm font-semibold text-primary hover:text-accent">Discuss your matter with our lawyers in Dar es Salaam →</Link>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default LegalInsightsSection;