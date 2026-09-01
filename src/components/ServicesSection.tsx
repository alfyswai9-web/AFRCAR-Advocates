import { motion } from "framer-motion";

// Responsive WebP srcsets generated at build time via vite-imagetools
import realEstateSrcset from "@/assets/practice-real-estate.jpg?w=400;800;1024&format=webp&as=srcset";
import realEstateFallback from "@/assets/practice-real-estate.jpg?w=800";
import realEstatePlaceholder from "@/assets/practice-real-estate.jpg?w=24&format=webp&blur=8&as=dataurl";

import adrSrcset from "@/assets/practice-adr.jpg?w=400;800;1024&format=webp&as=srcset";
import adrFallback from "@/assets/practice-adr.jpg?w=800";
import adrPlaceholder from "@/assets/practice-adr.jpg?w=24&format=webp&blur=8&as=dataurl";

import corporateSrcset from "@/assets/practice-corporate.jpg?w=400;800;1024&format=webp&as=srcset";
import corporateFallback from "@/assets/practice-corporate.jpg?w=800";
import corporatePlaceholder from "@/assets/practice-corporate.jpg?w=24&format=webp&blur=8&as=dataurl";

import bankingSrcset from "@/assets/practice-banking.jpg?w=400;800;1024&format=webp&as=srcset";
import bankingFallback from "@/assets/practice-banking.jpg?w=800";
import bankingPlaceholder from "@/assets/practice-banking.jpg?w=24&format=webp&blur=8&as=dataurl";

import employmentSrcset from "@/assets/practice-employment.jpg?w=400;800;1024&format=webp&as=srcset";
import employmentFallback from "@/assets/practice-employment.jpg?w=800";
import employmentPlaceholder from "@/assets/practice-employment.jpg?w=24&format=webp&blur=8&as=dataurl";

import regulatorySrcset from "@/assets/practice-regulatory.jpg?w=400;800;1024&format=webp&as=srcset";
import regulatoryFallback from "@/assets/practice-regulatory.jpg?w=800";
import regulatoryPlaceholder from "@/assets/practice-regulatory.jpg?w=24&format=webp&blur=8&as=dataurl";

import energySrcset from "@/assets/practice-energy.jpg?w=400;800;1024&format=webp&as=srcset";
import energyFallback from "@/assets/practice-energy.jpg?w=800";
import energyPlaceholder from "@/assets/practice-energy.jpg?w=24&format=webp&blur=8&as=dataurl";

import litigationSrcset from "@/assets/practice-litigation.jpg?w=400;800;1024&format=webp&as=srcset";
import litigationFallback from "@/assets/practice-litigation.jpg?w=800";
import litigationPlaceholder from "@/assets/practice-litigation.jpg?w=24&format=webp&blur=8&as=dataurl";

import ipSrcset from "@/assets/practice-ip.jpg?w=400;800;1024&format=webp&as=srcset";
import ipFallback from "@/assets/practice-ip.jpg?w=800";
import ipPlaceholder from "@/assets/practice-ip.jpg?w=24&format=webp&blur=8&as=dataurl";

import taxSrcset from "@/assets/practice-tax.jpg?w=400;800;1024&format=webp&as=srcset";
import taxFallback from "@/assets/practice-tax.jpg?w=800";
import taxPlaceholder from "@/assets/practice-tax.jpg?w=24&format=webp&blur=8&as=dataurl";

import familySrcset from "@/assets/practice-family.jpg?w=400;800;1024&format=webp&as=srcset";
import familyFallback from "@/assets/practice-family.jpg?w=800";
import familyPlaceholder from "@/assets/practice-family.jpg?w=24&format=webp&blur=8&as=dataurl";

import environmentSrcset from "@/assets/practice-environment.jpg?w=400;800;1024&format=webp&as=srcset";
import environmentFallback from "@/assets/practice-environment.jpg?w=800";
import environmentPlaceholder from "@/assets/practice-environment.jpg?w=24&format=webp&blur=8&as=dataurl";

import telecomSrcset from "@/assets/practice-telecom.jpg?w=400;800;1024&format=webp&as=srcset";
import telecomFallback from "@/assets/practice-telecom.jpg?w=800";
import telecomPlaceholder from "@/assets/practice-telecom.jpg?w=24&format=webp&blur=8&as=dataurl";

