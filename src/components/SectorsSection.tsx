import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { sectors } from "@/data/sectors";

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
        {sectors.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <Link
                to={`/sectors/${s.slug}`}
                aria-label={`Explore our ${s.title} practice`}
                className="group flex flex-col h-full p-6 rounded-lg border border-border hover:border-gold/60 bg-card hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <div className="w-12 h-12 rounded-md bg-primary/5 group-hover:bg-gold/10 flex items-center justify-center mb-4 transition-colors">
                  <Icon className="text-gold" size={24} />
                </div>
                <h3 className="font-serif text-lg font-semibold text-primary mb-2">{s.title}</h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed flex-1">{s.shortDesc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-gold group-hover:gap-2 transition-all">
                  Explore sector
                  <ArrowUpRight size={14} />
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default SectorsSection;
