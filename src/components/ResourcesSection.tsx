import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Newspaper, BookOpen, FileText, ArrowRight, X, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface ResourceItem {
  title: string;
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
        date: "March 15, 2026",
        category: "News",
        excerpt: "Key changes affecting property ownership and land rights across Tanzania, with implications for commercial and residential transactions.",
        content: `The Tanzanian Parliament has enacted significant amendments to the Land Act, introducing new provisions that reshape property ownership and land tenure across the country.\n\nKey changes include streamlined procedures for land registration, enhanced protections for customary land rights holders, and revised frameworks for land dispute resolution. The amendments also introduce digital land registries aimed at reducing fraud and improving transparency in property transactions.\n\nFor commercial entities, the new provisions establish clearer guidelines for land acquisition by foreign investors, including revised ceiling limits and mandatory community benefit-sharing arrangements. Agricultural land transactions now require environmental impact assessments before approval.\n\nAFRCAR Advocates has been closely monitoring these legislative developments and advises all property owners and investors to review their holdings in light of the new requirements. Our team is available to provide detailed guidance on compliance with the amended provisions.\n\nThe amendments take effect on July 1, 2026, giving stakeholders a transition period to align their arrangements with the new legal framework.`,
      },
      {
        title: "AFRCAR Advocates Wins Landmark Commercial Dispute",
        date: "February 28, 2026",
        category: "News",
        excerpt: "Our team successfully represented a major corporate client in a multi-million dollar arbitration case in Dar es Salaam.",
        content: `AFRCAR Advocates is proud to announce a significant victory in a landmark commercial arbitration case valued at over USD 5 million, heard before the Tanzania Arbitration Centre in Dar es Salaam.\n\nThe dispute involved complex issues of contract interpretation, breach of fiduciary duty, and damages assessment in a joint venture agreement between a Tanzanian company and an international consortium. Lead partners Alfred Lawrence Swai and Caroline Winfrid Ngailo presented compelling arguments over a six-month arbitration process.\n\nThe tribunal ruled overwhelmingly in favour of our client, awarding full damages plus costs. The decision sets an important precedent for the interpretation of joint venture agreements under Tanzanian commercial law.\n\n"This outcome demonstrates the strength of Tanzania's arbitration framework and the quality of legal advocacy available in Dar es Salaam," said Alfred Lawrence Swai. "We are honoured to have secured this result for our client."\n\nThis victory reinforces AFRCAR Advocates' position as a leading commercial litigation and arbitration practice in East Africa.`,
      },
    ],
  },
  {
    category: "Publications",
    icon: BookOpen,
    items: [
      {
        title: "Understanding Employment Law in Tanzania",
        date: "January 2026",
        category: "Publications",
        excerpt: "A comprehensive guide to employer obligations, employee rights, and dispute resolution under the Employment and Labour Relations Act.",
        content: `This publication provides a thorough overview of Tanzania's employment law landscape, designed for both employers and employees seeking to understand their rights and obligations.\n\n**Key Topics Covered:**\n\n**Employment Contracts**\nAll employment relationships in Tanzania must be governed by written contracts that comply with the Employment and Labour Relations Act, 2004. We examine the essential terms, probationary periods, and the legal consequences of informal employment arrangements.\n\n**Employee Rights and Protections**\nTanzanian law provides robust protections including minimum wage requirements, working hour limitations, leave entitlements (annual, sick, and maternity/paternity), and anti-discrimination provisions. We detail each protection and the remedies available when violations occur.\n\n**Termination and Redundancy**\nThe Act prescribes specific procedures for lawful termination, including valid grounds, notice periods, and severance calculations. Unfair termination claims are adjudicated by the Commission for Mediation and Arbitration (CMA).\n\n**Dispute Resolution**\nEmployment disputes follow a structured resolution pathway: internal grievance procedures, mediation at the CMA, and if necessary, referral to the Labour Court. We outline each stage and provide practical guidance for both parties.\n\nThis guide is intended for general information and does not constitute legal advice. For specific employment law matters, please contact AFRCAR Advocates directly.`,
      },
      {
        title: "Guide to Foreign Investment in East Africa",
        date: "December 2025",
        category: "Publications",
        excerpt: "Navigating regulatory frameworks, tax incentives, and compliance requirements for foreign investors entering the Tanzanian market.",
        content: `East Africa continues to attract significant foreign direct investment, with Tanzania positioned as one of the region's most promising destinations. This guide provides essential information for investors considering entry into the Tanzanian market.\n\n**Investment Climate**\nTanzania offers a stable political environment, abundant natural resources, a growing consumer market, and strategic access to regional trade networks including the East African Community (EAC) and the Southern African Development Community (SADC).\n\n**Legal Framework**\nThe Tanzania Investment Act, 2022, governs foreign investment and establishes the Tanzania Investment Centre (TIC) as the primary facilitation body. We outline registration requirements, minimum capital thresholds, and the advantages of obtaining a Certificate of Incentives.\n\n**Tax Considerations**\nInvestors benefit from various incentives including import duty exemptions on capital goods, VAT relief on project materials, and negotiable corporate tax holidays for strategic investments. We detail the applicable rates and qualification criteria.\n\n**Sector-Specific Regulations**\nKey sectors including mining, agriculture, telecommunications, and financial services have specific regulatory requirements. We provide sector-by-sector guidance on licensing, local content requirements, and operational compliance.\n\n**Practical Considerations**\nFrom company registration and work permits to banking relationships and dispute resolution, we cover the practical steps required to establish and operate a business in Tanzania.\n\nAFRCAR Advocates regularly advises international clients on investment structuring and regulatory compliance throughout East Africa.`,
      },
    ],
  },
  {
    category: "Articles",
    icon: FileText,
    items: [
      {
        title: "Dispute Resolution: Arbitration vs Litigation",
        date: "March 5, 2026",
        category: "Articles",
        excerpt: "Comparing the advantages and considerations of arbitration and court litigation for commercial disputes in Tanzania.",
        content: `When commercial disputes arise in Tanzania, parties must choose between traditional court litigation and alternative dispute resolution mechanisms, primarily arbitration. Each pathway offers distinct advantages depending on the nature of the dispute.\n\n**Court Litigation**\nTanzania's court system provides a structured, publicly accountable forum for dispute resolution. The High Court's Commercial Division, established in Dar es Salaam, offers specialized expertise in commercial matters. Advantages include binding precedent, established procedural rules, and the authority to grant injunctive relief. However, court proceedings can be lengthy, with complex commercial cases sometimes taking several years to conclude.\n\n**Arbitration**\nThe Arbitration Act, 2020, modernized Tanzania's arbitration framework, aligning it with international best practices. The Tanzania Arbitration Centre provides institutional support for domestic and international arbitrations. Key advantages include confidentiality, party autonomy in selecting arbitrators, flexibility in procedural rules, and generally faster resolution timelines.\n\n**Key Considerations**\n- **Confidentiality**: Arbitration proceedings are private; court proceedings are generally public\n- **Cost**: Arbitration can be more cost-effective for complex disputes but may be expensive for smaller claims\n- **Enforceability**: Tanzania is a signatory to the New York Convention, facilitating international enforcement of arbitral awards\n- **Appeal**: Court decisions are appealable; arbitral awards have very limited grounds for challenge\n\nAFRCAR Advocates has extensive experience in both forums and can advise on the most appropriate mechanism for your specific dispute.`,
      },
      {
        title: "Corporate Governance Best Practices",
        date: "February 10, 2026",
        category: "Articles",
        excerpt: "Essential governance standards for Tanzanian companies to ensure compliance and attract investment opportunities.",
        content: `Strong corporate governance is increasingly recognized as essential for Tanzanian companies seeking to attract investment, maintain regulatory compliance, and build sustainable businesses.\n\n**Legal Framework**\nThe Companies Act, 2002, establishes the baseline governance requirements for Tanzanian companies, including board composition, shareholder rights, and reporting obligations. Listed companies must additionally comply with the Capital Markets and Securities Authority (CMSA) guidelines.\n\n**Board Composition and Function**\nBest practice recommends a balanced board with a mix of executive and independent non-executive directors. The board should establish key committees including audit, risk, and nominations committees, each with clear terms of reference.\n\n**Transparency and Reporting**\nRegular, accurate financial reporting builds stakeholder confidence. Companies should adopt International Financial Reporting Standards (IFRS) and ensure timely disclosure of material information to shareholders and regulators.\n\n**Risk Management**\nEffective governance requires robust risk identification and management frameworks. Boards should regularly review strategic, operational, financial, and compliance risks, with documented mitigation strategies.\n\n**Stakeholder Engagement**\nModern governance extends beyond shareholder interests to encompass employees, communities, environmental concerns, and regulatory relationships. Companies that actively engage with all stakeholders build stronger, more resilient enterprises.\n\n**Compliance Culture**\nEstablishing a compliance-first culture, supported by clear policies, regular training, and accessible whistleblower mechanisms, protects companies from legal and reputational risk.\n\nAFRCAR Advocates assists companies across East Africa in developing and implementing governance frameworks tailored to their specific needs and regulatory environment.`,
      },
    ],
  },
];

const ResourcesSection = () => {
  const [selected, setSelected] = useState<ResourceItem | null>(null);
  const triggerRef = useRef<HTMLDivElement | null>(null);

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
      <section id="resources" className="py-20 bg-secondary">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="font-sans text-sm uppercase tracking-[0.25em] text-accent">Knowledge &amp; Insights</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mt-3">Resource Center</h2>
            <div className="w-16 h-0.5 bg-accent mx-auto mt-4" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {resources.map((section, si) => (
              <motion.div
                key={section.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: si * 0.15 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded bg-accent/15 flex items-center justify-center">
                    <section.icon size={20} className="text-accent" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-primary">{section.category}</h3>
                </div>

                <div className="space-y-4">
                  {section.items.map((item) => (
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
                      <CardContent className="p-5">
                        <p className="text-xs font-sans text-muted-foreground mb-2">{item.date}</p>
                        <h4 className="font-serif text-base font-semibold text-foreground group-hover:text-accent transition-colors leading-snug mb-2">
                          {item.title}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.excerpt}</p>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent mt-3 group-hover:gap-2 transition-all">
                          Read more <ArrowRight size={12} />
                        </span>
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
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ResourcesSection;