import { useState } from "react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Search, ArrowRight } from "lucide-react";
import { practiceAreas } from "@/data/practiceAreas";

const slugFor = (title: string) => practiceAreas.find((a) => a.title === title)?.slug;

const sizes = "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw";

type Practice = {
  webpSrcset: string;
  fallback: string;
  placeholder: string;
  title: string;
  alt: string;
  desc: string;
  industries: string[];
  serviceTypes: string[];
};

const practices: Practice[] = [
  {
    webpSrcset: realEstateSrcset,
    fallback: realEstateFallback,
    placeholder: realEstatePlaceholder,
    title: "Real Estate",
    alt: "Modern commercial buildings in Dar es Salaam at sunset, representing real estate legal services.",
    desc: "Land acquisition, conveyancing, derivative titles, leasing, and property dispute resolution across Tanzania.",
    industries: ["Real Estate & Hospitality", "Construction"],
    serviceTypes: ["Transactional", "Litigation"],
  },
  {
    webpSrcset: adrSrcset,
    fallback: adrFallback,
    placeholder: adrPlaceholder,
    title: "Alternative Dispute Resolution",
    alt: "Two lawyers shaking hands in a professional office, symbolising successful mediation and dispute resolution.",
    desc: "Mediation, negotiation, and arbitration before TIArb, NCC, and ad-hoc tribunals — resolving disputes efficiently.",
    industries: ["Cross-Sector"],
    serviceTypes: ["Dispute Resolution"],
  },
  {
    webpSrcset: corporateSrcset,
    fallback: corporateFallback,
    placeholder: corporatePlaceholder,
    title: "Corporate & Commercial",
    alt: "Executives reviewing contracts around a boardroom table, illustrating corporate legal counsel.",
    desc: "Company formation, M&A, shareholder agreements, joint ventures, and day-to-day commercial counsel.",
    industries: ["Cross-Sector", "Financial Services"],
    serviceTypes: ["Transactional", "Advisory"],
  },
  {
    webpSrcset: bankingSrcset,
    fallback: bankingFallback,
    placeholder: bankingPlaceholder,
    title: "Banking & Finance",
    alt: "Facade of a modern bank building with glass windows, representing banking and finance legal services.",
    desc: "Lending transactions, security documentation, debt recovery, and BoT regulatory advisory.",
    industries: ["Financial Services"],
    serviceTypes: ["Transactional", "Regulatory"],
  },
  {
    webpSrcset: employmentSrcset,
    fallback: employmentFallback,
    placeholder: employmentPlaceholder,
    title: "Employment & Immigration",
    alt: "HR manager and legal advisor discussing employment contracts in a bright modern office.",
    desc: "Workplace disputes, employment contracts, work permits, residence permits, and expatriate mobility.",
    industries: ["Cross-Sector"],
    serviceTypes: ["Advisory", "Litigation"],
  },
  {
    webpSrcset: regulatorySrcset,
    fallback: regulatoryFallback,
    placeholder: regulatoryPlaceholder,
    title: "Regulatory & Compliance",
    alt: "Compliance officer reviewing regulatory documents on a computer screen in a corporate setting.",
    desc: "Sector licensing, AML/CFT, data protection, and compliance programmes across regulated industries.",
    industries: ["Financial Services", "Technology", "Cross-Sector"],
    serviceTypes: ["Regulatory", "Advisory"],
  },
  {
    webpSrcset: energySrcset,
    fallback: energyFallback,
    placeholder: energyPlaceholder,
    title: "Energy & Natural Resources",
    alt: "Industrial mining and energy infrastructure in Tanzania, representing energy and natural resources legal services.",
    desc: "Mining licences, PSAs, power purchase agreements, local content compliance, and renewable energy projects.",
    industries: ["Energy & Natural Resources"],
    serviceTypes: ["Transactional", "Regulatory"],
  },
  {
    webpSrcset: litigationSrcset,
    fallback: litigationFallback,
    placeholder: litigationPlaceholder,
    title: "Civil Litigation",
    alt: "Interior of a Tanzanian courtroom, symbolising civil litigation and dispute resolution services.",
    desc: "Commercial disputes, debt recovery, land litigation, and representation before the High Court and subordinate courts.",
    industries: ["Cross-Sector"],
    serviceTypes: ["Litigation", "Dispute Resolution"],
  },
  {
    webpSrcset: ipSrcset,
    fallback: ipFallback,
    placeholder: ipPlaceholder,
    title: "Intellectual Property",
    alt: "Legal documents and technology on a desk, representing intellectual property legal services.",
    desc: "Trademark registration with BRELA, copyright protection, anti-counterfeit enforcement, and IP licensing.",
    industries: ["Technology", "Consumer Goods & Retail"],
    serviceTypes: ["Transactional", "Regulatory"],
  },
  {
    webpSrcset: taxSrcset,
    fallback: taxFallback,
    placeholder: taxPlaceholder,
    title: "Tax Law",
    alt: "A tax professional reviewing financial documents and a calculator in a modern law office.",
    desc: "Tax planning, TRA dispute resolution, tax compliance advisory, and transfer pricing for businesses and individuals.",
    industries: ["Financial Services", "Cross-Sector"],
    serviceTypes: ["Advisory", "Dispute Resolution"],
  },
  {
    webpSrcset: familySrcset,
    fallback: familyFallback,
    placeholder: familyPlaceholder,
    title: "Family Law",
    alt: "A family lawyer meeting with a client in a bright, professional law office.",
    desc: "Marriage and divorce, child custody and maintenance, estate planning, and succession matters under Tanzanian law.",
    industries: ["Individuals"],
    serviceTypes: ["Advisory", "Litigation"],
  },
  {
    webpSrcset: environmentSrcset,
    fallback: environmentFallback,
    placeholder: environmentPlaceholder,
    title: "Environmental Law",
    alt: "Renewable energy landscape with solar panels and wind turbines, representing environmental legal services.",
    desc: "Environmental impact assessments, licensing and compliance, climate finance, and dispute resolution for green projects.",
    industries: ["Energy & Natural Resources", "Construction"],
    serviceTypes: ["Regulatory", "Advisory"],
  },
  {
    webpSrcset: telecomSrcset,
    fallback: telecomFallback,
    placeholder: telecomPlaceholder,
    title: "Telecommunications & Technology",
    alt: "Telecommunications tower and modern technology devices in a corporate office setting.",
    desc: "TCRA licensing, fintech regulation, data protection, telecom infrastructure agreements, and technology transactions.",
    industries: ["Technology", "Financial Services"],
    serviceTypes: ["Regulatory", "Transactional"],
  },
];

