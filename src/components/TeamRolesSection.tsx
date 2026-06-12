import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Crown, Scale, Gavel, Users, Briefcase, ArrowRight } from "lucide-react";

const roles = [
  {
    title: "Managing Director",
    icon: Crown,
    description:
      "Provides overall strategic leadership and oversees the firm's operations, growth, and client relations.",
    members: [{ name: "Alfred Lawrence Swai", slug: "alfred-lawrence-swai" }],
  },
  {
    title: "Legal Director",
    icon: Scale,
    description:
      "Directs the firm's legal strategy, ensures quality of legal output, and supervises complex matters.",
    members: [{ name: "Alfred Lawrence Swai", slug: "alfred-lawrence-swai" }],
  },
  {
    title: "Managing Partner",
    icon: Briefcase,
    description:
      "Leads day-to-day management of the partnership and coordinates practice areas across the firm.",
    members: [{ name: "Alfred Lawrence Swai", slug: "alfred-lawrence-swai" }],
  },
  {
    title: "Partner",
    icon: Gavel,
    description:
      "Senior advocates with ownership in the firm, leading practice groups and advising key clients.",
    members: [{ name: "Caroline Winfrid Ngailo", slug: "caroline-winfrid-ngailo" }],
  },
  {
    title: "Associates",
    icon: Users,
    description:
      "Qualified advocates supporting partners on litigation, advisory, and transactional matters.",
    members: [{ name: "To be announced", slug: null }],
  },
];

const TeamRolesSection = () => {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  useEffect(() => {
    const slugs = Array.from(
      new Set(
        roles
          .flatMap((r) => r.members.map((m) => m.slug))
          .filter((s): s is string => Boolean(s))
      )
    );
    const elements = slugs
      .map((slug) => document.getElementById(`member-${slug}`))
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
  <section id="team-roles" aria-labelledby="team-roles-heading" className="py-20 bg-background">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-14"
      >
        <span className="text-gold font-sans text-sm font-semibold uppercase tracking-[0.2em]">
          Firm Structure
        </span>
        <h2 id="team-roles-heading" className="font-serif text-3xl md:text-4xl font-bold text-primary mt-2">
          Team Roles & Members
        </h2>
        <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
        <p className="text-muted-foreground font-sans max-w-2xl mx-auto mt-4">
          A clear view of the leadership and legal professionals driving AFRCAR
          Advocates.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {roles.map((role, i) => {
          const Icon = role.icon;
          return (
            <motion.article
              key={role.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-muted/30 rounded-xl p-6 border border-border hover:border-gold hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div aria-hidden="true" className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-gold group-hover:text-primary-foreground transition-colors">
                  <Icon size={20} />
                </div>
                <h3 className="font-serif text-xl font-bold text-primary">
                  {role.title}
                </h3>
              </div>

              <p className="text-muted-foreground font-sans text-sm leading-relaxed">
                {role.description}
              </p>

              <div className="mt-5 pt-5 border-t border-border">
                <p className="text-xs font-sans font-semibold uppercase tracking-wider text-gold mb-2">
                  {role.members.length > 1 ? "Members" : "Member"}
                </p>
                <ul className="space-y-1.5">
                  {role.members.map((m) => (
                    <li key={m.name}>
                      {m.slug ? (
                        <a
                          href={`#member-${m.slug}`}
                          aria-current={activeSlug === m.slug ? "true" : undefined}
                          onClick={(e) => {
                            const slug = m.slug;
                            if (!slug) return;
                            const el = document.getElementById(`member-${slug}`);
                            if (!el) return;
                            e.preventDefault();
                            const prefersReducedMotion = window.matchMedia(
                              "(prefers-reduced-motion: reduce)"
                            ).matches;
                            el.scrollIntoView({
                              behavior: prefersReducedMotion ? "auto" : "smooth",
                              block: "start",
                            });
                            history.pushState(null, "", `#member-${slug}`);
                            // Move focus after scroll for accessibility
                            window.setTimeout(() => {
                              (el as HTMLElement).focus({ preventScroll: true });
                            }, prefersReducedMotion ? 0 : 600);
                          }}
                          className={`group/link font-sans text-sm flex items-center gap-2 hover:text-gold transition-colors rounded-md -mx-2 px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                            activeSlug === m.slug
                              ? "text-gold bg-gold/10 font-semibold"
                              : "text-foreground"
                          }`}
                          aria-label={`View profile of ${m.name}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`w-1.5 h-1.5 rounded-full bg-gold transition-transform ${
                              activeSlug === m.slug ? "scale-150" : ""
                            }`}
                          />
                          <span
                            className={`underline-offset-4 group-hover/link:underline ${
                              activeSlug === m.slug ? "underline" : ""
                            }`}
                          >
                            {m.name}
                          </span>
                          <ArrowRight
                            size={14}
                            aria-hidden="true"
                            className={`transition-all ${
                              activeSlug === m.slug
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 -translate-x-1 group-hover/link:opacity-100 group-hover/link:translate-x-0"
                            }`}
                          />
                          {activeSlug === m.slug && (
                            <span aria-hidden="true" className="ml-auto inline-flex items-center gap-1 text-[10px] font-sans font-semibold uppercase tracking-wider text-gold bg-gold/15 px-2 py-0.5 rounded-full">
                              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                              Viewing
                            </span>
                          )}
                        </a>
                      ) : (
                        <span className="font-sans text-sm text-foreground/70 italic flex items-center gap-2">
                          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-foreground/40" />
                          {m.name}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  </section>
  );
};

export default TeamRolesSection;