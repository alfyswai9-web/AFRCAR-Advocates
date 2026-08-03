import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Mail, Phone, Briefcase, ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { team } from "@/data/team";

const whatsappNumber = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) return `255${digits.slice(1)}`;
  if (digits.startsWith("255")) return digits;
  return digits;
};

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
  <section id="team" aria-labelledby="team-heading" className="py-20 bg-muted/30">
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
        <h2 id="team-heading" className="font-serif text-3xl md:text-4xl font-bold text-primary mt-2">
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
            role="article"
            aria-labelledby={`member-${member.slug}-name`}
            className={`bg-background rounded-xl shadow-lg overflow-hidden border scroll-mt-24 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-background transition-all duration-300 ${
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
                <span
                  aria-hidden="true"
                  className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 text-[11px] font-sans font-semibold uppercase tracking-wider text-primary bg-gold px-2.5 py-1 rounded-full shadow-md"
                >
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
              <h3 id={`member-${member.slug}-name`} className="font-serif text-2xl font-bold text-primary">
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
                    <Briefcase size={12} aria-hidden="true" /> {s}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-3 mt-5 pt-5 border-t border-border">
                <a
                  href={`tel:${member.phone.replace(/\s/g, "")}`}
                  aria-label={`Call ${member.name} on ${member.phone}`}
                  title={`Call ${member.name} on ${member.phone}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-gold text-primary font-sans text-sm font-semibold hover:brightness-110 active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <Phone size={16} aria-hidden="true" /> Call
                </a>
                <a
                  href={`mailto:${member.email}`}
                  aria-label={`Send an email to ${member.name} at ${member.email}`}
                  title={`Send an email to ${member.name} at ${member.email}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-gold/60 text-primary font-sans text-sm font-semibold hover:bg-gold/10 hover:border-gold active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <Mail size={16} aria-hidden="true" /> Email
                </a>
                <a
                  href={`https://wa.me/${whatsappNumber(member.phone)}?text=${encodeURIComponent(
                    `Hello ${member.name}, I'd like to make an enquiry.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Start a WhatsApp chat with ${member.name}`}
                  title={`Start a WhatsApp chat with ${member.name}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-primary font-sans text-sm font-semibold active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  style={{ backgroundColor: "#25D366", borderColor: "#25D366" }}
                >
                  <MessageCircle size={16} aria-hidden="true" /> WhatsApp
                </a>
              </div>

              <Link
                to={`/team/${member.slug}`}
                aria-label={`View full profile of ${member.name}`}
                className="inline-flex items-center gap-2 mt-5 text-sm font-sans font-semibold text-gold hover:text-gold-light transition-colors group rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                View Full Profile
                <ArrowRight size={14} aria-hidden="true" className="group-hover:translate-x-1 transition-transform" />
              </Link>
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
