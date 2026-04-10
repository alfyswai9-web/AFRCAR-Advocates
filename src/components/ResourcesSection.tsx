import { motion } from "framer-motion";
import { Newspaper, BookOpen, FileText, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const resources = [
  {
    category: "News",
    icon: Newspaper,
    items: [
      {
        title: "New Amendments to Tanzania's Land Act 2024",
        date: "March 15, 2026",
        excerpt: "Key changes affecting property ownership and land rights across Tanzania, with implications for commercial and residential transactions.",
      },
      {
        title: "AFRCAR Advocates Wins Landmark Commercial Dispute",
        date: "February 28, 2026",
        excerpt: "Our team successfully represented a major corporate client in a multi-million dollar arbitration case in Dar es Salaam.",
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
        excerpt: "A comprehensive guide to employer obligations, employee rights, and dispute resolution under the Employment and Labour Relations Act.",
      },
      {
        title: "Guide to Foreign Investment in East Africa",
        date: "December 2025",
        excerpt: "Navigating regulatory frameworks, tax incentives, and compliance requirements for foreign investors entering the Tanzanian market.",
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
        excerpt: "Comparing the advantages and considerations of arbitration and court litigation for commercial disputes in Tanzania.",
      },
      {
        title: "Corporate Governance Best Practices",
        date: "February 10, 2026",
        excerpt: "Essential governance standards for Tanzanian companies to ensure compliance and attract investment opportunities.",
      },
    ],
  },
];

const ResourcesSection = () => (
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
                <Card key={item.title} className="group cursor-pointer hover:shadow-md transition-shadow border-border">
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
);

export default ResourcesSection;
