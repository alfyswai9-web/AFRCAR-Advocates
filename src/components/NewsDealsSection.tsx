import { useState } from "react";
import { motion } from "framer-motion";
import { Newspaper, Handshake, Scale, BookOpen, Inbox } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

type CategoryKey = "news" | "deals" | "sector" | "case-studies";

type NewsItem = {
  date: string;
  title: string;
  source: string;
  outcome?: string;
};

type Category = {
  key: CategoryKey;
  label: string;
  icon: typeof Newspaper;
  description: string;
  emptyTitle: string;
  emptyBody: string;
  items?: NewsItem[];
};

const categories: Category[] = [
  {
    key: "news",
    label: "Firm News",
    icon: Newspaper,
    description: "Announcements, awards, appointments and milestones from AFRCAR ADVOCATES.",
    emptyTitle: "No firm news published yet",
    emptyBody:
      "Updates about new hires, partner appointments, awards and firm milestones will appear here.",
    items: [
      { date: "2024", title: "Leading Firm in Civil Litigation – Tanzania", source: "Champion.co" },
      { date: "2024", title: "Top 10 Law Firms in East Africa", source: "Legal 500" },
      { date: "2023", title: "Excellence in Corporate Advisory Award", source: "Tanganyika Law Society" },
      { date: "2022", title: "Rising Star in Land & Property Law", source: "Chambers Global" },
    ],
  },
  {
    key: "deals",
    label: "Notable Deals",
    icon: Handshake,
    description: "Selected mandates, transactions and advisory work across our practice areas.",
    emptyTitle: "No deals listed yet",
    emptyBody:
      "Representative transactions, financings and advisory engagements will be featured in this space.",
    items: [
      {
        date: "2024",
        title: "Advised a leading East African cement manufacturer on the $42M acquisition of a Tanzanian limestone mining concession and processing assets",
        source: "M&A — Mining & Natural Resources",
      },
      {
        date: "2023",
        title: "Represented a multinational telecom operator in regulatory negotiations and 5G spectrum licensing with the Tanzania Communications Regulatory Authority",
        source: "Regulatory — Telecommunications",
      },
      {
        date: "2023",
        title: "Acted as Tanzanian counsel to an international development finance institution on a $28M senior debt facility to a renewable-energy independent power producer",
        source: "Finance — Energy & Infrastructure",
      },
      {
        date: "2022",
        title: "Secured a favorable High Court judgment in a complex land-use dispute between a Dar es Salaam property developer and a state utility over compensation and rights of way",
        source: "Litigation — Land & Property",
      },
      {
        date: "2022",
        title: "Advised a European hospitality group on land acquisition, lease structuring and joint-venture agreements for a luxury resort development in the Zanzibar archipelago",
        source: "Corporate — Real Estate & Hospitality",
      },
    ],
  },
  {
    key: "sector",
    label: "Legal Sector News",
    icon: Scale,
    description: "Curated regulatory and legal developments shaping practice in Tanzania.",
    emptyTitle: "No sector updates yet",
    emptyBody:
      "Commentary on new legislation, case law and regulatory changes in Tanzania will be posted here.",
    items: [
      {
        date: "2024",
        title: "Tanzania enacts revised Mining Regulations strengthening local content and beneficiation requirements",
        source: "New Legislation — Mining & Natural Resources",
      },
      {
        date: "2024",
        title: "Court of Appeal clarifies standard for piercing the corporate veil in shareholder liability disputes",
        source: "Case Law — Commercial Litigation",
      },
      {
        date: "2023",
        title: "Capital Markets and Securities Authority issues updated disclosure rules for listed entities and IPOs",
        source: "Regulatory Change — Capital Markets",
      },
      {
        date: "2023",
        title: "New Data Protection Regulation guidance published on cross-border transfers and data controller registration",
        source: "Regulatory Change — Data Privacy",
      },
      {
        date: "2022",
        title: "High Court ruling reaffirms statutory timelines for land compensation and due process in compulsory acquisitions",
        source: "Case Law — Land & Property",
      },
    ],
  },
  {
    key: "case-studies",
    label: "Case Studies",
    icon: BookOpen,
    description: "Outcome-focused summaries of selected matters and transactions handled by the firm.",
    emptyTitle: "No case studies published yet",
    emptyBody:
      "Detailed outcomes and results from notable engagements will be shared in this section.",
    items: [
      {
        date: "2024",
        title: "$42M mining concession acquisition — East African cement manufacturer",
        source: "M&A — Mining & Natural Resources",
        outcome:
          "Closed the transaction within regulatory timelines, secured all ministerial approvals and local-content clearances, and enabled the client to integrate the quarry assets into its regional supply chain without operational disruption.",
      },
      {
        date: "2023",
        title: "5G spectrum licensing — multinational telecom operator",
        source: "Regulatory — Telecommunications",
        outcome:
          "Negotiated favourable licence terms and roll-out conditions with the Tanzania Communications Regulatory Authority, allowing the client to launch next-generation services while preserving existing spectrum rights.",
      },
      {
        date: "2023",
        title: "$28M renewable-energy project financing — development finance institution",
        source: "Finance — Energy & Infrastructure",
        outcome:
          "Documented a senior debt facility enforceable under Tanzanian law, satisfied lender security requirements and enabled financial close so the IPP could begin construction on schedule.",
      },
      {
        date: "2022",
        title: "High Court land-use dispute — Dar es Salaam property developer",
        source: "Litigation — Land & Property",
        outcome:
          "Obtained a favourable judgment on compensation and rights of way, protecting the developer's title and allowing the mixed-use project to proceed to construction.",
      },
      {
        date: "2022",
        title: "Luxury Zanzibar resort development — European hospitality group",
        source: "Corporate — Real Estate & Hospitality",
        outcome:
          "Structured the land acquisition, long-term lease and joint venture to secure investor control, comply with Zanzibar land tenure rules and attract subsequent project financing.",
      },
    ],
  },
];

