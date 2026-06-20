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

import { useState } from "react";

const sizes = "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw";

const practices = [
  {
    webpSrcset: realEstateSrcset,
    fallback: realEstateFallback,
    placeholder: realEstatePlaceholder,
    title: "Real Estate",
    alt: "Modern commercial buildings in Dar es Salaam at sunset, representing real estate legal services.",
    desc: "Land acquisition, conveyancing, derivative titles, leasing, and property dispute resolution across Tanzania.",
  },
  {
    webpSrcset: adrSrcset,
    fallback: adrFallback,
    placeholder: adrPlaceholder,
    title: "Alternative Dispute Resolution",
    alt: "Two lawyers shaking hands in a professional office, symbolising successful mediation and dispute resolution.",
    desc: "Mediation, negotiation, and arbitration before TIArb, NCC, and ad-hoc tribunals — resolving disputes efficiently.",
  },
  {
    webpSrcset: corporateSrcset,
    fallback: corporateFallback,
    placeholder: corporatePlaceholder,
    title: "Corporate & Commercial",
    alt: "Executives reviewing contracts around a boardroom table, illustrating corporate legal counsel.",
    desc: "Company formation, M&A, shareholder agreements, joint ventures, and day-to-day commercial counsel.",
  },
  {
    webpSrcset: bankingSrcset,
    fallback: bankingFallback,
    placeholder: bankingPlaceholder,
    title: "Banking & Finance",
    alt: "Facade of a modern bank building with glass windows, representing banking and finance legal services.",
    desc: "Lending transactions, security documentation, debt recovery, and BoT regulatory advisory.",
  },
  {
    webpSrcset: employmentSrcset,
    fallback: employmentFallback,
    placeholder: employmentPlaceholder,
    title: "Employment & Immigration",
    alt: "HR manager and legal advisor discussing employment contracts in a bright modern office.",
    desc: "Workplace disputes, employment contracts, work permits, residence permits, and expatriate mobility.",
  },
  {
    webpSrcset: regulatorySrcset,
    fallback: regulatoryFallback,
    placeholder: regulatoryPlaceholder,
    title: "Regulatory & Compliance",
    alt: "Compliance officer reviewing regulatory documents on a computer screen in a corporate setting.",
    desc: "Sector licensing, AML/CFT, data protection, and compliance programmes across regulated industries.",
  },
  {
    webpSrcset: energySrcset,
    fallback: energyFallback,
    placeholder: energyPlaceholder,
    title: "Energy & Natural Resources",
    alt: "Industrial mining and energy infrastructure in Tanzania, representing energy and natural resources legal services.",
    desc: "Mining licences, PSAs, power purchase agreements, local content compliance, and renewable energy projects.",
  },
  {
    webpSrcset: litigationSrcset,
    fallback: litigationFallback,
    placeholder: litigationPlaceholder,
    title: "Civil Litigation",
    alt: "Interior of a Tanzanian courtroom, symbolising civil litigation and dispute resolution services.",
    desc: "Commercial disputes, debt recovery, land litigation, and representation before the High Court and subordinate courts.",
  },
  {
    webpSrcset: ipSrcset,
    fallback: ipFallback,
    placeholder: ipPlaceholder,
    title: "Intellectual Property",
    alt: "Legal documents and technology on a desk, representing intellectual property legal services.",
    desc: "Trademark registration with BRELA, copyright protection, anti-counterfeit enforcement, and IP licensing.",
  },
];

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

const ServicesSection = () => (
  <section id="services" className="py-24 bg-primary text-primary-foreground">
    <div className="container">
      <div className="text-center mb-16">
        <span className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold">Practice Areas</span>
        <h2 id="practice-areas-heading" className="mt-3 font-serif text-4xl font-bold">Our Legal Expertise</h2>
        <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {practices.map((p, i) => (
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
              <h3 id={`practice-title-${i}`} className="font-serif text-xl font-semibold mb-2">{p.title}</h3>
              <p className="font-sans text-sm text-primary-foreground/75 leading-relaxed">{p.desc}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
