import { motion } from "framer-motion";
import {
  ShoppingBag,
  Zap,
  Landmark,
  Factory,
  ShieldCheck,
  Building,
  Cpu,
  MoreHorizontal,
  ArrowUpRight,
} from "lucide-react";

const sectors = [
  {
    icon: ShoppingBag,
    title: "Consumer Goods & Retail",
    desc: "Advisory for FMCG, distribution networks, and retail chains across Tanzania.",
    href: "#services",
    linkLabel: "Corporate & Commercial",
  },
  {
    icon: Zap,
    title: "Energy & Natural Resources",
    desc: "Oil, gas, mining, and renewable energy regulatory and transactional support.",
    href: "#services",
    linkLabel: "Banking & Finance",
  },
  {
    icon: Landmark,
    title: "Financial Services",
    desc: "Banking, capital markets, fintech, and microfinance regulatory counsel.",
    href: "#services",
    linkLabel: "Banking & Finance",
  },
  {
    icon: Factory,
    title: "Industrials",
    desc: "Manufacturing, construction, and infrastructure project advisory.",
    href: "#services",
    linkLabel: "Corporate Law",
  },
  {
    icon: ShieldCheck,
    title: "Insurance",
    desc: "Insurance regulation, claims disputes, and reinsurance arrangements.",
    href: "#services",
    linkLabel: "Civil Litigation",
  },
  {
    icon: Building,
    title: "Real Estate",
    desc: "Land acquisition, development, leasing, and property dispute resolution.",
    href: "#services",
    linkLabel: "Land & Property",
  },
  {
    icon: Cpu,
    title: "Technology",
    desc: "Data protection, IP, e-commerce, and emerging tech regulatory guidance.",
    href: "#services",
    linkLabel: "Corporate Law",
  },
  {
    icon: MoreHorizontal,
    title: "& More",
    desc: "Tailored counsel across agriculture, transport, hospitality, healthcare, and beyond.",
    href: "#contact",
    linkLabel: "Talk to our team",
  },
];

const SectorsSection = () => (
  <section id="sectors" className="py-24 bg-background">
    <div className="container">
      <div className="text-center mb-16">
        <span className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold">Industries</span>
        <h2 className="mt-3 font-serif text-4xl font-bold text-primary">Sectors We Serve</h2>
        <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
        <p className="mt-6 max-w-2xl mx-auto font-sans text-muted-foreground leading-relaxed">
          We bring deep industry knowledge to every engagement, advising clients across Tanzania's most dynamic sectors.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {sectors.map((s, i) => (
          <motion.a
            key={s.title}
            href={s.href}
            aria-label={`${s.title} — ${s.linkLabel}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="group flex flex-col p-6 rounded-lg border border-border hover:border-gold/60 bg-card hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <div className="w-12 h-12 rounded-md bg-primary/5 group-hover:bg-gold/10 flex items-center justify-center mb-4 transition-colors">
              <s.icon className="text-gold" size={24} />
            </div>
            <h3 className="font-serif text-lg font-semibold text-primary mb-2">{s.title}</h3>
            <p className="font-sans text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-gold group-hover:gap-2 transition-all">
              {s.linkLabel}
              <ArrowUpRight size={14} />
            </span>
          </motion.a>
        ))}
      </div>
    </div>
  </section>
);

export default SectorsSection;