const ALL_INDUSTRIES = Array.from(new Set(practices.flatMap((p) => p.industries))).sort();
const ALL_SERVICE_TYPES = Array.from(new Set(practices.flatMap((p) => p.serviceTypes))).sort();

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const highlight = (text: string, q: string) => {
  if (!q) return text;
  const parts = text.split(new RegExp(`(${escapeRegExp(q)})`, "ig"));
  return parts.map((part, i) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <mark key={i} className="bg-gold/40 text-primary-foreground rounded px-0.5">
        {part}
      </mark>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
};

const tagMatches = (tag: string, q: string, activeFilter: string) =>
  activeFilter === tag || (!!q && tag.toLowerCase().includes(q.toLowerCase()));

const PracticeImage = ({ p }: { p: (typeof practices)[number] }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <div
      className="relative w-full h-full bg-cover bg-center"
      style={{ backgroundImage: `url(${p.placeholder})` }}
    >
      <picture>
        <source srcSet={p.webpSrcset} type="image/webp" sizes={sizes} />
        <img
          src={p.fallback}
          alt={p.alt}
          loading="lazy"
          decoding="async"
          width={1024}
          height={768}
          onLoad={() => setLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
            loaded ? "opacity-100 blur-0" : "opacity-0 blur-md"
          }`}
        />
      </picture>
    </div>
  );
};

const ServicesSection = () => {
  const [query, setQuery] = useState("");
  const [industry, setIndustry] = useState<string>("All");
  const [serviceType, setServiceType] = useState<string>("All");

  const q = query.trim().toLowerCase();
  const filtered = practices.filter((p) => {
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.industries.some((i) => i.toLowerCase().includes(q)) ||
      p.serviceTypes.some((s) => s.toLowerCase().includes(q));
    const matchesIndustry = industry === "All" || p.industries.includes(industry);
    const matchesService = serviceType === "All" || p.serviceTypes.includes(serviceType);
    return matchesQuery && matchesIndustry && matchesService;
  });

  return (
    <section id="services" className="py-24 bg-primary text-primary-foreground">
    <div className="container">
      <div className="text-center mb-16">
        <span className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold">Practice Areas</span>
        <h2 id="practice-areas-heading" className="mt-3 font-serif text-4xl font-bold">Our Legal Expertise</h2>
        <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
      </div>

      <div className="mb-10 grid gap-4 md:grid-cols-[1fr_auto_auto] md:items-end max-w-5xl mx-auto">
        <label className="block">
          <span className="sr-only">Search practice areas</span>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary-foreground/60" aria-hidden />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search practice areas, services, or keywords..."
              className="pl-9 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:ring-gold"
              aria-label="Search practice areas"
            />
          </div>
        </label>
        <label className="block">
          <span className="sr-only">Filter by industry</span>
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            aria-label="Filter by industry"
            className="h-10 w-full md:w-56 rounded-md border border-primary-foreground/20 bg-primary-foreground/10 px-3 text-sm text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <option value="All" className="text-primary">All industries</option>
            {ALL_INDUSTRIES.map((i) => (
              <option key={i} value={i} className="text-primary">{i}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="sr-only">Filter by service type</span>
          <select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            aria-label="Filter by service type"
            className="h-10 w-full md:w-52 rounded-md border border-primary-foreground/20 bg-primary-foreground/10 px-3 text-sm text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <option value="All" className="text-primary">All service types</option>
            {ALL_SERVICE_TYPES.map((s) => (
              <option key={s} value={s} className="text-primary">{s}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="mb-6 text-center text-sm text-primary-foreground/70" aria-live="polite">
        Showing {filtered.length} of {practices.length} practice areas
        {(query || industry !== "All" || serviceType !== "All") && (
          <button
            type="button"
            onClick={() => { setQuery(""); setIndustry("All"); setServiceType("All"); }}
            className="ml-3 underline text-gold hover:text-gold/80"
          >
            Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-primary-foreground/20 rounded-lg">
          <p className="font-serif text-xl mb-2">No practice areas match your filters</p>
          <p className="text-sm text-primary-foreground/70">Try a different keyword or clear the filters.</p>
        </div>
      ) : (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((p, i) => (
          <motion.article
            key={p.title}
            aria-labelledby={`practice-title-${i}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group rounded-lg overflow-hidden border border-primary-foreground/10 hover:border-gold/50 bg-primary-foreground/5 hover:bg-primary-foreground/10 transition-all"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <PracticeImage p={p} />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent pointer-events-none" />
            </div>
            <div className="p-6">
              <h3 id={`practice-title-${i}`} className="font-serif text-xl font-semibold mb-2">{highlight(p.title, q)}</h3>
              <p className="font-sans text-sm text-primary-foreground/75 leading-relaxed">{highlight(p.desc, q)}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.industries.map((tag) => {
                  const active = industry === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setIndustry(active ? "All" : tag)}
                      aria-pressed={active}
                      aria-label={`Filter by industry: ${tag}`}
                      className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border transition-colors cursor-pointer hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${
                        active || tagMatches(tag, q, industry)
                          ? "bg-gold text-primary border-gold ring-1 ring-gold/60"
                          : "bg-gold/15 text-gold border-gold/30"
                      }`}
                    >
                      {highlight(tag, q)}
                    </button>
                  );
                })}
                {p.serviceTypes.map((tag) => {
                  const active = serviceType === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setServiceType(active ? "All" : tag)}
                      aria-pressed={active}
                      aria-label={`Filter by service type: ${tag}`}
                      className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border transition-colors cursor-pointer hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${
                        active || tagMatches(tag, q, serviceType)
                          ? "bg-primary-foreground text-primary border-primary-foreground ring-1 ring-primary-foreground/60"
                          : "bg-primary-foreground/10 text-primary-foreground/80 border-primary-foreground/20"
                      }`}
                    >
                      {highlight(tag, q)}
                    </button>
                  );
                })}
              </div>
              {slugFor(p.title) && (
                <Link
                  to={`/practice-areas/${slugFor(p.title)}`}
                  aria-label={`Learn more about our ${p.title} practice`}
                  className="mt-5 inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-gold hover:gap-2.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
                >
                  View practice area <ArrowRight size={14} aria-hidden />
                </Link>
              )}
            </div>
          </motion.article>
        ))}
      </div>
      )}
    </div>
  </section>
  );
};

export default ServicesSection;
