import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Building2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import WhatsAppButton from "@/components/WhatsAppButton";
import NotFound from "./NotFound";
import { getSector, sectors } from "@/data/sectors";

const SectorPage = () => {
  const { slug } = useParams();
  const sector = slug ? getSector(slug) : undefined;

  if (!sector) return <NotFound />;

  const Icon = sector.icon;
  const others = sectors.filter((s) => s.slug !== sector.slug).slice(0, 4);

  const siteUrl = "https://afrcar-advocates.lovable.app";
  const pageUrl = `${siteUrl}/sectors/${sector.slug}`;
  const pageTitle = `${sector.title} Lawyers | AFRCAR Advocates`.slice(0, 60);
  const pageDescription = sector.shortDesc.replace(/\s+/g, " ").trim().slice(0, 155);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LegalService",
        "@id": `${pageUrl}#service`,
        name: sector.title,
        description: sector.overview,
        url: pageUrl,
        slogan: sector.tagline,
        areaServed: { "@type": "Country", name: "Tanzania" },
        serviceType: sector.title,
        provider: {
          "@type": "LegalService",
          name: "AFRCAR ADVOCATES",
          url: siteUrl,
          telephone: "+255625807831",
          email: "info@Afrcaradvocates.com",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${sector.title} services`,
          itemListElement: sector.services.map((svc, i) => ({
            "@type": "Offer",
            position: i + 1,
            itemOffered: {
              "@type": "Service",
              name: svc.title,
              description: svc.desc,
              serviceType: sector.title,
              provider: { "@type": "LegalService", name: "AFRCAR ADVOCATES", url: siteUrl },
              areaServed: { "@type": "Country", name: "Tanzania" },
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Sectors", item: `${siteUrl}/#sectors` },
          { "@type": "ListItem", position: 3, name: sector.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:site_name" content="AFRCAR Advocates" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <Navbar />

      {/* Hero */}
      <section className="relative bg-primary text-primary-foreground py-24">
        <img
          src={sector.image}
          alt={sector.imageAlt}
          width={1280}
          height={720}
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/60" />
        <div className="container relative">
          <Link
            to="/#sectors"
            className="inline-flex items-center gap-2 font-sans text-sm text-primary-foreground/70 hover:text-gold transition-colors mb-8"
          >
            <ArrowLeft size={16} /> All sectors
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/40 bg-gold/10 mb-6">
              <Icon size={16} className="text-gold" />
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">Sector</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight">{sector.title}</h1>
            <p className="mt-4 font-serif italic text-xl text-primary-foreground/80">{sector.tagline}</p>
            <div className="w-12 h-0.5 bg-gold mt-6" />
            <p className="mt-6 font-sans text-base leading-relaxed text-primary-foreground/85">{sector.overview}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-accent-foreground font-sans text-sm font-semibold rounded hover:brightness-110 transition"
              >
                Request consultation <ArrowRight size={16} />
              </Link>
              <Link
                to="/#services"
                className="inline-flex items-center gap-2 px-6 py-3 border border-primary-foreground/30 text-primary-foreground font-sans text-sm font-semibold rounded hover:border-gold hover:text-gold transition"
              >
                View practice areas
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-background">
        <div className="container grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <span className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold">What we do</span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-primary">Key services</h2>
            <div className="w-12 h-0.5 bg-gold mt-4 mb-10" />

            <div className="space-y-6">
              {sector.services.map((svc, i) => (
                <motion.div
                  key={svc.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex gap-4 p-5 rounded-lg border border-border bg-card hover:border-gold/50 transition-colors"
                >
                  <CheckCircle2 className="text-gold shrink-0 mt-1" size={20} />
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-primary">{svc.title}</h3>
                    <p className="mt-1 font-sans text-sm text-muted-foreground leading-relaxed">{svc.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            <div className="p-6 rounded-lg border border-border bg-muted/30">
              <h4 className="font-serif text-lg font-semibold text-primary mb-4">Key regulators</h4>
              <ul className="space-y-2">
                {sector.regulators.map((r) => (
                  <li key={r} className="flex items-center gap-2 font-sans text-sm text-foreground">
                    <Building2 size={14} className="text-gold" /> {r}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-lg border border-border bg-muted/30">
              <h4 className="font-serif text-lg font-semibold text-primary mb-4">Related practice areas</h4>
              <ul className="space-y-2">
                {sector.relatedPractices.map((p) => (
                  <li key={p}>
                    <Link
                      to="/#services"
                      className="font-sans text-sm text-foreground hover:text-gold transition-colors"
                    >
                      → {p}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Other sectors */}
      <section className="py-20 bg-muted/30 border-t border-border">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold">Explore</span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-primary">Other sectors we serve</h2>
            </div>
            <Link to="/#sectors" className="hidden sm:inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-gold hover:gap-2 transition-all">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {others.map((s) => {
              const OIcon = s.icon;
              return (
                <Link
                  key={s.slug}
                  to={`/sectors/${s.slug}`}
                  className="group p-6 rounded-lg border border-border bg-card hover:border-gold/60 hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  <div className="w-10 h-10 rounded-md bg-primary/5 group-hover:bg-gold/10 flex items-center justify-center mb-3 transition-colors">
                    <OIcon className="text-gold" size={20} />
                  </div>
                  <h3 className="font-serif text-base font-semibold text-primary">{s.title}</h3>
                  <p className="mt-1 font-sans text-xs text-muted-foreground line-clamp-2">{s.shortDesc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </div>
  );
};

export default SectorPage;