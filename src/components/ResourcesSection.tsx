import { useState, useRef, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { motion, AnimatePresence } from "framer-motion";
import { Newspaper, BookOpen, FileText, ArrowRight, X, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import landActImg from "@/assets/resources/land-act.jpg";
import arbitrationWinImg from "@/assets/resources/arbitration-win.jpg";
import botForexImg from "@/assets/resources/bot-forex.jpg";
import employmentLawImg from "@/assets/resources/employment-law.jpg";
import foreignInvestmentImg from "@/assets/resources/foreign-investment.jpg";
import villageLandImg from "@/assets/resources/village-land.jpg";
import arbitrationLitImg from "@/assets/resources/arbitration-vs-litigation.jpg";
import corporateGovImg from "@/assets/resources/corporate-governance.jpg";
import dataProtectionImg from "@/assets/resources/data-protection.jpg";
import artificialIntelligenceImg from "@/assets/resources/artificial-intelligence.jpg";

interface ResourceItem {
  title: string;
  image: string;
  imageAlt: string;
  date: string;
  category: string;
  excerpt: string;
  content: string;
}

const resources = [
  {
    category: "News",
    icon: Newspaper,
    items: [
      {
        title: "New Amendments to Tanzania's Land Act 2024",
        image: landActImg,
        imageAlt: "Tanzanian land registry official reviewing Land Act amendment documents and survey maps in Dodoma",
        date: "March 15, 2026",
        category: "News",
        excerpt: "Key changes affecting property ownership and land rights across Tanzania, with implications for commercial and residential transactions.",
        content: `The Tanzanian Parliament has enacted significant amendments to the Land Act, introducing new provisions that reshape property ownership and land tenure across the country.\n\nKey changes include streamlined procedures for land registration, enhanced protections for customary land rights holders, and revised frameworks for land dispute resolution. The amendments also introduce digital land registries aimed at reducing fraud and improving transparency in property transactions.\n\nFor commercial entities, the new provisions establish clearer guidelines for land acquisition by foreign investors, including revised ceiling limits and mandatory community benefit-sharing arrangements. Agricultural land transactions now require environmental impact assessments before approval.\n\nAFRCAR Advocates has been closely monitoring these legislative developments and advises all property owners and investors to review their holdings in light of the new requirements. Our team is available to provide detailed guidance on compliance with the amended provisions.\n\nThe amendments take effect on July 1, 2026, giving stakeholders a transition period to align their arrangements with the new legal framework.`,
      },
      {
        title: "AFRCAR Advocates Wins Landmark Commercial Dispute",
        image: arbitrationWinImg,
        imageAlt: "Arbitration hearing at the Tanzania Arbitration Centre in Dar es Salaam with the city skyline behind",
        date: "February 28, 2026",
        category: "News",
        excerpt: "Our team successfully represented a major corporate client in a multi-million dollar arbitration case in Dar es Salaam.",
        content: `AFRCAR Advocates is proud to announce a significant victory in a landmark commercial arbitration case valued at over USD 5 million, heard before the Tanzania Arbitration Centre in Dar es Salaam.\n\nThe dispute involved complex issues of contract interpretation, breach of fiduciary duty, and damages assessment in a joint venture agreement between a Tanzanian company and an international consortium. Lead partners Alfred Lawrence Swai and Caroline Winfrid Ngailo presented compelling arguments over a six-month arbitration process.\n\nThe tribunal ruled overwhelmingly in favour of our client, awarding full damages plus costs. The decision sets an important precedent for the interpretation of joint venture agreements under Tanzanian commercial law.\n\n"This outcome demonstrates the strength of Tanzania's arbitration framework and the quality of legal advocacy available in Dar es Salaam," said Alfred Lawrence Swai. "We are honoured to have secured this result for our client."\n\nThis victory reinforces AFRCAR Advocates' position as a leading commercial litigation and arbitration practice in East Africa.`,
      },
      {
        title: "BoT Issues Revised Foreign Exchange Regulations 2026",
        image: botForexImg,
        imageAlt: "Bank of Tanzania headquarters in Dar es Salaam with a Tanzanian flag and a businessperson checking exchange rates on a tablet",
        date: "April 22, 2026",
        category: "News",
        excerpt: "The Bank of Tanzania has gazetted new foreign exchange controls affecting export proceeds repatriation, FX retention, and cross-border payments.",
        content: `The Bank of Tanzania (BoT) has issued the Foreign Exchange (Amendment) Regulations, 2026, introducing significant changes to the management of foreign currency flows in and out of Tanzania.\n\n**Mandatory Repatriation of Export Proceeds**\nExporters of goods and services are now required to repatriate export proceeds into Tanzania within 180 days of shipment or service delivery. A minimum of 30% of repatriated proceeds must be converted into Tanzanian Shillings through authorised dealers within seven business days.\n\n**Cross-Border Payments**\nAll cross-border payments exceeding USD 1 million per transaction now require enhanced due diligence documentation, including supporting commercial invoices, contracts, and beneficial ownership disclosures. The BoT has issued a standardised reporting template that authorised dealers must use.\n\n**FX Retention Accounts**\nMining, tourism, and agricultural exporters retain the right to maintain Foreign Currency Designated Accounts (FCDAs), but balances exceeding USD 5 million must now be reported monthly with documented business justification.\n\n**Penalties and Compliance**\nNon-compliance attracts administrative penalties of up to TZS 100 million and, in serious cases, suspension of foreign exchange dealing privileges. The BoT has indicated it will intensify supervisory inspections of authorised dealers and corporate FX users throughout 2026.\n\nAFRCAR Advocates' Banking & Finance team is advising corporate treasurers, exporters, and authorised dealers on practical compliance pathways under the new regime.`,
      },
    ],
  },
  {
    category: "Publications",
    icon: BookOpen,
    items: [
      {
        title: "Understanding Employment Law in Tanzania",
        image: employmentLawImg,
        imageAlt: "Tanzanian employees and an HR adviser reviewing an employment contract in a Dar es Salaam office",
        date: "January 2026",
        category: "Publications",
        excerpt: "A comprehensive guide to employer obligations, employee rights, and dispute resolution under the Employment and Labour Relations Act.",
        content: `This publication provides a thorough overview of Tanzania's employment law landscape, designed for both employers and employees seeking to understand their rights and obligations.\n\n**Key Topics Covered:**\n\n**Employment Contracts**\nAll employment relationships in Tanzania must be governed by written contracts that comply with the Employment and Labour Relations Act, 2004. We examine the essential terms, probationary periods, and the legal consequences of informal employment arrangements.\n\n**Employee Rights and Protections**\nTanzanian law provides robust protections including minimum wage requirements, working hour limitations, leave entitlements (annual, sick, and maternity/paternity), and anti-discrimination provisions. We detail each protection and the remedies available when violations occur.\n\n**Termination and Redundancy**\nThe Act prescribes specific procedures for lawful termination, including valid grounds, notice periods, and severance calculations. Unfair termination claims are adjudicated by the Commission for Mediation and Arbitration (CMA).\n\n**Dispute Resolution**\nEmployment disputes follow a structured resolution pathway: internal grievance procedures, mediation at the CMA, and if necessary, referral to the Labour Court. We outline each stage and provide practical guidance for both parties.\n\nThis guide is intended for general information and does not constitute legal advice. For specific employment law matters, please contact AFRCAR Advocates directly.`,
      },
      {
        title: "Guide to Foreign Investment in East Africa",
        image: foreignInvestmentImg,
        imageAlt: "A foreign investor and a Tanzanian adviser shaking hands at the Dar es Salaam port with the city skyline behind",
        date: "December 2025",
        category: "Publications",
        excerpt: "Navigating regulatory frameworks, tax incentives, and compliance requirements for foreign investors entering the Tanzanian market.",
        content: `East Africa continues to attract significant foreign direct investment, with Tanzania positioned as one of the region's most promising destinations. This guide provides essential information for investors considering entry into the Tanzanian market.\n\n**Investment Climate**\nTanzania offers a stable political environment, abundant natural resources, a growing consumer market, and strategic access to regional trade networks including the East African Community (EAC) and the Southern African Development Community (SADC).\n\n**Legal Framework**\nThe Tanzania Investment Act, 2022, governs foreign investment and establishes the Tanzania Investment Centre (TIC) as the primary facilitation body. We outline registration requirements, minimum capital thresholds, and the advantages of obtaining a Certificate of Incentives.\n\n**Tax Considerations**\nInvestors benefit from various incentives including import duty exemptions on capital goods, VAT relief on project materials, and negotiable corporate tax holidays for strategic investments. We detail the applicable rates and qualification criteria.\n\n**Sector-Specific Regulations**\nKey sectors including mining, agriculture, telecommunications, and financial services have specific regulatory requirements. We provide sector-by-sector guidance on licensing, local content requirements, and operational compliance.\n\n**Practical Considerations**\nFrom company registration and work permits to banking relationships and dispute resolution, we cover the practical steps required to establish and operate a business in Tanzania.\n\nAFRCAR Advocates regularly advises international clients on investment structuring and regulatory compliance throughout East Africa.`,
      },
      {
        title: "Resolving Land Disputes Under Tanzania's Village Land Act",
        image: villageLandImg,
        imageAlt: "A Tanzanian lawyer and village elders reviewing a Certificate of Customary Right of Occupancy at a village land council meeting",
        date: "March 2026",
        category: "Publications",
        excerpt: "Practical guidance on customary tenure, ward tribunals, and the District Land and Housing Tribunal pathway for land disputes in rural and peri-urban Tanzania.",
        content: `Land remains the single most common source of civil disputes in Tanzania. This publication maps the legal framework for resolving land disputes, with particular focus on rural and peri-urban areas governed by the Village Land Act, Cap. 114.\n\n**Tenure Systems**\nTanzania recognises three principal tenure categories: General Land (administered by the Commissioner for Lands), Reserved Land (for conservation and public use), and Village Land (held under customary tenure by registered villages). Most disputes arise at the boundary between these regimes, particularly where peri-urban expansion meets customary holdings.\n\n**Dispute Resolution Hierarchy**\nThe Land Disputes Courts Act establishes a tiered system:\n- Village Land Council (first instance for village land disputes)\n- Ward Tribunal (appellate and original jurisdiction for low-value claims)\n- District Land and Housing Tribunal (DLHT)\n- High Court (Land Division)\n- Court of Appeal of Tanzania\n\n**Documentary Evidence**\nSuccessful claims typically depend on Certificates of Customary Right of Occupancy (CCROs), village registers, sale agreements, and corroborating testimony from village authorities. Recent digitisation efforts at the Ministry of Lands have improved access to records, but parties should preserve original documents and witness statements.\n\n**Common Pitfalls**\n- Bypassing the Village Land Council and filing directly at the DLHT (often resulting in dismissal for lack of jurisdiction)\n- Failure to join all family members in inheritance-based claims\n- Reliance on unregistered sale agreements without spousal consent\n\n**Mediation as a First Step**\nWhere relationships and ongoing community ties matter, mediated settlements through village councils or accredited mediators often deliver durable outcomes faster than litigation.\n\nAFRCAR Advocates' Real Estate and Dispute Resolution teams represent landowners, investors, and communities across mainland Tanzania.`,
      },
    ],
  },
  {
    category: "Articles",
    icon: FileText,
    items: [
      {
        title: "Artificial Intelligence in Tanzania: Opportunities and Legal Risks",
        image: artificialIntelligenceImg,
        imageAlt: "Laptop displaying an artificial intelligence illustration beside legal documents and scales of justice",
        date: "November 17, 2026",
        category: "Articles",
        excerpt: "How Tanzanian businesses can use AI responsibly while managing personal data, contracts, intellectual property and human oversight.",
        content: `Artificial intelligence (AI) is changing how businesses research information, communicate with customers and make decisions. For organisations in Dar es Salaam and across Tanzania, these tools offer practical opportunities—but their use also raises questions about privacy, ownership, accountability and fairness. Adopting AI responsibly means considering both its capabilities and its limitations.

**What Is Artificial Intelligence?**

AI refers to computer systems that perform tasks such as recognising patterns, analysing information and generating text or images. Generative AI produces new content in response to instructions. Its answers can sound convincing even when they contain errors, invented facts or misleading references. An AI-generated answer is not a substitute for verified evidence or professional legal advice.

**Opportunities for Tanzanian Businesses**

AI can assist with routine correspondence, translation, document organisation and customer enquiries. It can also help teams identify issues for further investigation. However, outputs should be checked for accuracy, context and language quality, including where English and Kiswahili are used. Decisions affecting a person's employment, finances or legal rights warrant particular care and meaningful human review.

**Personal Data and Confidentiality**

Tanzania's Personal Data Protection Act, 2022 is an important starting point when an AI service handles personal information. Before uploading customer records, employee details or identification documents, assess which legal requirements apply, why the processing is necessary, and whether the provider offers appropriate safeguards. Check whether information is retained, used to train models, shared with other providers or transferred outside Tanzania. Applicable territorial rules and sector requirements should be reviewed for the specific activity.

Avoid entering confidential legal correspondence, sensitive personal information or trade secrets into public AI tools without an appropriate assessment and authorisation. Removing a name alone may not make a document anonymous if other details still identify the person.

**Contracts and Responsibility**

Review an AI supplier's terms before adoption. Important questions include ownership and permitted use of inputs and outputs, confidentiality, security, service reliability, data deletion, dispute resolution and liability limits. Agree who reviews AI-generated work and who responds if the service makes an error. Using an outside tool does not remove the need to consider your organisation's own contractual and professional duties.

**Intellectual Property and Generated Content**

AI-generated marketing, software and documents may raise copyright, licensing and third-party rights issues. Do not assume that every output is original, free to use or exclusively owned by your business. Review supplier terms, check the source and licence of material used as input, and seek advice where ownership or commercial use is important. The legal position can depend on the content, human contribution and applicable law.

**Employment, Fairness and Human Oversight**

When introducing AI into recruitment, performance assessment or workplace monitoring, consider privacy, fairness and applicable employment obligations. Test for biased or inaccurate results and ensure a responsible person can review disputed decisions. Staff should understand which tools are approved and when they must escalate a matter rather than rely on an automated answer.

**A Practical Starting Checklist**

Identify the intended task and the information the tool will receive. Review the supplier's terms and data practices. Limit access to approved users and minimise personal data. Assign a human reviewer for significant outputs. Record important decisions, train staff, and establish a process for correcting errors or reporting incidents. Reassess the arrangement when the tool, its terms or its use changes.

**When to Seek Legal Advice**

Obtain advice before deploying AI in sensitive or regulated activities, sharing client or employee data with a new provider, or relying on generated content in significant contracts or disputes. AFRCAR Advocates can help assess the legal issues relevant to your circumstances in Tanzania. This article is a general overview, not a statement that any particular AI system or business practice complies with the law.`,
      },
      {
        title: "Dispute Resolution: Arbitration vs Litigation",
        image: arbitrationLitImg,
        imageAlt: "Gavel and arbitration clause document in front of the High Court of Tanzania Commercial Division in Dar es Salaam",
        date: "March 5, 2026",
        category: "Articles",
        excerpt: "Comparing the advantages and considerations of arbitration and court litigation for commercial disputes in Tanzania.",
        content: `When commercial disputes arise in Tanzania, parties must choose between traditional court litigation and alternative dispute resolution mechanisms, primarily arbitration. Each pathway offers distinct advantages depending on the nature of the dispute.\n\n**Court Litigation**\nTanzania's court system provides a structured, publicly accountable forum for dispute resolution. The High Court's Commercial Division, established in Dar es Salaam, offers specialized expertise in commercial matters. Advantages include binding precedent, established procedural rules, and the authority to grant injunctive relief. However, court proceedings can be lengthy, with complex commercial cases sometimes taking several years to conclude.\n\n**Arbitration**\nThe Arbitration Act, 2020, modernized Tanzania's arbitration framework, aligning it with international best practices. The Tanzania Arbitration Centre provides institutional support for domestic and international arbitrations. Key advantages include confidentiality, party autonomy in selecting arbitrators, flexibility in procedural rules, and generally faster resolution timelines.\n\n**Key Considerations**\n- **Confidentiality**: Arbitration proceedings are private; court proceedings are generally public\n- **Cost**: Arbitration can be more cost-effective for complex disputes but may be expensive for smaller claims\n- **Enforceability**: Tanzania is a signatory to the New York Convention, facilitating international enforcement of arbitral awards\n- **Appeal**: Court decisions are appealable; arbitral awards have very limited grounds for challenge\n\nAFRCAR Advocates has extensive experience in both forums and can advise on the most appropriate mechanism for your specific dispute.`,
      },
      {
        title: "Corporate Governance Best Practices",
        image: corporateGovImg,
        imageAlt: "Tanzanian company directors reviewing corporate governance reports in a Dar es Salaam boardroom",
        date: "February 10, 2026",
        category: "Articles",
        excerpt: "Essential governance standards for Tanzanian companies to ensure compliance and attract investment opportunities.",
        content: `Strong corporate governance is increasingly recognized as essential for Tanzanian companies seeking to attract investment, maintain regulatory compliance, and build sustainable businesses.\n\n**Legal Framework**\nThe Companies Act, 2002, establishes the baseline governance requirements for Tanzanian companies, including board composition, shareholder rights, and reporting obligations. Listed companies must additionally comply with the Capital Markets and Securities Authority (CMSA) guidelines.\n\n**Board Composition and Function**\nBest practice recommends a balanced board with a mix of executive and independent non-executive directors. The board should establish key committees including audit, risk, and nominations committees, each with clear terms of reference.\n\n**Transparency and Reporting**\nRegular, accurate financial reporting builds stakeholder confidence. Companies should adopt International Financial Reporting Standards (IFRS) and ensure timely disclosure of material information to shareholders and regulators.\n\n**Risk Management**\nEffective governance requires robust risk identification and management frameworks. Boards should regularly review strategic, operational, financial, and compliance risks, with documented mitigation strategies.\n\n**Stakeholder Engagement**\nModern governance extends beyond shareholder interests to encompass employees, communities, environmental concerns, and regulatory relationships. Companies that actively engage with all stakeholders build stronger, more resilient enterprises.\n\n**Compliance Culture**\nEstablishing a compliance-first culture, supported by clear policies, regular training, and accessible whistleblower mechanisms, protects companies from legal and reputational risk.\n\nAFRCAR Advocates assists companies across East Africa in developing and implementing governance frameworks tailored to their specific needs and regulatory environment.`,
      },
      {
        title: "Data Protection Compliance Under the Personal Data Protection Act, 2022",
        image: dataProtectionImg,
        imageAlt: "Tanzanian compliance officer reviewing a data protection policy under the Personal Data Protection Act in a Dar es Salaam office",
        date: "May 12, 2026",
        category: "Articles",
        excerpt: "What Tanzanian businesses must do to comply with the PDPA, the Personal Data Protection Commission, and 2026 enforcement priorities.",
        content: `The Personal Data Protection Act, 2022 (PDPA) and the Personal Data Protection (Collection and Processing) Regulations, 2023 have firmly established Tanzania's data protection regime. With the Personal Data Protection Commission (PDPC) increasing enforcement activity in 2026, compliance is no longer optional.\n\n**Who is Covered**\nThe PDPA applies to any person or entity, public or private, that collects or processes personal data in Tanzania, as well as foreign controllers and processors targeting data subjects in Tanzania.\n\n**Registration with the PDPC**\nData controllers and processors must register with the PDPC and renew annually. Failure to register is one of the most common enforcement triggers and attracts both administrative penalties and reputational harm.\n\n**Lawful Bases and Consent**\nProcessing must rest on a clearly identified lawful basis: consent, contract, legal obligation, vital interests, public interest, or legitimate interest. Consent must be specific, informed, freely given, and demonstrable, with an equally easy withdrawal mechanism.\n\n**Cross-Border Transfers**\nTransfers of personal data outside Tanzania require either PDPC authorisation, the recipient country's recognition as providing adequate protection, or appropriate safeguards such as standard contractual clauses.\n\n**Breach Notification**\nControllers must notify the PDPC within 72 hours of becoming aware of a personal data breach likely to result in harm, and notify affected data subjects without undue delay where the risk is high.\n\n**2026 Enforcement Priorities**\nThe PDPC has signalled priority focus on financial services, telecommunications, health, and digital lenders, with particular attention to consent practices, retention periods, and onward sharing with third parties.\n\nAFRCAR Advocates' Regulatory & Compliance team conducts PDPA audits, builds policies and DPIAs, and represents clients in PDPC investigations.`,
      },
    ],
  },
];

const ResourcesSection = ({ articlesOnly = false }: { articlesOnly?: boolean }) => {
  const [selected, setSelected] = useState<ResourceItem | null>(null);
  const triggerRef = useRef<HTMLDivElement | null>(null);

  const [dbArticles, setDbArticles] = useState<ResourceItem[]>([]);
  useEffect(() => {
    if (!articlesOnly) return;
    supabase.from("blog_posts").select("title,excerpt,content,image_url,image_alt,published_at,category").eq("status", "published").order("published_at", { ascending: false })
      .then(({ data }) => setDbArticles((data ?? []).map((p) => ({
        title: p.title, excerpt: p.excerpt, content: p.content, category: "Articles",
        image: p.image_url || artificialIntelligenceImg, imageAlt: p.image_alt || p.title,
        date: new Date(p.published_at ?? Date.now()).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Dar_es_Salaam" }),
      }))));
  }, [articlesOnly]);

  const openItem = (item: ResourceItem, el: HTMLDivElement | null) => {
    triggerRef.current = el;
    setSelected(item);
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setSelected(null);
      // Restore focus to the originating card after the dialog unmounts
      requestAnimationFrame(() => {
        triggerRef.current?.focus();
      });
    }
  };

  return (
    <>
      <section id={articlesOnly ? "articles" : "resources"} className={`py-20 scroll-mt-28 ${articlesOnly ? "bg-background" : "bg-secondary"}`} aria-label={articlesOnly ? "Tanzania legal articles" : "Resource Center"}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="font-sans text-sm uppercase tracking-[0.25em] text-accent">Knowledge &amp; Insights</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mt-3">{articlesOnly ? "Tanzania Legal Articles" : "Resource Center"}</h2>
            <div className="w-16 h-0.5 bg-accent mx-auto mt-4" />
          </motion.div>

          <div className={articlesOnly ? "space-y-6" : "grid md:grid-cols-2 gap-8"}>
            {resources.filter((section) => articlesOnly ? section.category === "Articles" : section.category !== "Articles").map((section, si) => (
              <motion.div
                key={section.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: si * 0.15 }}
              >
                {!articlesOnly && <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded bg-accent/15 flex items-center justify-center">
                    <section.icon size={20} className="text-accent" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-primary">{section.category}</h3>
                </div>}

                <div className={articlesOnly ? "grid gap-6 md:grid-cols-3" : "space-y-4"}>
                  {(section.category === "Articles" ? [...dbArticles, ...section.items] : section.items).map((item) => (
                    <Card
                      key={item.title}
                      className="group cursor-pointer hover:shadow-md transition-shadow border-border"
                      onClick={(e) => openItem(item, e.currentTarget as HTMLDivElement)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openItem(item, e.currentTarget as HTMLDivElement);
                        }
                      }}
                      aria-label={`Read article: ${item.title}`}
                    >
                      <CardContent className="p-0">
                        <div className="relative w-full aspect-[800/512] overflow-hidden rounded-t-lg">
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            loading="lazy"
                            width={800}
                            height={512}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-5">
                        <p className="text-xs font-sans text-muted-foreground mb-2">{item.date}</p>
                        <h4 className="font-serif text-base font-semibold text-foreground group-hover:text-accent transition-colors leading-snug mb-2">
                          {item.title}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.excerpt}</p>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent mt-3 group-hover:gap-2 transition-all">
                          Read more <ArrowRight size={12} />
                        </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={!!selected} onOpenChange={handleOpenChange}>
        <DialogContent
          className="max-w-2xl max-h-[85vh] overflow-y-auto"
          onCloseAutoFocus={(e) => {
            // Prevent Radix's default focus restore so we can target the saved card explicitly
            e.preventDefault();
            triggerRef.current?.focus();
          }}
        >
          {selected && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-sans font-semibold uppercase tracking-wider text-accent bg-accent/10 px-2.5 py-1 rounded">
                    {selected.category}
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
              <div className="mt-4 prose prose-sm max-w-none">
                {selected.content.split("\n\n").map((paragraph, i) => {
                  if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
                    return (
                      <h3 key={i} className="font-serif text-base font-bold text-primary mt-6 mb-2">
                        {paragraph.replace(/\*\*/g, "")}
                      </h3>
                    );
                  }
                  // Handle paragraphs with bold markers
                  const parts = paragraph.split(/(\*\*[^*]+\*\*)/g);
                  return (
                    <p key={i} className="text-sm text-muted-foreground leading-relaxed mb-3">
                      {parts.map((part, j) =>
                        part.startsWith("**") && part.endsWith("**") ? (
                          <strong key={j} className="font-semibold text-foreground">{part.replace(/\*\*/g, "")}</strong>
                        ) : (
                          <span key={j}>{part}</span>
                        )
                      )}
                    </p>
                  );
                })}
              </div>
              <p className="font-sans text-xs text-muted-foreground">General information, not legal advice. Contact our advocates for advice on your circumstances.</p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ResourcesSection;
