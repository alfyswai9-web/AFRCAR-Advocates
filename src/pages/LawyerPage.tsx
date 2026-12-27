import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Mail, Phone, Briefcase, GraduationCap, Scale, Globe, ArrowLeft, Calendar, Download } from "lucide-react";
import { team } from "@/data/team";
import { generateProfilePdf } from "@/utils/generateProfilePdf";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import WhatsAppButton from "@/components/WhatsAppButton";

const SITE = "https://afrcar-advocates.lovable.app";

const LawyerPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const member = team.find((m) => m.slug === slug);

  if (!member) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-serif text-4xl font-bold text-foreground mb-4">Attorney Not Found</h1>
            <Link to="/#team" className="text-gold hover:text-gold-light font-sans transition-colors">
              ← Back to Team
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const url = `${SITE}/team/${member.slug}`;
  const title = `${member.name} | ${member.role} at AFRCAR Advocates, Dar es Salaam`;
  const description = `${member.name}, ${member.role} at AFRCAR Advocates in Dar es Salaam, Tanzania. Practice areas: ${member.specialties.join(", ")}.`;

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="profile" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org", "@graph": [
            { "@type": "Person", "@id": `${url}#person`, name: member.name, jobTitle: member.role, url,
              email: member.email, telephone: member.phone, knowsAbout: member.specialties,
              knowsLanguage: member.languages, worksFor: { "@id": `${SITE}/#organization` },
              alumniOf: member.education.map((e) => ({ "@type": "EducationalOrganization", name: e.institution })) },
            { "@type": "BreadcrumbList", itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
              { "@type": "ListItem", position: 2, name: "Team", item: `${SITE}/team` },
              { "@type": "ListItem", position: 3, name: member.name, item: url },
            ] },
          ],
        })}</script>
      </Helmet>
      <Navbar />

      {/* Hero Banner */}
      <section className="bg-primary pt-32 pb-16">
        <div className="container">
          <Link
            to="/#team"
            className="inline-flex items-center gap-2 text-sm font-sans text-primary-foreground/70 hover:text-gold transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Back to Team
          </Link>

          <div className="grid md:grid-cols-3 gap-12 items-start">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="md:col-span-1"
            >
              <div className="aspect-[3/4] rounded-lg overflow-hidden border-2 border-gold/30 shadow-2xl">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Name & Quick Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="md:col-span-2"
            >
              <span className="text-gold font-sans text-sm font-semibold uppercase tracking-[0.2em]">
                {member.role}
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-foreground mt-2">
                {member.name}
              </h1>
              <div className="w-16 h-1 bg-gold mt-4 mb-6 rounded-full" />

              {/* Specialties */}
              <div className="flex flex-wrap gap-2 mb-8">
                {member.specialties.map((s) => (
                  <span
                    key={s}
                    className="flex items-center gap-1.5 text-xs font-sans font-medium bg-primary-foreground/10 text-primary-foreground px-3 py-1.5 rounded-full border border-primary-foreground/20"
                  >
                    <Briefcase size={12} /> {s}
                  </span>
                ))}
              </div>

              {/* Contact Row */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center gap-2 bg-gold text-primary font-sans text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-gold-light transition-colors"
                >
                  <Mail size={16} /> Email {member.name.split(" ")[0]}
                </a>
                <a
                  href={`tel:${member.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground font-sans text-sm font-semibold px-5 py-2.5 rounded-lg hover:border-gold hover:text-gold transition-colors"
                >
                  <Phone size={16} /> {member.phone}
                </a>
                <Link
                  to="/#contact"
                  className="inline-flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground font-sans text-sm font-semibold px-5 py-2.5 rounded-lg hover:border-gold hover:text-gold transition-colors"
                >
                  <Calendar size={16} /> Book Appointment
                </Link>
                <button
                  onClick={() => generateProfilePdf(member)}
                  className="inline-flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground font-sans text-sm font-semibold px-5 py-2.5 rounded-lg hover:border-gold hover:text-gold transition-colors"
                >
                  <Download size={16} /> Download Profile
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full Biography & Details */}
      <section className="py-20 bg-background">
        <div className="container max-w-5xl">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Main Bio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="md:col-span-2"
            >
              <h2 className="font-serif text-3xl font-bold text-foreground mb-6">Biography</h2>
              <div className="w-12 h-0.5 bg-gold mb-8" />
              <div className="space-y-5">
                {member.fullBio.map((paragraph, i) => (
                  <p key={i} className="font-sans text-muted-foreground leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="space-y-8"
            >
              {/* Education */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <GraduationCap className="text-gold" size={22} />
                  <h3 className="font-serif text-xl font-bold text-foreground">Education</h3>
                </div>
                <ul className="space-y-5">
                  {member.education.map((edu, i) => (
                    <li key={i} className="pl-4 border-l-2 border-gold">
                      <p className="font-sans text-sm font-semibold text-foreground leading-snug">
                        {edu.degree}
                      </p>
                      <p className="font-sans text-sm text-muted-foreground mt-1.5 leading-snug">
                        {edu.institution}
                      </p>
                      {edu.year && (
                        <p className="font-sans text-xs text-muted-foreground/70 mt-1">
                          {edu.year}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bar Admissions */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Scale className="text-gold" size={22} />
                  <h3 className="font-serif text-xl font-bold text-foreground">Bar Admissions</h3>
                </div>
                <ul className="space-y-2">
                  {member.barAdmissions.map((admission, i) => (
                    <li key={i} className="font-sans text-sm text-muted-foreground leading-relaxed">
                      • {admission}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Languages */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Globe className="text-gold" size={22} />
                  <h3 className="font-serif text-xl font-bold text-foreground">Languages</h3>
                </div>
                <p className="font-sans text-sm text-muted-foreground">
                  {member.languages.join(" • ")}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </div>
  );
};

export default LawyerPage;