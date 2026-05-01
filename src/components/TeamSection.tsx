import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Mail, Phone, Briefcase } from "lucide-react";
import alfredImg from "@/assets/alfred-swai.jpg";
import carolineImg from "@/assets/caroline-ngailo.jpg";

const team = [
  {
    name: "Alfred Lawrence Swai",
    slug: "alfred-lawrence-swai",
    role: "Managing Partner",
    image: alfredImg,
    specialties: ["Civil Litigation", "Corporate Law", "Land & Property"],
    bio: "Alfred is the founding partner of AFRCAR Advocates with extensive experience in civil litigation, corporate advisory, and property law. He is committed to delivering practical legal solutions to individuals, businesses, and institutions across Tanzania.",
    email: "Alfredswai@yahoo.com",
    phone: "0718 412 855",
  },
  {
    name: "Caroline Winfrid Ngailo",
    slug: "caroline-winfrid-ngailo",
    role: "Partner",
    image: carolineImg,
    specialties: ["Family Law", "Employment Law", "Criminal Defence"],
    bio: "Caroline is a distinguished advocate specialising in family law, employment disputes, and criminal defence. Her dedication to justice and client-centred approach make her an invaluable pillar of the firm.",
    email: "carolinengailo90@gmail.com",
    phone: "+255 699 116 322",
  },
];

const TeamSection = () => {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  useEffect(() => {
    const elements = team
      .map((m) => document.getElementById(`member-${m.slug}`))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const visibility = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id.replace(/^member-/, "");
          visibility.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        let bestSlug: string | null = null;
        let bestRatio = 0;
        visibility.forEach((ratio, slug) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestSlug = slug;
          }
        });
        setActiveSlug(bestRatio > 0 ? bestSlug : null);
      },
      {
        rootMargin: "-20% 0px -40% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
  <section id="team" className="py-20 bg-muted/30">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-14"
      >
        <span className="text-gold font-sans text-sm font-semibold uppercase tracking-[0.2em]">
          Our Attorneys
        </span>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mt-2">
          Meet the Team
        </h2>
        <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
      </motion.div>

      <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {team.map((member, i) => {
          const isActive = activeSlug === member.slug;
          return (
          <motion.div
            key={member.name}
            id={`member-${member.slug}`}
            tabIndex={-1}
            className={`bg-background rounded-xl shadow-lg overflow-hidden border scroll-mt-24 focus:outline-none focus:ring-2 focus:ring-gold transition-all duration-300 ${
              isActive
                ? "border-gold ring-2 ring-gold/40 shadow-2xl -translate-y-1"
                : "border-border"
            }`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
          >
            <div className="aspect-[4/5] overflow-hidden relative">
              {isActive && (
                <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 text-[11px] font-sans font-semibold uppercase tracking-wider text-primary bg-gold px-2.5 py-1 rounded-full shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  Viewing now
                </span>
              )}
              <img
                src={member.image}
                alt={member.name}
                loading="lazy"
                width={512}
                height={640}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="p-6">
              <h3 className="font-serif text-2xl font-bold text-primary">
                {member.name}
              </h3>
              <p className="text-gold font-sans text-sm font-semibold uppercase tracking-wider mt-1">
                {member.role}
              </p>

              <p className="text-muted-foreground font-sans text-sm mt-4 leading-relaxed">
                {member.bio}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {member.specialties.map((s) => (
                  <span
                    key={s}
                    className="flex items-center gap-1 text-xs font-sans font-medium bg-primary/10 text-primary px-3 py-1 rounded-full"
                  >
                    <Briefcase size={12} /> {s}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-5 pt-5 border-t border-border">
                <a
                  href={`mailto:${member.email}`}
                  className="flex items-center gap-2 text-sm font-sans text-muted-foreground hover:text-gold transition-colors"
                >
                  <Mail size={14} /> {member.email}
                </a>
                <a
                  href={`tel:${member.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 text-sm font-sans text-muted-foreground hover:text-gold transition-colors"
                >
                  <Phone size={14} /> {member.phone}
                </a>
              </div>
            </div>
          </motion.div>
          );
        })}
      </div>
    </div>
  </section>
  );
};

export default TeamSection;
