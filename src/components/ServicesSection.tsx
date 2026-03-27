import { motion } from "framer-motion";
import { Scale, Building2, FileText, Briefcase, Gavel, HandCoins } from "lucide-react";

const services = [
  { icon: Scale, title: "Civil Litigation", desc: "Expert representation in civil disputes, contract enforcement, and tort claims." },
  { icon: Building2, title: "Corporate Law", desc: "Company formation, mergers & acquisitions, and regulatory compliance." },
  { icon: FileText, title: "Land & Property", desc: "Land disputes, title registration, conveyancing, and real estate transactions." },
  { icon: Briefcase, title: "Employment Law", desc: "Workplace disputes, employment contracts, and labour rights protection." },
  { icon: Gavel, title: "Criminal Defence", desc: "Robust criminal defence across all courts in Tanzania." },
  { icon: HandCoins, title: "Banking & Finance", desc: "Debt recovery, financial regulations, and banking disputes." },
];

const ServicesSection = () => (
  <section id="services" className="py-24 bg-primary text-primary-foreground">
    <div className="container">
      <div className="text-center mb-16">
        <span className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold">Practice Areas</span>
        <h2 className="mt-3 font-serif text-4xl font-bold">Our Legal Expertise</h2>
        <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group p-8 rounded-lg border border-primary-foreground/10 hover:border-gold/40 bg-primary-foreground/5 hover:bg-primary-foreground/10 transition-all"
          >
            <s.icon className="text-gold mb-4" size={32} />
            <h3 className="font-serif text-xl font-semibold mb-2">{s.title}</h3>
            <p className="font-sans text-sm text-primary-foreground/70 leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
