import { motion } from "framer-motion";
import realEstate from "@/assets/practice-real-estate.jpg";
import adr from "@/assets/practice-adr.jpg";
import corporate from "@/assets/practice-corporate.jpg";
import banking from "@/assets/practice-banking.jpg";
import employment from "@/assets/practice-employment.jpg";
import regulatory from "@/assets/practice-regulatory.jpg";

const practices = [
  {
    image: realEstate,
    title: "Real Estate",
    alt: "Modern commercial buildings in Dar es Salaam at sunset, representing real estate legal services.",
    desc: "Land acquisition, conveyancing, derivative titles, leasing, and property dispute resolution across Tanzania.",
  },
  {
    image: adr,
    title: "Alternative Dispute Resolution",
    alt: "Two lawyers shaking hands in a professional office, symbolising successful mediation and dispute resolution.",
    desc: "Mediation, negotiation, and arbitration before TIArb, NCC, and ad-hoc tribunals — resolving disputes efficiently.",
  },
  {
    image: corporate,
    title: "Corporate & Commercial",
    alt: "Executives reviewing contracts around a boardroom table, illustrating corporate legal counsel.",
    desc: "Company formation, M&A, shareholder agreements, joint ventures, and day-to-day commercial counsel.",
  },
  {
    image: banking,
    title: "Banking & Finance",
    alt: "Facade of a modern bank building with glass windows, representing banking and finance legal services.",
    desc: "Lending transactions, security documentation, debt recovery, and BoT regulatory advisory.",
  },
  {
    image: employment,
    title: "Employment & Immigration",
    alt: "HR manager and legal advisor discussing employment contracts in a bright modern office.",
    desc: "Workplace disputes, employment contracts, work permits, residence permits, and expatriate mobility.",
  },
  {
    image: regulatory,
    title: "Regulatory & Compliance",
    alt: "Compliance officer reviewing regulatory documents on a computer screen in a corporate setting.",
    desc: "Sector licensing, AML/CFT, data protection, and compliance programmes across regulated industries.",
  },
];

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
              <img
                src={p.image}
                alt={p.alt}
                loading="lazy"
                width={1024}
                height={768}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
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