const NewsDealsSection = () => {
  const [active, setActive] = useState<CategoryKey>("news");

  return (
    <section
      id="news-deals"
      aria-labelledby="news-deals-heading"
      className="py-20 bg-background"
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-3">Newsroom</p>
          <h2
            id="news-deals-heading"
            className="text-4xl md:text-5xl font-serif text-primary mb-4"
          >
            News &amp; Deals
          </h2>
          <div className="w-16 h-px bg-gold mx-auto mb-6" />
          <p className="text-foreground/80 leading-relaxed">
            Stay informed on the firm&apos;s latest work, market-moving transactions and the
            legal developments shaping business in Tanzania.
          </p>
        </motion.div>

        <Tabs
          value={active}
          onValueChange={(v) => setActive(v as CategoryKey)}
          className="max-w-4xl mx-auto"
        >
          <TabsList className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 h-auto bg-muted/40 p-1 rounded-lg gap-1">
            {categories.map((c) => {
              const Icon = c.icon;
              return (
                <TabsTrigger
                  key={c.key}
                  value={c.key}
                  className="flex items-center justify-center gap-2 py-3 text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  {c.label}
                </TabsTrigger>
              );
            })}
          </TabsList>

          {categories.map((c) => (
            <TabsContent key={c.key} value={c.key} className="mt-8 focus-visible:outline-none">
              <motion.div
                key={c.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="border border-border bg-card rounded-lg p-10 md:p-14"
              >
                <p className="text-xs uppercase tracking-[0.25em] text-gold mb-3 text-center">{c.label}</p>
                <p className="text-foreground/70 max-w-xl mx-auto mb-10 text-sm leading-relaxed text-center">
                  {c.description}
                </p>
                {c.items && c.items.length > 0 ? (
                  <ul className="space-y-6 max-w-2xl mx-auto">
                    {c.items.map((item, idx) => (
                      <li
                        key={idx}
                        className={`flex flex-col gap-1 sm:gap-4 border-b border-border pb-6 last:border-0 last:pb-0 ${item.outcome ? "" : "sm:flex-row sm:items-center"}`}
                      >
                        <span className="text-xs font-medium text-gold uppercase tracking-wider w-16 shrink-0">
                          {item.date}
                        </span>
                        <div className="flex-1">
                          <p className="text-primary font-serif text-base md:text-lg leading-snug">
                            {item.title}
                          </p>
                          {item.outcome ? (
                            <p className="text-foreground/80 text-sm mt-2 leading-relaxed">
                              {item.outcome}
                            </p>
                          ) : null}
                          <p className="text-foreground/60 text-xs mt-2">{item.source}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="flex flex-col items-center text-center">
                    <div
                      className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4"
                      aria-hidden="true"
                    >
                      <Inbox className="w-6 h-6 text-foreground/60" />
                    </div>
                    <h3 className="text-xl font-serif text-primary mb-2">{c.emptyTitle}</h3>
                    <p className="text-foreground/70 max-w-md text-sm leading-relaxed">
                      {c.emptyBody}
                    </p>
                  </div>
                )}
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default NewsDealsSection;